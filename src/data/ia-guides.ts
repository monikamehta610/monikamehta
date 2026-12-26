// Official IBDP assessment & IA structure reference aligned to:
// - IBDP Biology guide (First assessment 2025)
// - IBDP Environmental systems and societies guide (First assessment 2026, updated March 2024)
// All descriptions and checkpoints are original educator summaries.

export interface IaCriterion {
  code: string;
  title: string;
  marks: number;
  weightingNote?: string;
  focus: string;
  checkpoints: string[];
}

export interface AssessmentPaper {
  paper: string;
  duration: string;
  weighting: string;
  totalMarks: string;
  structure: string;
}

export interface SubjectAssessmentSpec {
  slug: "biology" | "ess";
  name: string;
  shortName: string;
  firstAssessment: string;
  guideVersionNote: string;
  iaTitle: string;
  iaDuration: string;
  iaWeightingSL: string;
  iaWeightingHL: string;
  iaTotalMarks: number;
  iaWordLimit: string;
  wordCountExclusions: string[];
  headerDetails: string[];
  collaborativeRule: string;
  criteria: IaCriterion[];
  sampleRQs: string[];
  experimentalHours: {
    sl: string;
    hl: string;
    breakdown: string;
  };
  externalSL: AssessmentPaper[];
  externalHL: AssessmentPaper[];
}

export const SUBJECT_ASSESSMENT_SPECS: Record<"biology" | "ess", SubjectAssessmentSpec> = {
  biology: {
    slug: "biology",
    name: "IBDP Biology",
    shortName: "Biology",
    firstAssessment: "First assessment 2025",
    guideVersionNote: "Biology guide (published February 2023)",
    iaTitle: "The scientific investigation",
    iaDuration: "10 hours",
    iaWeightingSL: "20%",
    iaWeightingHL: "20%",
    iaTotalMarks: 24,
    iaWordLimit: "3,000 words max",
    wordCountExclusions: [
      "Charts and diagrams",
      "Data tables",
      "Equations, formulas and calculations",
      "Citations/references",
      "Bibliography",
      "Headers",
    ],
    headerDetails: [
      "Title of the investigation",
      "IB candidate code (alphanumeric)",
      "IB candidate code for all group members (if applicable)",
      "Number of words",
    ],
    collaborativeRule:
      "Optional groups of up to 3 students. Each student must formulate a unique research question, use unique raw data (different IV, different DV, or distinct subset from a larger dataset), and author an individual report.",
    criteria: [
      {
        code: "RD",
        title: "Research design",
        marks: 6,
        weightingNote: "25% of IA",
        focus: "Context, variables, methodological reasoning, and reproducibility",
        checkpoints: [
          "Describe the research question within a specific biological context including IV/DV (or correlated variables) and relevant background theory.",
          "Explain methodological choices: measurement techniques, range/intervals, sample size/repeats, control variables, and sampling/database selection.",
          "Identify relevant safety, ethical, and environmental considerations.",
          "Present clear, concise procedural steps sufficient for another person to reproduce the investigation.",
        ],
      },
      {
        code: "DA",
        title: "Data analysis",
        marks: 6,
        weightingNote: "25% of IA",
        focus: "Clear/precise recording, processing, uncertainties, and statistics",
        checkpoints: [
          "Record quantitative data (plus relevant qualitative observations) clearly and precisely with units, decimal places, and significant figures.",
          "Address measurement uncertainties appropriately (e.g. ± range, error bars for SD or SE).",
          "Process data accurately using relevant calculations, graphs, and statistical tests (e.g. t-test, chi-squared, correlation / R²).",
          "Follow standard graph and table annotation conventions so processing is easy to follow.",
        ],
      },
      {
        code: "CO",
        title: "Conclusion",
        marks: 6,
        weightingNote: "25% of IA",
        focus: "Justified answer linked to analysis and accepted scientific context",
        checkpoints: [
          "State and justify a conclusion that directly answers the research question and is fully consistent with processed data and uncertainties.",
          "Compare findings critically with traceable, accepted scientific context (published literature, textbooks, or known values).",
        ],
      },
      {
        code: "EV",
        title: "Evaluation",
        marks: 6,
        weightingNote: "25% of IA",
        focus: "Impact of specific weaknesses/limitations and realistic improvements",
        checkpoints: [
          "Explain the relative impact of specific methodological weaknesses and limitations (avoid generic errors) — including range, assumptions, and control issues.",
          "Explain realistic, practical improvements directly tied to the weaknesses and limitations identified.",
        ],
      },
    ],
    sampleRQs: [
      "How does salinity (0–2.0% NaCl) affect the germination rate and radicle elongation of Raphanus sativus seeds over 7 days?",
      "To what extent does substrate concentration influence the initial rate of catalase-catalysed H₂O₂ decomposition measured via O₂ gas sensor?",
      "How does wavelength of light (red, blue, green, white) affect the rate of photosynthesis in Elodea leaf discs determined by flotation time?",
      "Using secondary genomic/ecological databases, is there a correlation between urban tree canopy cover and local bird species richness?",
      "How does ethanol concentration (0–10%) affect membrane permeability in Beta vulgaris tissue measured by spectrophotometric absorbance?",
    ],
    experimentalHours: {
      sl: "40 hours total",
      hl: "60 hours total",
      breakdown: "SL: 20h practical work · 10h collaborative sciences project · 10h scientific investigation. HL: 40h practical work · 10h collaborative sciences project · 10h scientific investigation.",
    },
    externalSL: [
      {
        paper: "Paper 1 (1A + 1B)",
        duration: "1 h 30 min",
        weighting: "36%",
        totalMarks: "55 marks",
        structure: "1A: 30 MCQs (30 marks) · 1B: 4 data-based experimental questions (25 marks). Completed together; calculators permitted.",
      },
      {
        paper: "Paper 2",
        duration: "1 h 30 min",
        weighting: "44%",
        totalMarks: "50 marks",
        structure: "Section A: data-based & short-answer (34 marks) · Section B: 1 of 2 extended-response questions (16 marks).",
      },
    ],
    externalHL: [
      {
        paper: "Paper 1 (1A + 1B)",
        duration: "2 hours",
        weighting: "36%",
        totalMarks: "75 marks",
        structure: "1A: 40 MCQs (40 marks) · 1B: 4 data-based experimental questions (35 marks). Completed together; calculators permitted.",
      },
      {
        paper: "Paper 2",
        duration: "2 h 30 min",
        weighting: "44%",
        totalMarks: "80 marks",
        structure: "Section A: data-based & short-answer (48 marks) · Section B: 2 of 3 extended-response questions (32 marks).",
      },
    ],
  },

  ess: {
    slug: "ess",
    name: "IBDP Environmental Systems & Societies",
    shortName: "ESS",
    firstAssessment: "First assessment 2026",
    guideVersionNote: "ESS guide (published Feb 2024, updated March 2024)",
    iaTitle: "The individual investigation",
    iaDuration: "10 hours",
    iaWeightingSL: "25%",
    iaWeightingHL: "20%",
    iaTotalMarks: 30,
    iaWordLimit: "3,000 words max",
    wordCountExclusions: [
      "Charts and diagrams",
      "Data tables",
      "Equations, formulae and calculations",
      "Citations/references",
      "Bibliography",
      "Headers",
    ],
    headerDetails: [
      "Title of the investigation",
      "Candidate's personal code (alphanumeric — March 2024 update)",
      "All group members' personal codes (if applicable)",
      "Number of words",
    ],
    collaborativeRule:
      "Optional groups of up to 3 students. Students must develop a unique research question, methodology, and unique data (e.g. different IV, different DV, or distinct subset from a communal dataset), and write the report individually.",
    criteria: [
      {
        code: "A",
        title: "Research question and inquiry",
        marks: 4,
        focus: "Environmental issue, background research, and focused RQ",
        checkpoints: [
          "Explain a local or global environmental topic/issue using traceable background research (theory, model, or literature).",
          "State a focused research question that directly addresses the chosen environmental issue and fits within 3,000 words.",
        ],
      },
      {
        code: "B",
        title: "Strategy",
        marks: 4,
        focus: "Environmental/societal strategy and tensions between perspectives",
        checkpoints: [
          "Describe an existing or developing strategy addressing an environmental issue credibly linked to your RQ.",
          "Explain a tension between contrasting perspectives (economic, social, cultural, political, or environmental) arising from that strategy.",
        ],
      },
      {
        code: "C",
        title: "Method",
        marks: 4,
        focus: "Repeatable primary/secondary method yielding sufficient data",
        checkpoints: [
          "Describe a repeatable method (set-up, student role, sampling/surveying technique, and data collection) so a third party can replicate it.",
          "Ensure the method collects sufficient primary or secondary data (qualitative or quantitative) to answer the RQ.",
          "Note: purely descriptive literature reviews are not repeatable methods.",
        ],
      },
      {
        code: "D",
        title: "Treatment of data",
        marks: 6,
        focus: "Clear, detailed, accurate communication and processing",
        checkpoints: [
          "Present raw and processed data clearly with labelled tables/graphs, units, decimal places, and significant figures.",
          "Use appropriate experimental or social-science processing techniques (means, SD, indices, statistical tests, or systems diagrams).",
          "Large raw datasets (e.g. survey outputs, data logging) may be sampled in the body with the rest in an appendix.",
        ],
      },
      {
        code: "E",
        title: "Analysis and conclusion",
        marks: 6,
        focus: "Patterns, bias/reliability/validity/uncertainty, and supported conclusion",
        checkpoints: [
          "Explain all relevant patterns and trends in the data.",
          "Explicitly address measures of bias, reliability, validity, and uncertainty.",
          "Draw a conclusion that answers the RQ and is well supported by the presented analysis.",
        ],
      },
      {
        code: "F",
        title: "Evaluation",
        marks: 6,
        focus: "Specific limitations, improvements, and unresolved questions",
        checkpoints: [
          "Evaluate specific methodological limitations and weaknesses (variable control, precision, data range, assumptions) and their impact on the conclusion.",
          "Evaluate improvements directly targeting those weaknesses.",
          "Describe unresolved questions arising from the investigation and how they affect the conclusion.",
        ],
      },
    ],
    sampleRQs: [
      "To what extent does distance from a main road correlate with ground-level lichen diversity and air-quality perceptions among local residents?",
      "How does soil compaction vary across three contrasting urban land-use zones, and what does this imply for stormwater infiltration?",
      "Is there a significant difference in nitrate and dissolved oxygen levels upstream versus downstream of agricultural runoff along a local creek?",
      "How do environmental value systems and household recycling habits vary across different age cohorts in a school community (stratified survey)?",
      "Using secondary World Bank / Our World in Data records, to what extent does per-capita renewable energy share correlate with CO₂ intensity across selected OECD nations?",
    ],
    experimentalHours: {
      sl: "50 hours total",
      hl: "50 hours total",
      breakdown: "Both SL & HL: 30h practical work (lab, classroom & fieldwork) · 10h collaborative sciences project · 10h individual investigation.",
    },
    externalSL: [
      {
        paper: "Paper 1",
        duration: "1 hour",
        weighting: "25%",
        totalMarks: "35 marks",
        structure: "Previously unseen case study with varied data forms; all questions compulsory. GDC permitted; SI units encouraged.",
      },
      {
        paper: "Paper 2",
        duration: "2 hours",
        weighting: "50%",
        totalMarks: "60 marks",
        structure: "Section A: short-answer & data-based (40 marks) · Section B: 1 of 2 structured essays (20 marks; final part = 9 marks markband).",
      },
    ],
    externalHL: [
      {
        paper: "Paper 1",
        duration: "2 hours",
        weighting: "30%",
        totalMarks: "70 marks",
        structure: "Previously unseen case study with varied data forms; all questions compulsory. Includes HL lenses; GDC permitted.",
      },
      {
        paper: "Paper 2",
        duration: "2 h 30 min",
        weighting: "50%",
        totalMarks: "80 marks",
        structure: "Section A: short-answer & data-based (40 marks) · Section B: 2 of 3 structured essays (40 marks; each final part = 9 marks markband).",
      },
    ],
  },
};

export const SHARED_IA_RULES = [
  "Same IA criteria apply at both SL and HL within each subject.",
  "Whole-number marks only, applied independently using a best-fit model.",
  "Teachers may give feedback on ONE draft only (oral or written) without editing it; the next version is final.",
  "A student's Extended Essay (EE) must NOT duplicate or be based on the same research question as their IA.",
  "All sources, images, datasets, and paraphrased ideas must be cited consistently.",
];
