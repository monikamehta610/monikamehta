// Original Educator Toolkit content — strictly separated per subject:
// - IBDP Biology guide (First assessment 2025)
// - IBDP ESS guide (First assessment 2026, updated March 2024)

export interface PracticalInvestigation {
  id: string;
  title: string;
  subject: "biology" | "ess";
  type: "Lab" | "Fieldwork" | "Database" | "Simulation" | "Survey";
  topics: string;
  level: "SL & HL" | "HL Only";
  tools: string[];
  inquiryFocus: string;
  summary: string;
  safetyEthics: string;
}

export const BIOLOGY_PRACTICALS: PracticalInvestigation[] = [
  {
    id: "bio-microscopy",
    title: "Temporary Mount Microscopy & Scale Bar Calibration",
    subject: "biology",
    type: "Lab",
    topics: "A2.2 · Cell structure",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2: Precise measurement & uncertainty",
    summary: "Prepare stained mounts (e.g. onion epidermis), measure cell lengths using an eyepiece graticule, calculate actual size and magnification, and construct annotated drawings with scale bars.",
    safetyEthics: "Eye protection for stains; safe glass coverslip handling and sharps disposal.",
  },
  {
    id: "bio-enzymes",
    title: "Catalase / Amylase Rate of Reaction & Inhibition",
    subject: "biology",
    type: "Lab",
    topics: "C1.1 · Enzymes & metabolism",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Technology", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 1 & 2: Variables, rate calculation & graph modelling",
    summary: "Use O₂/gas pressure sensors or colorimetry to quantify initial reaction rate across temperature, pH, substrate concentration, or reversible inhibitor ranges; compare results against theoretical sketch models.",
    safetyEthics: "Dilute H₂O₂ goggles/gloves; responsible aqueous waste disposal.",
  },
  {
    id: "bio-osmosis",
    title: "Plant Tissue Osmosis & Isotonic Concentration (SE Error Bars)",
    subject: "biology",
    type: "Lab",
    topics: "D2.3 · Water potential",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2 & 3: SD/SE error bars, interpolation & validity",
    summary: "Immerse replicate plant cylinders across serial dilutions of sucrose, measure % mass and length change, plot mean ± SE, interpolate the isotonic molarity, and (HL) apply ψw = ψs + ψp.",
    safetyEthics: "Safe cork-borer/scalpel cutting on a tile; food-grade materials composted after lab.",
  },
  {
    id: "bio-photosynthesis",
    title: "Pigment Chromatography (Rf) & Leaf-Disc Limiting Factors",
    subject: "biology",
    type: "Lab",
    topics: "C1.3 · Photosynthesis",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 1: Hypothesis testing & control variables",
    summary: "Separate leaf pigments by TLC/paper chromatography to compute Rf values, then test light intensity, wavelength, or bicarbonate CO₂ concentration on floating leaf-disc oxygenation rates.",
    safetyEthics: "Fume hood & nitrile gloves for chromatography solvents; no open flames near volatile solvents.",
  },
  {
    id: "bio-mitotic",
    title: "Root-Tip Squash & Mitotic Index Analysis",
    subject: "biology",
    type: "Lab",
    topics: "D2.1 · Cell & nuclear division",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2: Repeat counts & biological variability",
    summary: "Observe prepared slides or squash mounts across multiple fields of view to identify mitotic phases and calculate mitotic index % (HL) with standard deviation.",
    safetyEthics: "If preparing fresh squashes, wear goggles/gloves for warm dilute HCl/stains and follow local disposal rules.",
  },
  {
    id: "bio-stomata",
    title: "Leaf-Cast Stomatal Density Across Light Environments",
    subject: "biology",
    type: "Lab",
    topics: "B3.1 · Gas exchange",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2: Replicate trials & field-of-view area",
    summary: "Make clear varnish impressions of sun vs shade leaves (or upper vs lower surfaces), count stomata across 5+ fields of view, convert to mm⁻², and run a t-test.",
    safetyEthics: "Ventilated room for nail varnish; wash hands thoroughly afterward.",
  },
  {
    id: "bio-transect",
    title: "Belt Transect Species Distribution & Chi-Squared Association",
    subject: "biology",
    type: "Fieldwork",
    topics: "B4.1 · C4.1 · Populations & tolerance",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Technology", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 1–3: Random quadrat sampling, SD & χ² test (p = 0.05)",
    summary: "Correlate plant species presence/absence with an abiotic sensor gradient (light, soil pH, or temperature) using belt transects and quadrats, then apply a 2×2 chi-squared test for interspecific association.",
    safetyEthics: "Minimal habitat disturbance; leave organisms in place; risk-assess terrain and allergies.",
  },
  {
    id: "bio-mesocosm",
    title: "Sealed Aquatic/Microbial Mesocosm Stability Model",
    subject: "biology",
    type: "Simulation",
    topics: "D4.2 · Stability & change",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Technology"],
    inquiryFocus: "Inquiry 3: Nutrient recycling, energy flow & model limits",
    summary: "Establish sealed glass vessels preventing matter exchange while allowing light transfer; track weekly organism health, pH, and turbidity to evaluate conditions sustaining ecosystem stability.",
    safetyEthics: "Follow IB experimentation guidelines: avoid distress or harm to live animals; microbial/aquatic setups preferred.",
  },
  {
    id: "bio-skull-genome",
    title: "Genome Size & Hominid Dentition Database Inquiry",
    subject: "biology",
    type: "Database",
    topics: "A3.1 & B4.2 · Genomes & niches",
    level: "SL & HL",
    tools: ["Tool 2: Technology", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2 & 3: Sampling secondary data & correlation",
    summary: "Extract genome sizes (Mb) across diverse taxa to evaluate correlation with complexity, or inspect digital skull collections to infer diet from canine/molar morphology.",
    safetyEthics: "Cite all open-access databases accurately with access dates (academic integrity).",
  },
];

export const ESS_PRACTICALS: PracticalInvestigation[] = [
  {
    id: "ess-water-quality",
    title: "Water Quality Index, BOD & Biotic Index Field Study",
    subject: "ess",
    type: "Fieldwork",
    topics: "4.4 · Water pollution",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Technology", "Tool 3: Mathematics"],
    inquiryFocus: "Inquiry 2 & 3: Uncertainty, bias & reliability",
    summary: "Compare upstream vs downstream water samples using DO/pH/temp probes, Secchi disc turbidity, nitrate/phosphate strips, 5-day BOD (20°C), and (HL) a named biotic index such as Trent.",
    safetyEthics: "Gloves/sanitizing around natural water; water-safety buddy protocol; avoid entering deep or fast currents.",
  },
  {
    id: "ess-soil-profile",
    title: "Comparative Soil Texture, NPK, Infiltration & Carbon Loss",
    subject: "ess",
    type: "Fieldwork",
    topics: "5.1 · Soil systems",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 3: Mathematics", "Tool 4: Systems & models"],
    inquiryFocus: "Inquiry 1 & 2: Controlled sampling & systems diagramming",
    summary: "Sample subsoil (B horizon) from a cultivated vs natural site; determine sand/silt/clay fractions (jar settling/triangle), NPK, drainage rate, and dry-mass carbon change after combustion.",
    safetyEthics: "Fume-safe heating for loss-on-ignition; heatproof mats/tongs and eye protection.",
  },
  {
    id: "ess-transect",
    title: "Transect Zonation, Kite Diagrams & Simpson's Diversity",
    subject: "ess",
    type: "Fieldwork",
    topics: "2.1 · 2.5 · 3.1 · 3.2",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Technology", "Tool 3: Mathematics", "Tool 4: Systems & models"],
    inquiryFocus: "Inquiry 1–3: Systematic vs random sampling & species diversity",
    summary: "Lay a transect along an abiotic gradient or perpendicular to a site of human disturbance; record percentage cover/frequency and abiotic data, plot kite diagrams, and calculate Simpson's reciprocal index (D).",
    safetyEthics: "Minimal habitat disturbance; leave organisms in place; risk-assess terrain, weather, and allergies.",
  },
  {
    id: "ess-bottle-system",
    title: "Bottle Ecosystem Systems Diagram & Equilibrium Study",
    subject: "ess",
    type: "Simulation",
    topics: "1.2 · Systems",
    level: "SL & HL",
    tools: ["Tool 1: Experimental techniques", "Tool 4: Systems & models"],
    inquiryFocus: "Inquiry 3: Storages, transfers, transformations & model accuracy",
    summary: "Build a bottle ecosystem, aquarium, or terrarium; construct a systems diagram showing storages and flows and compare variables (e.g. light or nutrient level) across setups.",
    safetyEthics: "Follow IB experimentation guidelines: no pain or distress to live animals; plant/microbial setups recommended.",
  },
  {
    id: "ess-values-survey",
    title: "Environmental Values & Sustainable Behaviour Survey",
    subject: "ess",
    type: "Survey",
    topics: "1.1 · 5.2 · 6.3 · 7.1",
    level: "SL & HL",
    tools: ["Tool 1: Surveys/interviews", "Tool 2: Google Forms/spreadsheets", "Tool 3: Statistics"],
    inquiryFocus: "Inquiry 1–3: Sampling bias, piloting & Likert analysis",
    summary: "Design and pilot a mixed open/closed Likert-scale survey investigating diets, ecosystem-service values, or climate-action attitudes; analyse with χ², Mann–Whitney/t-test, or Spearman's r.",
    safetyEthics: "Written informed consent (especially over age 12 per ESS guide); strict anonymity and unbiased question phrasing.",
  },
  {
    id: "ess-albedo-ghg",
    title: "Closed-System Albedo & Greenhouse Gas Warming Model",
    subject: "ess",
    type: "Lab",
    topics: "6.1 · Introduction to the atmosphere",
    level: "HL Only",
    tools: ["Tool 1: Experimental techniques", "Tool 2: Data logging", "Tool 4: Systems & models"],
    inquiryFocus: "Inquiry 3: Evaluating model limitations vs real atmosphere",
    summary: "Log air temperature inside identical sealed flasks exposed to a constant lamp while varying surface albedo (dark vs reflective) or CO₂ concentration, then evaluate model simplifications.",
    safetyEthics: "Ensure lamps do not overheat plastics or cause burns; maintain identical lamp distances.",
  },
  {
    id: "ess-secondary-stats",
    title: "Gapminder / World Bank / Our World in Data Policy Audit",
    subject: "ess",
    type: "Database",
    topics: "4.2 · 6.2 · 7.1 · 7.2 · 8.1 · 8.3",
    level: "SL & HL",
    tools: ["Tool 2: Open databases & GIS", "Tool 3: Statistical tests"],
    inquiryFocus: "Inquiry 2 & 3: Source credibility, correlation & equity",
    summary: "Test a quantitative hypothesis linking a socio-economic indicator with energy mix, water stress, TFR, or urban PM2.5 across nations using Pearson/Spearman r, t-test, or ANOVA.",
    safetyEthics: "Full referencing with URL and access date; distinguish correlation from causation.",
  },
];

export const SUBJECT_SKILLS_OVERVIEW = {
  biology: {
    hoursLabel: "Biology (2025) — SL 40h · HL 60h Experimental Programme",
    hoursBreakdown: "SL: 20h practical work · 10h collaborative sciences project · 10h scientific investigation. HL: 40h practical work · 10h collaborative sciences project · 10h scientific investigation.",
    tools: [
      "Tool 1: Experimental techniques — safety, precise measurement, chromatography, spectrophotometry, serial dilutions, microscopy, sampling, karyograms, cladograms.",
      "Tool 2: Technology — sensors, databases, models/simulations, spreadsheets, graphing, image analysis.",
      "Tool 3: Mathematics — central tendency, SD/SE/IQR, magnifications, Simpson's D, Lincoln index, χ², t-test, r/R², graphing.",
    ],
    inquiryStages: [
      "Inquiry 1: Exploring and designing — research questions, hypotheses, IV/DV/controls, range/repeats, piloting & safety/ethics.",
      "Inquiry 2: Collecting and processing data — quantitative precision, qualitative observations, outliers, accuracy/precision/reliability/validity.",
      "Inquiry 3: Concluding and evaluating — accepted scientific context, uncertainties, random vs systematic errors, methodological limits & improvements.",
    ],
    safetyNote: "No experiment may inflict pain or cause distress to humans or live animals. Ensure informed written consent for any investigation involving human participants.",
  },
  ess: {
    hoursLabel: "ESS (2026) — SL & HL 50h Experimental Programme",
    hoursBreakdown: "Both SL & HL: 30h practical work (lab, classroom & fieldwork) · 10h collaborative sciences project · 10h individual investigation.",
    tools: [
      "Tool 1: Experimental techniques — lab work, dry-mass plant biomass, fieldwork, biotic index (HL), questionnaires/surveys/interviews, secondary data.",
      "Tool 2: Technology — data logging, simulations, spreadsheets, Gapminder/World Bank/Our World in Data, GIS/ArcGIS, footprint calculators.",
      "Tool 3: Mathematics — SI units, graphing (incl. kite & box plots), SD/variance/ANOVA/χ²/t-test/Spearman's r, indices, natural increase & doubling time.",
      "Tool 4: Systems and models — transfers/transformations/stores, biogeochemical & urban diagrams, DTM, doughnut/circular models, energy efficiency (HL).",
    ],
    inquiryStages: [
      "Inquiry 1: Exploring and designing — environmental issue, concise RQ, null/alternative hypotheses, variables, sample sizes, risk assessment & website validity.",
      "Inquiry 2: Collecting and processing data — precision, raw tables/sources, error bars, systems diagrams, stats, bias & random/systematic errors.",
      "Inquiry 3: Concluding and evaluating — justified conclusion vs secondary sources, uncertainties, strengths, limitations, source reliability & improvements.",
    ],
    safetyNote: "Per the ESS guide: no experiments involving other people without written consent and understanding (anonymity/consent for survey respondents over age 12), and no pain or distress to humans or live animals.",
  },
};

// ── Formative Assessment Activities (subject-tailored examples) ─────────────
export interface FormativeActivity {
  title: string;
  timing: string;
  biologyDescription: string;
  essDescription: string;
}

export const FORMATIVE_ACTIVITIES: FormativeActivity[] = [
  {
    title: "2-Minute Sketch-and-Compare",
    timing: "Starter / Mid-lesson",
    biologyDescription: "Students draw an unscaled trend graph (e.g. enzyme rate vs temperature, oxygen dissociation curve, or sigmoid population growth) before seeing data; compare shapes in pairs to surface assumptions.",
    essDescription: "Students draw an unscaled trend graph (e.g. yield vs fishing effort, DTM stage curves, or diurnal ozone peak) before seeing data; compare shapes in pairs to surface assumptions.",
  },
  {
    title: "Command-Term Ladder Rewrite",
    timing: "10 min · Exam skills",
    biologyDescription: "Take one Biology prompt (e.g. membrane transport or natural selection) and rewrite responses progressively at State → Outline → Describe → Explain → Evaluate so students feel the leap in depth.",
    essDescription: "Take one ESS prompt (e.g. desalination or soil conservation) and rewrite responses progressively at State → Outline → Describe → Explain → Evaluate → To what extent.",
  },
  {
    title: "Faded Error-Spotting Card",
    timing: "5–8 min · Assessment for learning",
    biologyDescription: "Hand out a flawed student-style micrograph calculation, Punnett cross, or enzyme graph with 3 planted errors (missing units, wrong axis scale, correlation claimed as causation). Pairs annotate fixes.",
    essDescription: "Hand out a flawed student-style systems diagram, kite diagram, or climate graph with 3 planted errors (mislabelled transfer/transformation, missing units, correlation claimed as causation). Pairs annotate fixes.",
  },
  {
    title: "Three-Part Exit Ticket",
    timing: "End of lesson",
    biologyDescription: "(1) One concept mastered, (2) one linking-question connection across Biology themes/levels, (3) one muddiest question — scan in 2 minutes to shape the next starter.",
    essDescription: "(1) One concept mastered, (2) one connection to Perspectives, Systems, or Sustainability, (3) one muddiest question — scan in 2 minutes to shape the next starter.",
  },
  {
    title: "Peer Rubric Calibration (Single Criterion)",
    timing: "15 min · IA prep",
    biologyDescription: "Before submitting drafts, students apply one official 2025 Biology IA criterion (e.g. Research design or Evaluation) to an anonymized sample snippet and justify a best-fit whole-number mark out of 6.",
    essDescription: "Before submitting drafts, students apply one official 2026 ESS IA criterion (e.g. Criterion B: Strategy [4] or Criterion F: Evaluation [6]) to an anonymized sample snippet and justify a best-fit whole-number mark.",
  },
];

// ── Misconception Diagnostics (strictly separated!) ──────────────────────────
export interface DiagnosticItem {
  subject: "biology" | "ess";
  topic: string;
  misconception: string;
  fix: string;
}

export const MISCONCEPTION_DIAGNOSTICS: DiagnosticItem[] = [
  // Biology only (First assessment 2025)
  {
    subject: "biology",
    topic: "D2.3 · Osmosis",
    misconception: "Describing osmosis as water moving 'from high water concentration to low water concentration'.",
    fix: "The 2025 Biology guide explicitly requires expressing direction in terms of solute concentration (less concentrated / hypotonic → more concentrated / hypertonic) or water potential ψw = ψs + ψp (HL).",
  },
  {
    subject: "biology",
    topic: "C1.2 · Respiration",
    misconception: "Equating cellular respiration with breathing / gas exchange, or claiming plants only respire at night.",
    fix: "Contrast mitochondrial/cellular ATP synthesis from carbon compounds (24/7 in both autotrophs & heterotrophs) with ventilation/diffusion across exchange surfaces.",
  },
  {
    subject: "biology",
    topic: "D1.3 / D4.1 · Evolution",
    misconception: "Saying organisms 'adapt or mutate on purpose' in order to survive an environmental change.",
    fix: "Reinforce that mutations occur randomly and pre-existing heritable variation is filtered differentially by selection pressures — acquired traits are not heritable.",
  },
  {
    subject: "biology",
    topic: "C4.1 · Sigmoid growth",
    misconception: "Assuming a 'lag phase' is required as part of the standard sigmoid population growth curve.",
    fix: "The 2025 Biology guide notes a lag phase is not expected as part of sigmoid population growth; test exponential fit using a logarithmic y-axis plot.",
  },
  {
    subject: "biology",
    topic: "A2.2 / B2.2 · Cell theory & organelles",
    misconception: "Calling the cell wall, cytoplasm, or cytoskeleton 'organelles', or treating viruses as living cells.",
    fix: "Specify that nuclei, vesicles, ribosomes, and plasma membranes count as organelles while cell wall, cytoskeleton, and cytoplasm do not; viruses lack independent metabolism.",
  },
  {
    subject: "biology",
    topic: "IA · 2025 Criteria",
    misconception: "Assuming Biology uses the old 5-criterion rubric (Personal engagement, Exploration, Analysis, Evaluation, Communication).",
    fix: "First assessment 2025 uses 4 criteria × 6 marks = 24 total marks (Research design, Data analysis, Conclusion, Evaluation), 3,000-word max, 20% SL & HL.",
  },

  // ESS only (First assessment 2026)
  {
    subject: "ess",
    topic: "2.2 · Energy pyramids",
    misconception: "Thinking organisms at higher trophic levels must eat more food solely to obtain enough energy.",
    fix: "Explicitly flagged in the 2026 ESS guide: higher trophic levels support less total biomass/fewer individuals because energy is lost at each transfer, mainly as heat from cellular respiration.",
  },
  {
    subject: "ess",
    topic: "2.2 · 10% Rule (HL)",
    misconception: "Treating '10% ecological efficiency' as an exact fixed law across every ecosystem.",
    fix: "HL 2.2.28 emphasizes that trophic transfer efficiency varies widely between ecosystems, trophic levels, and species — 10% is neither a fixed amount nor a true average.",
  },
  {
    subject: "ess",
    topic: "6.4 vs 6.1 · Ozone & Climate",
    misconception: "Claiming the hole in the ozone layer lets in extra heat and causes global warming.",
    fix: "Separate stratospheric ozone absorption of UV radiation (DNA/cataract protection) from tropospheric GHG absorption/re-emission of long-wave infrared radiation.",
  },
  {
    subject: "ess",
    topic: "2.5 · Zonation vs Succession",
    misconception: "Using 'zonation' and 'succession' interchangeably for changes along a gradient.",
    fix: "Zonation is a spatial change along an environmental gradient (e.g. tide level, altitude); succession is a temporal replacement of communities over time.",
  },
  {
    subject: "ess",
    topic: "1.2 · Transfers vs Transformations",
    misconception: "Labelling every arrow in a systems diagram as a generic 'flow' without separating change of place from change of state/form.",
    fix: "Transfers change location only (e.g. runoff, feeding); transformations change chemical nature, state, or energy form (e.g. evaporation, photosynthesis, combustion).",
  },
  {
    subject: "ess",
    topic: "IA · 2026 Criteria",
    misconception: "Using the old 2017 ESS IA rubric (4 criteria × 6 = 24 marks, 1,500–2,250 words).",
    fix: "2026 first assessment uses 6 criteria totalling 30 marks (A:4, B:4, C:4, D:6, E:6, F:6), 3,000-word max, SL 25% / HL 20%, and requires 'candidate's personal code' at the top.",
  },
];

// ── Command Terms (strictly per official subject glossary) ──────────────────
export const COMMAND_TERMS_BY_SUBJECT = {
  biology: [
    {
      ao: "AO1 — Demonstrate knowledge",
      terms: [
        { term: "Define", desc: "Give the precise meaning of a word, phrase, concept or physical quantity." },
        { term: "Draw", desc: "Represent by means of a labelled, accurate diagram or graph, using a pencil and ruler for straight lines." },
        { term: "Label / List / Measure / State", desc: "Provide brief, specific answers or values without explanation or calculation." },
      ],
    },
    {
      ao: "AO2 — Understand and apply",
      terms: [
        { term: "Annotate", desc: "Add brief notes to a diagram or graph." },
        { term: "Calculate / Estimate", desc: "Obtain a numerical answer showing working, or an approximate value." },
        { term: "Describe", desc: "Give a detailed account." },
        { term: "Distinguish", desc: "Make clear the differences between two or more concepts or items." },
        { term: "Identify / Outline", desc: "Select from possibilities; give a brief account or summary." },
      ],
    },
    {
      ao: "AO3 — Analyse, evaluate and synthesize",
      terms: [
        { term: "Analyse / Comment", desc: "Break down essential elements/structure; give a judgement based on a statement or calculation." },
        { term: "Compare / Compare and contrast", desc: "Account for similarities (and differences) referring to both items throughout." },
        { term: "Construct / Deduce / Design / Determine / Predict / Sketch / Suggest", desc: "Display logically, conclude from given data, plan models/methods, obtain the only answer, forecast, sketch shape, or propose a hypothesis." },
        { term: "Discuss", desc: "Offer a considered, balanced review with supported opinions/conclusions." },
        { term: "Evaluate", desc: "Make an appraisal by weighing up strengths and limitations." },
        { term: "Explain / Justify", desc: "Give a detailed account including reasons/causes; give valid reasons or evidence to support a conclusion." },
      ],
    },
  ],
  ess: [
    {
      ao: "AO1 — Knowledge and understanding",
      terms: [
        { term: "Define", desc: "Give the precise meaning of a word, phrase, concept or physical quantity." },
        { term: "Draw", desc: "Represent by means of a labelled, accurate diagram or graph, using a pencil and ruler for straight lines." },
        { term: "Label / List / Measure / State", desc: "Provide brief, specific answers or values without explanation or calculation." },
      ],
    },
    {
      ao: "AO2 — Application and analysis",
      terms: [
        { term: "Annotate", desc: "Add brief notes to a diagram or graph." },
        { term: "Apply", desc: "Use an idea, equation, principle, theory or law in relation to a given problem or issue." },
        { term: "Calculate / Estimate", desc: "Obtain a numerical answer showing relevant stages, or an approximate value." },
        { term: "Describe / Distinguish / Outline", desc: "Detailed account; make clear differences; brief account or summary." },
        { term: "Identify / Interpret", desc: "Select from possibilities; use knowledge to recognize trends and draw conclusions from data." },
      ],
    },
    {
      ao: "AO3 & AO4 — Evaluation, synthesis and skills",
      terms: [
        { term: "Analyse / Comment", desc: "Break down essential elements/structure; give a judgement from a statement or calculation." },
        { term: "Compare and contrast", desc: "Account for similarities and differences referring to both items throughout." },
        { term: "Construct / Deduce / Demonstrate / Derive / Design / Determine", desc: "Display logically, conclude from data, show with reasoning/examples, manipulate equations, plan a model, or find the only answer." },
        { term: "Discuss / Examine", desc: "Balanced review with evidence; uncover assumptions and interrelationships." },
        { term: "Evaluate / Explain / Justify", desc: "Weigh strengths and limitations; give reasons/causes; support conclusions with valid evidence." },
        { term: "Predict / Sketch / Suggest / To what extent", desc: "Forecast result, sketch trend/shape, propose a solution, or weigh merits of an argument with sound evidence." },
      ],
    },
  ],
};

// ── Marking Guidance (strictly per subject) ──────────────────────────────────
export const MARKING_GUIDANCE_BY_SUBJECT = {
  biology: [
    {
      title: "Best-Fit Criterion Marking (Biology IA — 24 marks)",
      detail: "Apply Research design (6), Data analysis (6), Conclusion (6), and Evaluation (6) independently using whole numbers only. Balance overall performance inside each level band rather than requiring perfection on every bullet.",
    },
    {
      title: "Paper 1B — Data-Based Experimental Questions",
      detail: "SL: 25 marks (4 questions). HL: 35 marks (4 questions). Emphasize raw-to-processed calculations, error bars, experimental controls, and Nature of Science (NOS) evaluations.",
    },
    {
      title: "Paper 2 Section B — Extended Response",
      detail: "SL: choose 1 of 2 questions (16 marks). HL: choose 2 of 3 questions (32 marks total). Reward command-term precision, correct terminology, and linked conceptual reasoning across Themes A–D.",
    },
  ],
  ess: [
    {
      title: "Best-Fit Criterion Marking (ESS IA — 30 marks)",
      detail: "Apply Criteria A (4), B (4), C (4), D (6), E (6), and F (6) independently using whole numbers only. Minor errors that do not affect the conclusion should not block top marks in Criterion D.",
    },
    {
      title: "Paper 1 — Unseen Case Study Resource Booklet",
      detail: "SL: 1 hour, 35 marks (25%). HL: 2 hours, 70 marks (30%). All questions compulsory. Reward explicit citation of booklet figures, SI units, and systems evaluation.",
    },
    {
      title: "Paper 2 Section B — 9-Mark Essay Markband",
      detail: "SL: 1 of 2 essays (20 marks). HL: 2 of 3 essays (40 marks). The final 9 marks reward breadth + depth of connected ESS concepts, precise terminology, well-explained named examples, balanced analysis, and explicit justified conclusions (plus HL lenses at HL).",
    },
  ],
};

// ── Professional Reflections (strictly separated per subject!) ───────────────
export interface TeachingReflection {
  id: string;
  subject: "biology" | "ess";
  category: string;
  title: string;
  readTime: string;
  summary: string;
  body: string[];
  classroomTakeaways: string[];
}

export const PROFESSIONAL_REFLECTIONS: TeachingReflection[] = [
  // Biology reflections
  {
    id: "bio-challenging-concepts",
    subject: "biology",
    category: "Teaching Challenging Topics",
    title: "Fixing Persistent Biology Misconceptions: Osmosis, Respiration, and Evolution",
    readTime: "4 min read",
    summary: "Replacing intuitive everyday phrasing with 2025-guide precision around solute concentration, cellular ATP synthesis, and random mutation.",
    body: [
      "Students rarely lose marks in IBDP Biology simply for forgetting vocabulary — they lose marks when everyday language slips into exam explanations. Saying 'water concentration', 'plants only respire at night', or 'bacteria mutate to survive antibiotics' sounds plausible in conversation but contradicts the 2025 syllabus.",
      "Opening a lesson with visual conflict — such as asking students to sketch an enzyme curve or predict what happens to a plant tissue mass line before revealing real sensor data — makes the flaw visible immediately so the corrected molecular mechanism sticks.",
    ],
    classroomTakeaways: [
      "Frame osmosis strictly in terms of solute concentration (hypotonic → hypertonic) and water potential (ψw = ψs + ψp at HL).",
      "Always pair correlation plots (CHD epidemiology, Antarctic ice cores, axon speed) with an explicit confounding-variable check.",
      "Clarify organelles (ribosomes, vesicles, nuclei yes; cell wall, cytoplasm, cytoskeleton no) right when introducing electron micrographs.",
    ],
  },
  {
    id: "bio-differentiation",
    subject: "biology",
    category: "Differentiation & Inclusive Access",
    title: "Supporting Mixed SL & HL Biology Cohorts Without Lowering Inquiry",
    readTime: "3 min read",
    summary: "Scaffolding prior-learning gaps, EAL scientific language, and ATL skills while keeping conceptual depth high across Themes A–D.",
    body: [
      "The 2025 Biology guide notes students may take SL without prior formal science background, while HL builds substantially greater depth and networked knowledge (240h vs 150h). Differentiating the scaffold rather than the core concept keeps every learner thinking like a biologist.",
      "Use annotated micrograph templates alongside blank challenge versions, model command-term steps visibly, and gradually fade IA planning checklists across formative practicals before students begin their 10-hour scientific investigation.",
    ],
    classroomTakeaways: [
      "Provide bilingual/visual terminology banks during formative practice so EAL students communicate reasoning accurately.",
      "Use structured lab roles (variable checker, data logger, error evaluator) to build collaborative ATL skills.",
      "Reserve HL extension prompts (e.g. Hardy–Weinberg, χ² linkage tests, molecular clocks) as natural next-step stations.",
    ],
  },
  {
    id: "bio-edtech",
    subject: "biology",
    category: "Technology & Practical Biology",
    title: "Balancing Digital Tools with Hands-On Microscopy and Sketching",
    readTime: "3 min read",
    summary: "Where sensors, molecular viewers, and open genomic databases shine — and where paper drawing still builds deeper understanding.",
    body: [
      "Tool 2 of the 2025 Biology guide highlights gas/colorimetry sensors, spreadsheets, molecular visualization viewers (such as for nucleosomes in A1.2), and open genome/allele databases. These free class time from tedious arithmetic so students can focus on interpreting variance, R², and statistical tests.",
      "Still, drawing a fluid mosaic membrane, dicot stem plan diagram, or amino acid backbone by hand exposes hidden misconceptions far faster than passively reading slides. Pair digital data tools with crisp paper-and-pencil biological drawing.",
    ],
    classroomTakeaways: [
      "Require students to annotate spreadsheet formulas and error-bar choices (SD vs SE) rather than pasting unexplained screenshots.",
      "Pair 3D molecular viewers with simple 2D exam-ready sketches for nucleosomes, enzymes, and membranes.",
      "Reinforce citation integrity and authentic authoring whenever students query external biological databases.",
    ],
  },
  {
    id: "bio-ethics-sensitive",
    subject: "biology",
    category: "Sensitive Topics & NOS",
    title: "Guiding Classroom Discussions on Gene Editing, Health Data, and Research Ethics",
    readTime: "3 min read",
    summary: "Handling sensitive topics such as CRISPR, HIV, reproduction, and commercial genetic tests through balanced Nature of Science lenses.",
    body: [
      "Topics across Theme C and Theme D — including CRISPR–Cas9 germline editing, commercial genetic screening, vaccines/herd immunity, and HRT trials — naturally raise ethical, personal, and social questions.",
      "Framing discussions around verifiable evidence, peer review, and the difference between pragmatic scientific truth and absolute certainty equips students to evaluate media headlines critically and respectfully.",
    ],
    classroomTakeaways: [
      "Establish discussion norms that separate critiquing claims/evidence from judging personal beliefs.",
      "Use real NOS contrasts (e.g. observational HRT correlation vs randomized controlled trials) to teach why methodology matters.",
      "Model clear academic integrity when discussing ethics boards and human/animal experimentation guidelines.",
    ],
  },

  // ESS reflections
  {
    id: "ess-systems-feedback",
    subject: "ess",
    category: "Teaching Challenging Topics",
    title: "Making Systems Thinking Concrete: Feedback Loops, Tipping Points, and Model Limits",
    readTime: "4 min read",
    summary: "Helping ESS students move beyond definitions to build accurate stores/flows diagrams and evaluate environmental models.",
    body: [
      "The 2026 ESS guide places Perspectives (1.1), Systems (1.2), and Sustainability (1.3) as the cognitive foundation for every later topic. Students often memorize 'positive feedback destabilizes' without realizing how to apply it cleanly to eutrophication, ice-albedo loss, or permafrost methane.",
      "Start with familiar systems — like the school cafeteria, campus water drainage, or a sealed bottle ecosystem — and explicitly require students to separate transfers (location change) from transformations (state/chemical/energy change) on every arrow.",
    ],
    classroomTakeaways: [
      "Pair 'positive/negative feedback' with 'amplifying / stabilizing' during initial modelling lessons.",
      "Ask students to name one simplification and one lost accuracy whenever they use a model (DTM, Daisyworld, climate projections, Doughnut).",
      "Practice distinguishing spatial zonation from temporal succession with side-by-side field photos.",
    ],
  },
  {
    id: "ess-differentiation",
    subject: "ess",
    category: "Differentiation & Inclusive Access",
    title: "Balancing Interdisciplinary Inquiry Across SL and HL Lenses",
    readTime: "3 min read",
    summary: "Supporting students with no prior science or humanities background while building HL evaluation depth in Law, Economics, and Ethics.",
    body: [
      "ESS requires no specific prior learning at either SL or HL, blending experimental-science methods (fieldwork, probes, statistical tests) with individuals-and-societies skills (surveys, stakeholder analysis, dialectical essay writing).",
      "Clear criterion scaffolds — such as breaking Paper 2's 9-mark essay into concepts, named case studies, stakeholder tensions, and justified conclusion — let every student demonstrate sophisticated interdisciplinary judgement.",
    ],
    classroomTakeaways: [
      "Use sentence frames for evaluating strategies across economic, social, cultural, political, and environmental perspectives.",
      "Build Criterion B (Strategy & tensions between perspectives) early with short mini-case discussions before IA work begins.",
      "Coach HL students explicitly to weave HL.a (Law), HL.b (Economics), and HL.c (Ethics) into Paper 1 & 2 evaluations.",
    ],
  },
  {
    id: "ess-edtech-data",
    subject: "ess",
    category: "Technology & Field Data",
    title: "Putting Real Environmental Data in Students' Hands with GIS and Open Databases",
    readTime: "3 min read",
    summary: "Using data loggers, Gapminder, World Bank, Our World in Data, and surveys responsibly in the 2026 ESS course.",
    body: [
      "Tool 2 in the 2026 ESS guide points educators straight to authentic global datasets (Gapminder, Our World in Data, World Bank), ecological footprint calculators, GIS mapping, and digital survey tools.",
      "Combining local primary fieldwork (water probes, Secchi disc, transects, soil loss-on-ignition) with global secondary datasets turns sustainability from abstract theory into testable evidence — while sharpening students' eye for source bias and reliability.",
    ],
    classroomTakeaways: [
      "Teach explicit source-credibility checks (publisher, date, sampling method, potential bias) before students use secondary data.",
      "Require survey piloting and written informed consent (with anonymity for respondents over age 12) before class distribution.",
      "Keep low-tech hand-drawn systems diagrams alongside digital graphs to reinforce conceptual links.",
    ],
  },
  {
    id: "ess-climate-anxiety",
    subject: "ess",
    category: "Sensitive Topics & Student Agency",
    title: "Addressing Climate Anxiety and Competing Worldviews with Resilience and Action",
    readTime: "4 min read",
    summary: "Honouring the emotional weight of environmental issues while cultivating hope, tolerance, and informed agency.",
    body: [
      "As the 2026 ESS guide highlights, studying climate change, biodiversity loss, and environmental injustice is both intellectual and emotional. Students often encounter misinformation online or feel overwhelmed by the scale of global challenges.",
      "The strongest safeguard against cynicism is pairing rigorous evidence with evaluated solutions and local agency: study successes like the Montreal Protocol and Hinewai Reserve alongside ongoing tipping-point risks, and give students respectful spaces to debate diverse cultural and economic perspectives.",
    ],
    classroomTakeaways: [
      "Balance every problem case study with concrete management strategies across Prevent → Control → Restore tiers.",
      "Maintain respectful seminar norms that examine misinformation and competing EVSs without dismissing classmates.",
      "Offer optional local engagement links (citizen science, waste audits, advocacy) — keeping CAS distinct from assessed IA/EE work.",
    ],
  },
];
