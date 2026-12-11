import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "GEMINI_API_KEY is missing in Vercel Environment Variables." },
        { status: 500 }
      );
    }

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
4. Return ONLY valid raw JSON (no markdown fences) matching this exact schema:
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

    const modelsToTry = ["gemini-2.5-flash", "gemini-3.8-flash"];
    let rawText = "";
    let lastError = "AI model did not respond.";

    for (const modelName of modelsToTry) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.4,
                responseMimeType: "application/json",
              },
            }),
          }
        );

        const data = await res.json();
        if (res.ok && data?.candidates?.[0]?.content?.parts?.[0]?.text) {
          rawText = data.candidates[0].content.parts[0].text;
          break;
        } else {
          lastError = data?.error?.message || `HTTP ${res.status}`;
        }
      } catch (err: any) {
        lastError = err?.message || "Network error";
      }
    }

    if (!rawText) {
      throw new Error(lastError);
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
        error: err?.message || "Failed to generate ICAI question paper.",
      },
      { status: 500 }
    );
  }
}