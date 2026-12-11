import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AQ.Ab8RN6JFkyVYJBTyjYLzcvFX4af2zkviRCMhM1XVU8QZgtcExQ");

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      level,
      subject,
      topic,
      mode,
      scopeMode = "TOPIC_ONLY",
      targetMarks = "30",
      count,
    } = body;

    if (!level || !subject) {
      return NextResponse.json(
        { success: false, error: "Level and Subject are required." },
        { status: 400 }
      );
    }

    const isMixed =
      scopeMode === "MIXED_EXAM" ||
      !topic ||
      topic.trim() === "" ||
      topic === "ALL_TOPICS";
    const marksNum = Number(targetMarks) || 30;

    const questionCount =
      count && Number(count) > 0
        ? Number(count)
        : marksNum === 15
        ? 4
        : marksNum === 30
        ? 7
        : 18;

    const timeMinutes = marksNum === 15 ? 25 : marksNum === 30 ? 55 : 180;

    const strictScopeRule = isMixed
      ? `SCOPE RULE (MIXED FULL-SYLLABUS MOCK):
- Cover multiple high-weightage chapters across "${subject}" as per ICAI New Scheme 2026 pattern.
- Tag each question with its exact chapter name, applicable SA / Section / AS / Ind AS, and marks.`
      : `STRICT TOPIC-ONLY ENFORCEMENT RULE (CRITICAL — ZERO MIXING ALLOWED):
- You MUST generate 100% of the questions EXCLUSIVELY from the specific chapter/topic: "${topic}" under "${subject}".
- DO NOT include questions, Standards on Auditing (SAs), Accounting Standards (AS/Ind AS), or statutory sections belonging to ANY OTHER chapter or topic.
- Every single scenario, adjustment, and legal/accounting issue must directly test "${topic}".`;

    const bankTypeRule =
      mode === "PYQ"
        ? `SOURCE STYLE: Authentic ICAI Past 7 Years Exam Questions, RTPs, and MTPs (mention exact attempt/source like "ICAI May 2024 / RTP Nov 2024" inside the source tag).`
        : `SOURCE STYLE: Fresh, unseen ICAI-pattern practical case studies & application-based questions with realistic Indian corporate figures (Rs.) and examiner twists.`;

    const prompt = `You are a Senior ICAI Examiner and Paper Setter for ${level} (ICAI New Scheme 2026).
Generate an official ICAI-standard question paper and complete step-by-step suggested answers.

EXAM PARAMETERS:
- Level: ${level}
- Subject: ${subject}
- Target Topic: ${isMixed ? "All Chapters (Full Subject Mock)" : topic}
- Mode: ${isMixed ? "MIXED_EXAM" : "TOPIC_ONLY"}
- Total Marks: ${marksNum} Marks (Suggested Time: ${timeMinutes} Minutes)
- Number of Questions: ${questionCount} questions (ensure the sum of marks across all questions equals exactly ${marksNum} marks).

${strictScopeRule}

${bankTypeRule}

FORMATTING & OUTPUT RULES:
1. For EVERY question, the "source" field MUST follow this exact tag format:
   "${isMixed ? "<Exact Chapter Name>" : topic} | <Exact SA / Section / AS / Ind AS or Concept> | ${mode === "PYQ" ? "ICAI PYQ/RTP" : "ICAI New Pattern"}"
2. Practical & Case-Study Focus: Include realistic numerical figures (in Rs.), dates, tables/data in plain text, and ICAI-style sub-parts (a), (b) where appropriate.
3. Suggested Answers: Every question number MUST have a matching solution in "solutions" with:
   - "provisionOrFormula": Exact Section number, SA number, AS/Ind AS reference, or mathematical formula.
   - "workingNotes": Clear step-by-step calculations, journal entries, or legal analysis. Highlight key ICAI examiner keywords inside double brackets like [[True and Fair View]] or [[Section 143(3)]].
   - "finalAnswer": Crisp concluding figure or legal verdict.
4. Return ONLY valid raw JSON (no markdown fences, no \`\`\`json wrapper) matching this exact schema:
{
  "examMeta": {
    "totalMarks": ${marksNum},
    "timeMinutes": ${timeMinutes},
    "scopeMode": "${isMixed ? "MIXED_EXAM" : "TOPIC_ONLY"}"
  },
  "questions": [
    {
      "qNo": 1,
      "chapterTag": "${isMixed ? "Chapter Name" : topic}",
      "lawOrStandard": "Relevant SA / Section / AS / Formula",
      "source": "${isMixed ? "Chapter Name" : topic} | SA / Section | ICAI Pattern",
      "marks": "5 Marks",
      "questionText": "Full exam question text..."
    }
  ],
  "solutions": [
    {
      "qNo": 1,
      "provisionOrFormula": "Relevant Section / Standard / Formula",
      "workingNotes": "Step 1: ...\\nStep 2: ... with [[ICAI Keywords]]",
      "finalAnswer": "Final conclusion or numerical result"
    }
  ]
}`;

    const modelsToTry = ["gemini-2.5-flash", "gemini-2.0-flash"];
    let rawText = "";
    let lastError: any = null;

    for (const modelName of modelsToTry) {
      try {
        const model = genAI.getGenerativeModel({
          model: modelName,
          generationConfig: {
            temperature: 0.4,
            responseMimeType: "application/json",
          },
        });
        const result = await model.generateContent(prompt);
        rawText = result.response.text();
        if (rawText) break;
      } catch (err) {
        lastError = err;
      }
    }

    if (!rawText) {
      throw lastError || new Error("AI model did not return a response.");
    }

    const cleanedJson = rawText
      .replace(/^```json\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();

    const parsedData = JSON.parse(cleanedJson);

    return NextResponse.json({
      success: true,
      data: parsedData,
    });
  } catch (err: any) {
    console.error("Generate API Error:", err);
    return NextResponse.json(
      {
        success: false,
        error: err?.message || "Failed to generate ICAI question paper. Please try again.",
      },
      { status: 500 }
    );
  }
}