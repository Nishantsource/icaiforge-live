// lib/caInterNotes.ts

export interface CaInterNoteChapter {
  slug: string;
  paperKey: string;
  paper: string;
  chapterTitle: string;
  generatorTopic: string;
  relativePdfPath: string;
  samplePreviewTitle: string;
  sampleHighlights: string[];
}

export const CA_INTER_NOTES: CaInterNoteChapter[] = [
  // ==================== PAPER 1: ADVANCED ACCOUNTING ====================
  {
    slug: "adv-acc-as-1-to-5",
    paperKey: "Paper 1: Advanced Accounting",
    paper: "Paper 1: Advanced Accounting",
    chapterTitle: "AS 1 to AS 5 Complete Notes",
    generatorTopic: "Accounting Standards (AS)",
    relativePdfPath: "Paper 1 Advanced Accounting/CA Inter Adv Accounts AS 1 to AS 5 Complete Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — AS 1 to AS 5 (Hinglish + ICAI Keywords)",
    sampleHighlights: [
      "[[AS 1 — Disclosure of Accounting Policies]]: Fundamental Accounting Assumptions hain [[Going Concern]], [[Consistency]], aur [[Accrual]]. Agar yeh follow hui hain toh alag se disclosure zaroori nahi, par agar follow nahi hui toh disclose karna mandatory hai.",
      "[[AS 2 — Valuation of Inventories]]: Inventories ko [[Lower of Cost and Net Realisable Value (NRV)]] par value karte hain. Abnormal waste aur administrative overheads cost mein include nahi hote.",
      "[[AS 5 — Net Profit or Loss for the Period]]: Prior Period Items aur Extraordinary Items ko profit & loss statement mein separately disclose kiya jata hai taaki current period ki performance clear dikhe.",
    ],
  },
  {
    slug: "adv-acc-as-7-to-13",
    paperKey: "Paper 1: Advanced Accounting",
    paper: "Paper 1: Advanced Accounting",
    chapterTitle: "AS 7, 9, 10, 11, 12 & 13 Complete Notes",
    generatorTopic: "Accounting Standards (AS)",
    relativePdfPath: "Paper 1 Advanced Accounting/CA Inter Adv Accounts AS 7, 9, 10, 11, 12 & 13 Complete Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — AS 7, 9, 10, 11, 12 & 13 (Hinglish + Keywords)",
    sampleHighlights: [
      "[[AS 9 — Revenue Recognition]]: Sale of goods mein revenue tab recognize hota hai jab [[Significant Risks and Rewards of Ownership]] buyer ko transfer ho jayein aur collection ki [[Reasonable Certainty]] ho.",
      "[[AS 10 — Property, Plant & Equipment]]: Initial measurement [[Cost Model]] par hota hai; subsequent measurement ke liye Cost Model ya [[Revaluation Model]] poori class of PPE par apply hota hai.",
      "[[AS 12 — Government Grants]]: Capital approach aur Income approach ke rules, aur non-monetary grants ko nominal value par record karne ke ICAI exam points.",
    ],
  },
  {
    slug: "adv-acc-as-15-to-29",
    paperKey: "Paper 1: Advanced Accounting",
    paper: "Paper 1: Advanced Accounting",
    chapterTitle: "AS 15 to AS 29 Complete Notes",
    generatorTopic: "Accounting Standards (AS)",
    relativePdfPath: "Paper 1 Advanced Accounting/CA Inter Adv Accounts AS 15 to AS 29 Complete Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — AS 15 to AS 29 (Hinglish + ICAI Keywords)",
    sampleHighlights: [
      "[[AS 22 — Accounting for Taxes on Income]]: [[Timing Differences]] ki wajah se DTA/DTL banta hai, jabki [[Permanent Differences]] par koi deferred tax create nahi hota.",
      "[[AS 26 — Intangible Assets]]: Internally generated goodwill ko books mein recognize nahi kiya jata; research phase ka kharcha turant P&L mein write off hota hai.",
      "[[AS 29 — Provisions, Contingent Liabilities & Contingent Assets]]: Provision tabhi banta hai jab [[Present Obligation]] ho, outflow probable ho, aur [[Reliable Estimate]] lagaya ja sake.",
    ],
  },
  {
    slug: "adv-acc-company-accounts-amalgamation",
    paperKey: "Paper 1: Advanced Accounting",
    paper: "Paper 1: Advanced Accounting",
    chapterTitle: "Company Accounts, Amalgamation, Reconstruction, Consolidation & Branches",
    generatorTopic: "Amalgamation of Companies",
    relativePdfPath: "Paper 1 Advanced Accounting/CA Inter Adv Accounts Company Accounts, Amalgamation, Reconstruction, Consolidation & Branches.pdf",
    samplePreviewTitle: "Page 1 Preview — Corporate Restructuring & Consolidation (Hinglish)",
    sampleHighlights: [
      "[[AS 14 — Amalgamation]]: Merger vs Purchase method ki 5 conditions aur [[Purchase Consideration (PC)]] mein sirf shareholders ko milne wali payment include hoti hai (debentureholders nahi).",
      "[[Internal Reconstruction]]: Capital Reduction Account ke through accumulated losses aur fictitious assets write off karke Balance Sheet clean ki jati hai.",
      "[[Consolidated Financial Statements (AS 21)]]: Cost of Control (Goodwill / Capital Reserve) aur [[Minority Interest]] ki step-by-step calculation tricks.",
    ],
  },

  // ==================== PAPER 2: CORPORATE AND OTHER LAWS ====================
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((ch) => ({
    slug: `law-chapter-${ch}`,
    paperKey: "Paper 2: Corporate and Other Laws",
    paper: "Paper 2: Corporate and Other Laws",
    chapterTitle: `Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch === 1 || ch === 2
        ? "Preliminary & Incorporation of Company"
        : ch === 3
        ? "Prospectus and Allotment of Securities"
        : ch === 4
        ? "Share Capital and Debentures"
        : ch === 5
        ? "Acceptance of Deposits"
        : ch === 6
        ? "Registration of Charges"
        : ch === 7
        ? "Management and Administration"
        : ch === 8
        ? "Declaration and Payment of Dividend"
        : ch === 9
        ? "Accounts of Companies"
        : ch === 10
        ? "Audit and Auditors"
        : ch === 11
        ? "FEMA, 1999"
        : ch === 12
        ? "The General Clauses Act, 1897"
        : "Interpretation of Statutes",
    relativePdfPath: `Paper 2 Corporate and Other Laws/CA Inter Law Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — CA Inter Law Chapter ${ch} (Hinglish + Sections)`,
    sampleHighlights: [
      `CA Inter Paper 2 Chapter ${ch} ke sabhi [[Mandatory Sections]], time limits, penalties aur ICAI case-study keywords Hinglish mein cover kiye gaye hain.`,
      `Har section ke saath [[Exam Writing Format]] (Provision -> Analysis -> Conclusion) aur past RTP/MTP traps highlighted hain.`,
    ],
  })),

  // ==================== PAPER 3: TAXATION (INCOME TAX + GST) ====================
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((ch) => ({
    slug: `income-tax-chapter-${ch}`,
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: `Income Tax Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch <= 2
        ? "Basic Concepts & Residential Status"
        : ch === 3
        ? "Salaries"
        : ch === 4
        ? "Income from House Property"
        : ch === 5
        ? "Profits and Gains of Business or Profession (PGBP)"
        : ch === 6
        ? "Capital Gains"
        : ch === 7
        ? "Income from Other Sources"
        : ch === 8
        ? "Clubbing & Set Off of Losses"
        : ch === 9
        ? "Deductions from Gross Total Income"
        : "Basic Concepts & Residential Status",
    relativePdfPath: `Paper 3 Taxation/CA Inter Income Tax Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — Income Tax Chapter ${ch} (Hinglish + Sections)`,
    sampleHighlights: [
      `Income Tax Chapter ${ch} ke latest [[Finance Act Amendments]], slab rates, exemptions aur computation steps concise charts mein diye gaye hain.`,
      `[[Section References]], due dates aur ICAI practical problem adjustments ko bold keywords mein highlight kiya gaya hai.`,
    ],
  })),
  {
    slug: "gst-chapter-1-and-2",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapter 1 & 2 — Complete Revision Notes",
    generatorTopic: "GST Supply & Charge",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapter 1 & 2 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapter 1 & 2 (Supply & Charge)",
    sampleHighlights: [
      "[[Section 7 — Scope of Supply]]: Schedule I (Without Consideration), Schedule II (Goods vs Services), aur Schedule III (Negative List) ke sabhi exam points.",
      "[[Section 9 — Levy & Collection]]: Forward Charge vs [[Reverse Charge Mechanism (RCM)]] aur Section 10 Composition Scheme limits.",
    ],
  },
  {
    slug: "gst-chapter-3",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapter 3 — Complete Revision Notes",
    generatorTopic: "GST Supply & Charge",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapter 3 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapter 3 (Charge & Exemptions)",
    sampleHighlights: [
      "[[Exemptions under GST]]: Healthcare, Education, Charitable activities, Agriculture aur Transport services ke latest ICAI exam rules.",
    ],
  },
  {
    slug: "gst-chapter-4-and-5",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapter 4 & 5 — Complete Revision Notes",
    generatorTopic: "Time, Place & Value of Supply",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapter 4 & 5 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapter 4 & 5 (Time & Value of Supply)",
    sampleHighlights: [
      "[[Section 12 & 13 — Time of Supply]]: Goods vs Services (Forward & Reverse Charge) aur Vouchers ke liye exact date rules.",
      "[[Section 15 — Value of Supply]]: Inclusions (subsidies other than Govt, incidental expenses, interest/late fee) aur Discounts exclusion conditions.",
    ],
  },
  {
    slug: "gst-chapter-6-and-7",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapter 6 & 7 — Complete Revision Notes",
    generatorTopic: "Input Tax Credit (ITC)",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapter 6 & 7 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapter 6 & 7 (ITC & Registration)",
    sampleHighlights: [
      "[[Section 16 — Eligibility for ITC]]: 4 mandatory conditions + GSTR-2B matching rule aur [[Section 17(5) Blocked Credits]] ki complete list.",
      "[[Section 22 & 24 — Registration]]: Threshold limits (10L / 20L / 40L) aur Compulsory Registration cases.",
    ],
  },
  {
    slug: "gst-chapter-8",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapter 8 — Complete Revision Notes",
    generatorTopic: "Registration & Tax Invoice",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapter 8 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapter 8 (Tax Invoice, Credit & Debit Notes)",
    sampleHighlights: [
      "[[Section 31 — Tax Invoice]]: Time limit for issuing invoice (Goods vs Continuous Supply vs Services), E-Invoicing aur Dynamic QR Code rules.",
    ],
  },
  {
    slug: "gst-chapters-9-to-15",
    paperKey: "Paper 3: Taxation (DT & IDT)",
    paper: "Paper 3: Taxation (DT & IDT)",
    chapterTitle: "GST Chapters 9 to 15 — Complete Revision Notes",
    generatorTopic: "Registration & Tax Invoice",
    relativePdfPath: "Paper 3 Taxation/CA Inter GST Chapters 9 to 15 Complete Revision Notes.pdf",
    samplePreviewTitle: "Page 1 Preview — GST Chapters 9 to 15 (Accounts, E-Way Bill, Payment & Returns)",
    sampleHighlights: [
      "[[E-Way Bill (Rule 138)]]: Consignment value > ₹50,000 rules, validity period calculation, aur Electronic Cash/Credit Ledger utilization order (Section 49).",
    ],
  },

  // ==================== PAPER 4: COST AND MANAGEMENT ACCOUNTING ====================
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((ch) => ({
    slug: `costing-chapter-${ch}`,
    paperKey: "Paper 4: Cost and Management Accounting",
    paper: "Paper 4: Cost and Management Accounting",
    chapterTitle: `Costing Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch === 2
        ? "Material Cost"
        : ch === 3
        ? "Employee Cost and Direct Expenses"
        : ch === 4
        ? "Overheads: Absorption Costing Method"
        : ch === 5
        ? "Activity Based Costing (ABC)"
        : ch === 6
        ? "Cost Sheet"
        : ch === 8
        ? "Unit & Batch Costing"
        : ch === 9
        ? "Job & Contract Costing"
        : ch === 10
        ? "Process & Operation Costing"
        : ch === 11
        ? "Joint Products and By Products"
        : ch === 12
        ? "Service Costing"
        : ch === 13
        ? "Standard Costing"
        : ch === 14
        ? "Marginal Costing"
        : ch === 15
        ? "Budget and Budgetary Control"
        : "Cost Sheet",
    relativePdfPath: `Paper 4 Cost and Management Accounting/CA Inter Costing Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — Costing Chapter ${ch} (Formulas + ICAI Proformas)`,
    sampleHighlights: [
      `Costing Chapter ${ch} ke sabhi [[Core Formulas]], ICAI statement proformas, aur step-by-step working note formats Hinglish mein diye gaye hain.`,
      `Exam mein aane wale [[Abnormal Loss/Gain]], variance adjustments aur key decision rules highlighted hain.`,
    ],
  })),

  // ==================== PAPER 5: AUDITING AND ETHICS ====================
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((ch) => ({
    slug: `audit-chapter-${ch}`,
    paperKey: "Paper 5: Auditing and Ethics",
    paper: "Paper 5: Auditing and Ethics",
    chapterTitle: `Audit Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch === 1
        ? "Nature, Objective and Scope of Audit"
        : ch === 2
        ? "Audit Strategy, Audit Planning and Audit Programme"
        : ch === 3
        ? "Risk Assessment and Internal Control"
        : ch === 4
        ? "Audit Evidence"
        : ch === 5
        ? "Audit of Items of Financial Statements"
        : ch === 6
        ? "Audit Documentation"
        : ch === 7
        ? "Completion and Review"
        : ch === 8
        ? "Audit Report"
        : ch === 9
        ? "Special Features of Audit of Different Types of Entities"
        : ch === 10
        ? "Audit of Banks"
        : "Ethics and Terms of Audit Engagements",
    relativePdfPath:
      ch === 1
        ? "Paper 5 Auditing and Ethics/CA Inter Audit Chapter 1 Complete Revision Notes (1).pdf"
        : `Paper 5 Auditing and Ethics/CA Inter Audit Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — Audit Chapter ${ch} (Hinglish + ICAI SA Keywords)`,
    sampleHighlights: [
      `Audit Chapter ${ch} ke sabhi [[Standards on Auditing (SAs)]] ke exact examiner keywords (jaise [[Reasonable Assurance]], [[Professional Skepticism]], [[Sufficient Appropriate Audit Evidence]]) highlighted hain.`,
      `Hinglish explanation ke saath [[ICAI Descriptive & Case-Study Points]] bullet format mein diye gaye hain taaki answer writing mein full marks milein.`,
    ],
  })),

  // ==================== PAPER 6: FM AND SM ====================
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((ch) => ({
    slug: `fm-chapter-${ch}`,
    paperKey: "Paper 6: Financial Management & Strategic Management",
    paper: "Paper 6: Financial Management & Strategic Management",
    chapterTitle: `FM Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch === 1
        ? "Scope and Objectives of Financial Management"
        : ch === 2
        ? "Types of Financing"
        : ch === 3
        ? "Financial Analysis and Planning – Ratio Analysis"
        : ch === 4
        ? "Cost of Capital"
        : ch === 5
        ? "Financing Decisions – Capital Structure"
        : ch === 6
        ? "Financing Decisions – Leverages"
        : ch === 7
        ? "Investment Decisions (Capital Budgeting)"
        : ch === 8
        ? "Dividend Decisions"
        : "Management of Working Capital",
    relativePdfPath: `Paper 6 FM and SM/CA Inter FM Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — FM Chapter ${ch} (Formulas + Decision Rules)`,
    sampleHighlights: [
      `FM Chapter ${ch} ke sabhi [[Formulas]], assumptions (Market Value vs Book Value weights, Tax Shield, Cash Flow rules) aur interpretation points covered hain.`,
    ],
  })),
  ...[1, 2, 3, 4].map((ch) => ({
    slug: `sm-chapter-${ch}`,
    paperKey: "Paper 6: Financial Management & Strategic Management",
    paper: "Paper 6: Financial Management & Strategic Management",
    chapterTitle: `SM Chapter ${ch} — Complete Revision Notes`,
    generatorTopic:
      ch <= 2
        ? "Strategic Analysis: External & Internal Environment"
        : "Strategic Choices & Implementation",
    relativePdfPath: `Paper 6 FM and SM/CA Inter SM Chapter ${ch} Complete Revision Notes.pdf`,
    samplePreviewTitle: `Page 1 Preview — Strategic Management Chapter ${ch} (Hinglish + Keywords)`,
    sampleHighlights: [
      `Strategic Management Chapter ${ch} ke sabhi [[ICAI Core Keywords]], Porter's 5 Forces, BCG/Ansoff Matrix aur case-study points Hinglish mein memory tricks ke saath diye gaye hain.`,
    ],
  })),
];