import { StudySection, QuizQuestion, CaseStudy, MatchingItem } from './types';

export const studySections: StudySection[] = [
  {
    id: 1,
    title: "Section 1: The High-Stakes Game of Subsurface Guessing",
    subtitle: "Moving from educated guesswork to precision subsurface mastery",
    keyConcepts: [
      "Traditional reservoir management relied on 'educated guessing' with sparse data.",
      "Numerical simulations are extremely slow (taking hours to days) and highly expensive.",
      "The industry is shifting from relying on 'lucky hits' to 'precision-driven mastery'.",
      "The ultimate executive goal: transform subsurface risk into multi-billion dollar assets."
    ],
    vocabulary: [
      {
        term: "Data Deluge",
        definition: "The massive, unprecedented influx of geological, spatial, and production data from modern oil fields."
      },
      {
        term: "System of Systems",
        definition: "Integrated AI architectures working together in concert to orchestrate decision-making rather than operating as isolated models."
      },
      {
        term: "Surrogate Reservoir Modeling (SRM)",
        definition: "Advanced, highly accelerated AI models that mimic full-scale numerical reservoir simulations in seconds instead of hours."
      }
    ],
    questionsToPonder: [
      "Why is traditional reservoir simulation considered a 'bottleneck' in modern asset management?",
      "What does the shift into the 'Mastery' era promise for energy and asset executives?"
    ]
  },
  {
    id: 2,
    title: "Section 2: The Six-Second Simulation",
    subtitle: "How accelerated modeling democratizes exhaustive uncertainty quantification",
    keyConcepts: [
      "Traditional simulation typically takes 10 hours and costs around $3,000 per single run.",
      "Surrogate Reservoir Modeling (SRM) executes 1,000 full-scale simulations in just ~6 seconds.",
      "This massive reduction in cost and time enables exhaustive Uncertainty Quantification (UQ).",
      "P10 (pessimistic), P50 (nominal), and P90 (optimistic) confidence levels become instantly accessible."
    ],
    vocabulary: [
      {
        term: "Uncertainty Quantification (UQ)",
        definition: "The science of characterising and reducing uncertainties in computational and real-world applications."
      },
      {
        term: "Probability Distribution Functions (PDFs)",
        definition: "Statistical mathematical representations of uncertainties, showing the likelihood of various outcomes."
      },
      {
        term: "Genetic Algorithms",
        definition: "Metaheuristic optimization techniques inspired by natural selection used to locate subsurface reservoir heterogeneity."
      },
      {
        term: "Binary Indices",
        definition: "Digital boolean parameters used to identify discrete spatial uncertainties, such as shale barriers."
      }
    ],
    keyNumbers: [
      { value: "$3,000", label: "Cost of a single traditional simulation run" },
      { value: "10 Hours", label: "Time taken for a single traditional simulation run" },
      { value: "6 Seconds", label: "Time taken for SRM to execute 1,000 simulations" },
      { value: "SPE-170664-MS", label: "ADCO Look-back Study Reference" }
    ],
    questionsToPonder: [
      "How does SRM manage to preserve high-resolution physical accuracy while radically reducing computational costs?",
      "Why is exhaustive Uncertainty Quantification (UQ) so valuable for capital-allocation decisions?"
    ]
  },
  {
    id: 3,
    title: "Section 3: The Counter-Intuitive Goldmine",
    subtitle: "How AI found $2 Billion in the industry's 'worst' wells",
    keyConcepts: [
      "AI models identified the 'worst-performing' wells as the best candidates for production rate relaxation.",
      "Wells #1b, #2b, and #3a suffered from high water cuts of 13%, 9%, and 6% respectively.",
      "Conventional human reservoir logic argued that increasing rates would only accelerate water production.",
      "AI predicted that oil production would scale exponentially and completely overwhelm the water cut.",
      "Result: $1.3 billion from 12 wells, totaling $2 billion from 20 wells over 5 years."
    ],
    vocabulary: [
      {
        term: "Rate Relaxation",
        definition: "The practice of increasing fluid production rates from active wells to boost output."
      },
      {
        term: "Water Cut",
        definition: "The ratio/percentage of water produced compared to the total volume of liquids extracted from a well."
      },
      {
        term: "Spatio-temporal",
        definition: "Data structures or analyses that combine both spatial layout (where) and temporal evolution (when)."
      },
      {
        term: "Incremental Oil",
        definition: "The additional volume of oil successfully extracted over and above the standard predicted baseline."
      }
    ],
    counterIntuitive: "Wells with the highest pre-relaxation water cuts performed the absolute best. Counter-intuitively, the relative water cut percentage actually dropped for these wells under relaxation because the oil flow scaled far more aggressively.",
    questionsToPonder: [
      "Why did human engineering intuition fail to identify these opportunities?",
      "What non-linear fluid relationships did the AI discover that traditional models missed?"
    ]
  },
  {
    id: 4,
    title: "Section 4: The Fourth Paradigm",
    subtitle: "Transitioning science from theoretical assumptions to data-intensive discovery",
    keyConcepts: [
      "Science has evolved through four key paradigms: 1. Experimental, 2. Theoretical, 3. Computational Simulation, and 4. Data-Intensive Scientific Discovery.",
      "The 'Fourth Paradigm' concept was pioneered by Turing Award winner Jim Gray.",
      "Transition from 'Physics-to-Data' (forcing data to fit old equations) to 'Data-to-Computation' (letting data build the model).",
      "System Theory treats the entire reservoir as an observable Input-System-Output relationship."
    ],
    vocabulary: [
      {
        term: "Physics-to-Data",
        definition: "The classical scientific approach where mathematical physical equations are written first, and field data is squeezed to fit."
      },
      {
        term: "Data-to-Computation",
        definition: "The modern paradigm where massive measured empirical field data forms the ground truth, and algorithms extract the governing physics."
      },
      {
        term: "System Theory",
        definition: "An interdisciplinary theory of structures studying how inputs interact with a system to create outputs, treating the internal mechanics objectively."
      }
    ],
    questionsToPonder: [
      "Why does 'Data-to-Computation' yield more accurate predictions in complex physical environments than pure theoretical models?",
      "What is the role of continuous observation in System Theory as applied to active oil reservoirs?"
    ]
  },
  {
    id: 5,
    title: "Section 5: The Hallucination Cure",
    subtitle: "RAG as the ultimate open-book test for industrial AI safety",
    keyConcepts: [
      "AI models left unchecked hallucinate: they invent fictitious safety limits, contract terms, or operating policies.",
      "Retrieval-Augmented Generation (RAG) acts as an 'open-book test' architecture to cure hallucinations.",
      "RAG strictly anchors all AI model responses in proprietary, validated company documents and guidelines."
    ],
    vocabulary: [
      {
        term: "Hallucination",
        definition: "A phenomenon where a large language model generates convincing-sounding but completely false facts."
      },
      {
        term: "Retrieval-Augmented Generation (RAG)",
        definition: "An AI architectural technique that searches external knowledge documents to ground the model prompt before generation."
      },
      {
        term: "Open-Book Test",
        definition: "An analogy for RAG where the AI isn't memorising facts, but rather reading specific provided documents to answer questions."
      }
    ],
    keyQuote: "\"Control is more important than Code in high-end AI delivery.\" - This philosophy outlines why restricting AI parameters is critical for safety-critical industrial applications.",
    questionsToPonder: [
      "Why can a simple hallucination be catastrophic (e.g. inventing safety protocol limits or triggering massive cloud charges)?",
      "How does anchoring an AI response in specific verified document citations protect a company legally?"
    ]
  },
  {
    id: 6,
    title: "Section 6: Designing Reality with GANs",
    subtitle: "Generating high-resolution synthetic geological parameters from sparse inputs",
    keyConcepts: [
      "Subsurface geological data is extremely sparse, difficult, and expensive to obtain.",
      "Generative Adversarial Networks (GANs) solve this by generating highly realistic synthetic subsurface properties.",
      "The Generator network creates synthetic data; the Discriminator evaluates it against real-world geological patterns.",
      "This process allows engineers to fill gaps in sparse datasets and map latent structures."
    ],
    vocabulary: [
      {
        term: "Generative Adversarial Networks (GANs)",
        definition: "An AI architecture consisting of two neural networks (Generator and Discriminator) competing to create realistic synthetic data."
      },
      {
        term: "Generator",
        definition: "The network within a GAN that actively invents synthetic reservoir and rock properties."
      },
      {
        term: "Discriminator",
        definition: "The network within a GAN that evaluates the generated properties, checking if they match actual patterns."
      },
      {
        term: "Latent Structures",
        definition: "Hidden, underlying geological structures or fluid-flow pathways that are not immediately obvious from raw sparse data."
      }
    ],
    keyQuote: "\"GAN-based models can capture complex, non-linear relationships and previously undetected patterns in permeability that traditional simulation methods often miss.\"",
    questionsToPonder: [
      "How do GANs turn sparse geological info into high-resolution maps with high Digital ROI?",
      "What are the risks and validation steps when engineering decisions are based on synthetic data?"
    ]
  },
  {
    id: 7,
    title: "Section 7: From User to Director",
    subtitle: "The cognitive role shift from task-execution to strategic AI orchestration",
    keyConcepts: [
      "Technologists are undergoing a massive shift from being mere software 'Users' to 'Directors'.",
      "A 'User' asks a tool to complete a step; a 'Director' commands high-level results through architectural mastery.",
      "By coordinating a 'System of Systems', humans supervise the Digital Brain to execute complex work.",
      "The future belongs to domain experts who know how to design, direct, and audit these computational systems."
    ],
    vocabulary: [
      {
        term: "User",
        definition: "A technician who operates digital software by requesting explicit outputs step-by-step."
      },
      {
        term: "Director",
        definition: "A strategic decision-maker who commands computational outputs through orchestration and design of AI architectures."
      }
    ],
    questionsToPonder: [
      "What specific interdisciplinary skills are required to move from being a 'User' to a 'Director'?",
      "How does the role of the reservoir engineer or geologist change in the era of the $2 Billion Digital Brain?"
    ]
  }
];

export const quizQuestions: QuizQuestion[] = [
  // Part 1: Multiple Choice
  {
    id: 1,
    type: "multiple-choice",
    text: "How long does a traditional numerical simulation for a complex field typically take?",
    options: ["6 seconds", "10 hours", "1 hour", "30 days"],
    correctAnswer: "10 hours",
    explanation: "According to Section 2, traditional simulation takes approximately 10 hours and costs around $3,000 per run."
  },
  {
    id: 2,
    type: "multiple-choice",
    text: "How many simulations can an SRM execute for a well in approximately six seconds?",
    options: ["10", "100", "1,000", "10,000"],
    correctAnswer: "1,000",
    explanation: "Surrogate Reservoir Modeling (SRM) can execute 1,000 simulations in approximately six seconds."
  },
  {
    id: 3,
    type: "multiple-choice",
    text: "Approximately how much does a single traditional simulation run cost?",
    options: ["$300", "$3,000", "$30,000", "$300,000"],
    correctAnswer: "$3,000",
    explanation: "Traditional simulation incurs high computational and labor overhead, costing roughly $3,000 per simulation run."
  },
  {
    id: 4,
    type: "multiple-choice",
    text: "According to the text, what is the 'Fourth Paradigm' of scientific discovery called?",
    options: [
      "Experimental Discovery",
      "Theoretical Physics",
      "Computational Simulation",
      "Data-Intensive Scientific Discovery"
    ],
    correctAnswer: "Data-Intensive Scientific Discovery",
    explanation: "Pioneered by Jim Gray, the Fourth Paradigm is 'Data-Intensive Scientific Discovery' which builds models directly from empirical data."
  },
  {
    id: 5,
    type: "multiple-choice",
    text: "Which architecture anchors AI responses strictly in proprietary company data?",
    options: [
      "SRM (Surrogate Reservoir Modeling)",
      "GAN (Generative Adversarial Network)",
      "RAG (Retrieval-Augmented Generation)",
      "SNN (Spiking Neural Network)"
    ],
    correctAnswer: "RAG (Retrieval-Augmented Generation)",
    explanation: "Retrieval-Augmented Generation (RAG) serves as an 'open-book test' that pulls from verified proprietary databases to eliminate hallucinations."
  },
  
  // Part 2: True or False
  {
    id: 6,
    type: "true-false",
    text: "Traditional reservoir management has been described as a game of 'educated guessing.'",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation: "Traditional reservoir management relied heavily on educated guesses derived from sparse, incomplete subsurface datasets."
  },
  {
    id: 7,
    type: "true-false",
    text: "In the counter-intuitive goldmine case study, the 'worst' wells had low pre-relaxation water cuts.",
    options: ["True", "False"],
    correctAnswer: "False",
    explanation: "The 'worst' wells actually had extremely high pre-relaxation water cuts (13%, 9%, and 6%), making rate relaxation a highly counter-intuitive decision."
  },
  {
    id: 8,
    type: "true-false",
    text: "The total ROI from 20 wells was $2 billion in less than five years.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation: "The case study states the asset unlocked $1.3 billion from 12 wells, and a total of $2 billion from 20 wells in 5 years."
  },
  {
    id: 9,
    type: "true-false",
    text: "The 'Physics-to-Data' approach treats measured field data as absolute ground truth.",
    options: ["True", "False"],
    correctAnswer: "False",
    explanation: "No, 'Data-to-Computation' treats measured field data as ground truth. 'Physics-to-Data' forces the data to conform to idealized physical equations."
  },
  {
    id: 10,
    type: "true-false",
    text: "Generative Adversarial Networks (GANs) are used to create synthetic reservoir properties.",
    options: ["True", "False"],
    correctAnswer: "True",
    explanation: "GANs use a competitive Generator-Discriminator setup to synthesize realistic reservoir features like permeability maps from sparse data inputs."
  },

  // Part 3: Fill in the Blanks
  {
    id: 11,
    type: "fill-in-the-blank",
    text: "A traditional simulation often takes [blank1] hours and costs approximately $[blank2].",
    correctAnswer: "10,3000",
    explanation: "Traditional runs consume 10 hours of heavy cluster computing and cost about $3,000 each."
  },
  {
    id: 12,
    type: "fill-in-the-blank",
    text: "The SRM enabled millions of scenarios to be tested, identifying the specific well settings that unlocked $[blank1] in extra revenue.",
    correctAnswer: "2 billion",
    explanation: "The surrogate models successfully located optimization settings that unlocked $2 billion in additional oil revenue."
  },
  {
    id: 13,
    type: "fill-in-the-blank",
    text: "In the counter-intuitive goldmine case study, wells #1b, #2b, and #3a had pre-relaxation water cuts of [blank1], [blank2], and [blank3] respectively.",
    correctAnswer: "13%,9%,6%",
    explanation: "The three wells had high water cuts of 13%, 9%, and 6% respectively, which traditionally meant they should not have their rates relaxed."
  },
  {
    id: 14,
    type: "fill-in-the-blank",
    text: "The concept of the 'Fourth Paradigm' was pioneered by computer scientist [blank1].",
    correctAnswer: "Jim Gray",
    explanation: "Turing Award winner Jim Gray coined and pioneered the Fourth Paradigm: Data-Intensive Scientific Discovery."
  },
  {
    id: 15,
    type: "fill-in-the-blank",
    text: "According to the text, [blank1] is more important than Code in high-end AI delivery.",
    correctAnswer: "Control",
    explanation: "The study guide emphasizes: 'Control is more important than Code in high-end AI delivery' to ensure predictability and absolute safety."
  },

  // Part 4: Short Answer
  {
    id: 16,
    type: "short-answer",
    text: "Explain the difference between 'Physics-to-Data' and 'Data-to-Computation' approaches.",
    correctAnswer: "Physics-to-Data starts with theoretical mathematical physics equations first, attempting to force actual field data to fit. Data-to-Computation treats empirical field measurements as the absolute ground truth, using computation to extract the governing non-linear relationships directly from the data.",
    explanation: "Squeezing data into theoretical templates vs allowing data observations to dictate the model structure."
  },
  {
    id: 17,
    type: "short-answer",
    text: "Why is Retrieval-Augmented Generation (RAG) important for AI in industrial environments?",
    correctAnswer: "In industrial settings, AI hallucinations can cause severe safety breaches, multi-thousand-dollar cloud overage charges, or legal liability. RAG solves this by anchoring AI responses strictly in verified proprietary documentation like contracts, engineering manuals, and safety policies, creating an open-book environment.",
    explanation: "RAG prevents dangerous hallucinations by grounding prompts in verifiable documents, providing citations for legal/safety auditability."
  },
  {
    id: 18,
    type: "short-answer",
    text: "What was the counter-intuitive finding in the case study of the Middle East oil field?",
    correctAnswer: "The wells with the highest pre-relaxation water cuts (up to 13%) performed the best after relaxation. AI correctly predicted that oil production would scale so aggressively that the overall relative water cut would drop, yielding $2 billion in incremental oil, contrary to standard human instinct.",
    explanation: "Rate relaxation in high water-cut wells dropped the relative water cut because oil flow scaled exponentially and overwhelmed the water flow."
  },
  {
    id: 19,
    type: "short-answer",
    text: "How do Generative Adversarial Networks (GANs) help address the problem of sparse subsurface data?",
    correctAnswer: "GANs use a Generator to invent synthetic reservoir/rock properties and a Discriminator to evaluate them against real geological patterns. This generates high-resolution, geologically plausible property maps that fill data gaps and reveal latent flow structures.",
    explanation: "GANs generate high-fidelity synthetic properties (such as permeability) to fill sparse datasets, capturing non-linear relationships traditional modeling misses."
  },
  {
    id: 20,
    type: "short-answer",
    text: "Describe the shift from being a 'User' to a 'Director' in AI-driven reservoir management.",
    correctAnswer: "A 'User' triggers individual digital tool actions and expects basic outputs. A 'Director' commands overall strategic business outcomes through high-level architectural control of integrated AI systems (a System of Systems), focusing on design, direction, and auditing.",
    explanation: "Moving from manual software step-execution to systemic, high-level orchestration of integrated digital brains."
  }
];

export const caseStudyData: CaseStudy = {
  scenario: "You are a reservoir engineer managing a mature oil field with 150 producing wells. Traditional simulations take 12 hours each, limiting you to testing only 5 scenarios per month. Your team has identified 10 'problem' wells with high water cuts (over 15%) that are candidates for shut-in.",
  subQuestions: [
    {
      id: "q21_a",
      question: "a) How could Surrogate Reservoir Modeling (SRM) change your approach to this problem?",
      sampleAnswer: "SRM would allow you to run thousands of scenarios in seconds instead of spending weeks on traditional simulations. You could test all 150 wells across multiple scenarios exhaustively.",
      points: [
        "Enables high-throughput testing: running 1,000+ simulation scenarios in seconds.",
        "Allows full-field screening of all 150 wells simultaneously instead of just 5 scenarios/month.",
        "Facilitates granular Uncertainty Quantification (P10, P50, P90) across the entire asset."
      ]
    },
    {
      id: "q21_b",
      question: "b) Based on the case study, should you automatically shut in the high water-cut wells? Why or why not?",
      sampleAnswer: "No. Based on the case study, high water-cut wells may actually be the best candidates for rate relaxation. The AI discovered non-linear relationships where oil production scales enough to overcome water production.",
      points: [
        "Do not shut in automatically: high water-cut wells can be the highest contributors under rate relaxation.",
        "Non-linear scaling: oil production might rise exponentially under relaxed rates, overwhelming water.",
        "Evaluate relative water cut: it may counter-intuitively drop, just as seen in Wells 1b, 2b, and 3a."
      ]
    },
    {
      id: "q21_c",
      question: "c) What role could GANs play in understanding the reservoir better?",
      sampleAnswer: "GANs could generate synthetic data to fill gaps in the reservoir model, creating higher-resolution maps that help identify where the water is coming from and which wells might respond best to intervention.",
      points: [
        "Generate synthetic, high-fidelity permeability and geological property maps to fill sparse data gaps.",
        "Help visualize undetected spatial fluid-flow channels and latent shale barriers (using binary indices).",
        "Refine local fluid dynamics predictions where actual logs are missing or extremely expensive."
      ]
    }
  ]
};

export const matchingItems: MatchingItem[] = [
  { id: 1, term: "SRM", definition: "AI model that mimics full-scale simulations" },
  { id: 2, term: "GAN", definition: "AI that creates synthetic data" },
  { id: 3, term: "RAG", definition: "Architecture that retrieves answers from proprietary data" },
  { id: 4, term: "UQ", definition: "Measuring the range of possible outcomes" },
  { id: 5, term: "STDP", definition: "Plasticity dependent on spike timing" }
];

export const allFlashcards = [
  { term: "Data Deluge", definition: "Massive influx of geological and production data from modern oil fields.", sectionId: 1 },
  { term: "System of Systems", definition: "Integrated AI architectures working together in concert to automate decision-making.", sectionId: 1 },
  { term: "Surrogate Reservoir Modeling (SRM)", definition: "AI models that mimic full-scale numerical simulations in seconds rather than hours.", sectionId: 1 },
  { term: "Uncertainty Quantification (UQ)", definition: "Measuring and characterizing the range of possible outcomes to assist risk-based decisions.", sectionId: 2 },
  { term: "Probability Distribution Functions (PDFs)", definition: "Statistical representations used to model and measure ranges of uncertainty (e.g. P10, P50, P90).", sectionId: 2 },
  { term: "Genetic Algorithms", definition: "Optimization techniques inspired by evolutionary biology used to locate subsurface geological heterogeneity.", sectionId: 2 },
  { term: "Binary Indices", definition: "Digital flags used to identify precise spatial uncertainties such as shale barriers.", sectionId: 2 },
  { term: "Rate Relaxation", definition: "The technique of increasing reservoir fluid extraction rates to stimulate productivity.", sectionId: 3 },
  { term: "Water Cut", definition: "The percentage or ratio of water produced relative to the total liquid volume extracted.", sectionId: 3 },
  { term: "Spatio-temporal", definition: "Data or models incorporating both spatial coordinates and timeline evolution.", sectionId: 3 },
  { term: "Incremental Oil", definition: "Additional oil volume recovered beyond the baseline projection through optimized interventions.", sectionId: 3 },
  { term: "Physics-to-Data", definition: "Traditional scientific paradigm of forcing empirical observations to conform to fixed physical equations.", sectionId: 4 },
  { term: "Data-to-Computation", definition: "Modern scientific paradigm where measured empirical data serves as ground truth, and machine learning infers the physics.", sectionId: 4 },
  { term: "System Theory", definition: "Observing and analyzing system behavior strictly through its Input-System-Output feedback loops.", sectionId: 4 },
  { term: "Hallucination", definition: "The phenomenon where high-capability AI generators manufacture false safety metrics, contracts, or facts.", sectionId: 5 },
  { term: "Retrieval-Augmented Generation (RAG)", definition: "An 'open-book test' AI framework that fetches real documents to ensure generated text is strictly grounded in truth.", sectionId: 5 },
  { term: "Open-Book Test", definition: "The operational model of RAG, where answers are directly retrieved and cited from verified files rather than recalled from training memory.", sectionId: 5 },
  { term: "Generative Adversarial Networks (GANs)", definition: "A dual-network setup where a Generator and Discriminator compete to fabricate high-resolution synthetic data.", sectionId: 6 },
  { term: "Generator", definition: "The neural network in a GAN trained to construct realistic synthetic subsurface properties.", sectionId: 6 },
  { term: "Discriminator", definition: "The neural network in a GAN trained to screen and evaluate generated data to enforce physical geological realism.", sectionId: 6 },
  { term: "Latent Structures", definition: "Hidden, underlying geological configurations or fluid pathways undetected by sparse standard logs.", sectionId: 6 },
  { term: "User", definition: "A technician who operates digital software by requesting explicit outputs step-by-step.", sectionId: 7 },
  { term: "Director", definition: "A strategic decision-maker who commands computational outputs through orchestration and design of AI architectures.", sectionId: 7 }
];
