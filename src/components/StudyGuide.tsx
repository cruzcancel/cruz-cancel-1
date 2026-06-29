import { useState, useEffect, useCallback, useRef } from 'react';
import { BookOpen, CheckCircle, Circle, Save, ChevronRight, HelpCircle, ArrowRight, Lightbulb, List, PlusCircle, Check, Volume2, Play, Pause, Square, Download, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StudySection, UserProgress, UserNote } from '../types';
import { studySections } from '../data';

interface QuickCheckQuestion {
  sectionId: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const quickCheckQuestions: QuickCheckQuestion[] = [
  // Section 1
  {
    sectionId: 1,
    question: "What is the primary bottleneck of traditional numerical subsurface simulations?",
    options: [
      "They require physical paper to print massive technical reports.",
      "They are extremely slow (taking hours to days) and highly expensive (~$3,000 per run).",
      "They can only model completely flat water reservoirs.",
      "They are written in legacy formats that modern operating systems cannot open."
    ],
    correctIndex: 1,
    explanation: "Traditional numerical simulations take hours to days and cost around $3,000 per single run, creating a rigid planning bottleneck in capital allocation."
  },
  {
    sectionId: 1,
    question: "In the context of modern energy fields, what does the term 'Data Deluge' refer to?",
    options: [
      "An overflow of physical water leaking into server rooms.",
      "The massive, unprecedented influx of geological, spatial, and production data.",
      "A marketing term for legacy cloud database storage.",
      "The process of deleting old physical logs to free local drive space."
    ],
    correctIndex: 1,
    explanation: "'Data Deluge' refers to the massive, unprecedented influx of geological, spatial, and production data from modern oil fields."
  },
  {
    sectionId: 1,
    question: "What is the main goal of coordinating a 'System of Systems' in advanced AI orchestration?",
    options: [
      "Deploying as many individual disconnected chatbots as possible.",
      "Integrating multiple AI architectures working together in concert to orchestrate high-level decision-making.",
      "Replacing all human executives with a single physical server rack.",
      "Connecting local printing machines directly to the subsurface database."
    ],
    correctIndex: 1,
    explanation: "A 'System of Systems' coordinates integrated AI architectures working in concert rather than operating as isolated, disconnected models."
  },

  // Section 2
  {
    sectionId: 2,
    question: "Surrogate Reservoir Modeling (SRM) can execute 1,000 full-scale simulations in approximately how much time?",
    options: [
      "6 hours",
      "10 hours",
      "6 seconds",
      "30 minutes"
    ],
    correctIndex: 2,
    explanation: "SRM executes 1,000 simulations in just ~6 seconds, enabling rapid, exhaustive Uncertainty Quantification (UQ) for decision-makers."
  },
  {
    sectionId: 2,
    question: "Which probability levels become instantly accessible when utilizing SRM for Uncertainty Quantification?",
    options: [
      "P10 (pessimistic), P50 (nominal), and P90 (optimistic) levels",
      "Only the P100 perfect certainty mathematical model",
      "A0, B0, and C0 geological fluid layers",
      "Alpha, Beta, and Gamma radiation core scores"
    ],
    correctIndex: 0,
    explanation: "Radical speed reduction of SRM enables instant access to P10 (pessimistic), P50 (nominal), and P90 (optimistic) confidence levels for decision-makers."
  },
  {
    sectionId: 2,
    question: "What optimization technique inspired by natural selection is used to locate subsurface reservoir heterogeneity?",
    options: [
      "Linear progression models",
      "Neural weight decay",
      "Genetic Algorithms",
      "Simulated reservoir annealing"
    ],
    correctIndex: 2,
    explanation: "Genetic Algorithms are metaheuristic optimization techniques inspired by natural selection used to locate subsurface reservoir heterogeneity."
  },

  // Section 3
  {
    sectionId: 3,
    question: "What counter-intuitive discovery did AI make regarding the reservoir's worst-performing wells?",
    options: [
      "They should be immediately plugged with concrete and abandoned.",
      "They were the absolute best candidates for production rate relaxation, causing oil flow to scale exponentially and lower the water cut percentage.",
      "They should be converted into geothermal energy wells.",
      "They were dry holes containing absolutely no recoverable oil."
    ],
    correctIndex: 1,
    explanation: "AI found that relaxing fluid production on these high-water-cut wells actually scaled oil flow exponentially, decreasing relative water cut percentage and generating $2 Billion in revenue."
  },
  {
    sectionId: 3,
    question: "What was the total revenue generated from optimizing 20 wells over 5 years based on AI rate relaxation?",
    options: [
      "$50 million",
      "$200 million",
      "$2 billion",
      "$10 billion"
    ],
    correctIndex: 2,
    explanation: "The AI-driven optimization produced $1.3 billion from 12 wells and a total of $2 billion from 20 wells over 5 years."
  },
  {
    sectionId: 3,
    question: "Why did traditional human engineering logic resist rate relaxation on high water-cut wells?",
    options: [
      "They assumed it would accelerate water production and kill the wells.",
      "They did not have physical environmental permits to pump fluids.",
      "The wells were thought to be completely empty of any fluid content.",
      "They feared triggering seismic activity in the reservoir."
    ],
    correctIndex: 0,
    explanation: "Conventional reservoir logic argued that increasing rates on high-water-cut wells would only accelerate water production; however, AI predicted oil flow would scale exponentially."
  },

  // Section 4
  {
    sectionId: 4,
    question: "What core transition characterizes the shift to the 'Fourth Paradigm' of data-intensive discovery?",
    options: [
      "Forcing empirical field data to fit rigid, idealized physical formulas.",
      "Moving from pure theoretical assumptions to 'Data-to-Computation' where field data constructs the model.",
      "Focusing exclusively on hand-drawn maps and experimental lab tests.",
      "Using analog computers to verify digital simulations."
    ],
    correctIndex: 1,
    explanation: "The Fourth Paradigm shifts from 'Physics-to-Data' to 'Data-to-Computation', where massive measured field data forms the absolute ground truth for machine learning algorithms."
  },
  {
    sectionId: 4,
    question: "Who was the Turing Award winner who pioneered the concept of the 'Fourth Paradigm' of data-intensive discovery?",
    options: [
      "Alan Turing",
      "Jim Gray",
      "Grace Hopper",
      "Steve Jobs"
    ],
    correctIndex: 1,
    explanation: "Jim Gray, a Turing Award winner, pioneered the concept of the 'Fourth Paradigm' of data-intensive scientific discovery."
  },
  {
    sectionId: 4,
    question: "In the context of System Theory applied to reservoirs, how is the reservoir treated?",
    options: [
      "As a completely unpredictable black hole with no patterns.",
      "As an observable Input-System-Output relationship.",
      "As a series of static, non-interacting mineral stones.",
      "As a simple database table with three rows."
    ],
    correctIndex: 1,
    explanation: "System Theory treats the entire active reservoir objectively as an observable Input-System-Output relationship."
  },

  // Section 5
  {
    sectionId: 5,
    question: "How does Retrieval-Augmented Generation (RAG) serve as an 'open-book test' to solve AI hallucinations?",
    options: [
      "By letting the AI guess the answers and correcting them afterwards.",
      "By allowing the AI to search the entire open web without restrictions.",
      "By anchoring all model responses in proprietary, validated company documents and guidelines.",
      "By deleting any output that contains the word 'hallucination'."
    ],
    correctIndex: 2,
    explanation: "RAG acts as an open-book test by searching and pulling citations directly from specific verified documents to ground the model and eliminate hallucinated claims."
  },
  {
    sectionId: 5,
    question: "Why are unconstrained AI hallucinations particularly dangerous in industrial and safety-critical domains?",
    options: [
      "They increase the computer's electricity bill.",
      "They can invent false safety limits, operating policies, or contract terms that lead to catastrophic failures.",
      "They slow down the internet speed of the refinery.",
      "They cause the monitor to turn off unexpectedly."
    ],
    correctIndex: 1,
    explanation: "Unchecked AI hallucinations can fabricate unsafe operational boundaries or incorrect contract limits, posing severe compliance and safety risks."
  },
  {
    sectionId: 5,
    question: "Which philosophical guideline summarizes the importance of restricting AI parameters in safety-critical delivery?",
    options: [
      "\"Speed is more important than Safety.\"",
      "\"Control is more important than Code.\"",
      "\"Hardware overrides Software.\"",
      "\"Quantity is better than Quality.\""
    ],
    correctIndex: 1,
    explanation: "\"Control is more important than Code in high-end AI delivery\" highlights why guiding and restricting AI models is critical for industrial applications."
  },

  // Section 6
  {
    sectionId: 6,
    question: "In a Generative Adversarial Network (GAN), what are the roles of the two competing neural networks?",
    options: [
      "The Encoder compresses data while the Decoder translates it to a different language.",
      "The Generator invents synthetic reservoir properties while the Discriminator evaluates them against real patterns.",
      "The Optimizer cleans physical sensors while the Reporter logs system telemetry.",
      "The Predictor guesses oil prices while the Analyzer calculates tax breaks."
    ],
    correctIndex: 1,
    explanation: "The Generator network invents realistic synthetic geologic arrays, and the Discriminator validates them against real-world patterns to ensure physical realism."
  },
  {
    sectionId: 6,
    question: "Why are GANs highly valuable in geological reservoir engineering?",
    options: [
      "They can predict the precise stock price of major energy companies.",
      "They generate high-resolution synthetic geological parameters from sparse, expensive-to-acquire inputs.",
      "They automatically write reports to regulatory agencies.",
      "They replace physical drills with virtual video game drills."
    ],
    correctIndex: 1,
    explanation: "Geological data is extremely sparse and expensive to acquire; GANs bridge this gap by synthesizing realistic physical parameters."
  },
  {
    sectionId: 6,
    question: "What is the main job of the Discriminator network in a geological GAN?",
    options: [
      "To generate random images of oil rigs.",
      "To evaluate synthetic data arrays against real-world geological patterns for physical realism.",
      "To delete low-resolution data from the cloud storage.",
      "To translate English reports into mathematical equations."
    ],
    correctIndex: 1,
    explanation: "The Discriminator evaluates generated geologic arrays against real-world patterns to verify that they are physically and structurally realistic."
  },

  // Section 7
  {
    sectionId: 7,
    question: "What is the defining cognitive difference between being an AI 'User' and an AI 'Director'?",
    options: [
      "A User works with mouse and keyboard, whereas a Director uses only speech recognition tools.",
      "A User is an executive who signs checks, while a Director does the manual data entry.",
      "A User requests explicit outputs step-by-step, while a Director commands high-level results by orchestrating a coordinated 'System of Systems'.",
      "There is no difference; both terms refer to the same job description."
    ],
    correctIndex: 2,
    explanation: "A Director coordinates a System of Systems and commands high-level computational outcomes through strategic orchestration, rather than operating software step-by-step."
  },
  {
    sectionId: 7,
    question: "According to Section 7, who does the future belong to in the era of the Digital Brain?",
    options: [
      "Technologists who write code purely in low-level Assembly language.",
      "Domain experts who know how to design, direct, and audit these computational systems.",
      "General business managers who do not use any computational tools.",
      "Traditional database administrators who keep manual paper records."
    ],
    correctIndex: 1,
    explanation: "The future of subsurface engineering and enterprise operations belongs to domain experts who know how to design, direct, and audit computational AI systems."
  },
  {
    sectionId: 7,
    question: "What cognitive approach does an AI 'Director' use to complete complex work with the Digital Brain?",
    options: [
      "Manually drawing physical map lines by hand on tracing paper.",
      "Coordinating an integrated 'System of Systems' where humans supervise the AI's orchestration.",
      "Using simple, uncustomized static templates without modifications.",
      "Writing individual command lines one-by-one in a slow, manual sequence."
    ],
    correctIndex: 1,
    explanation: "A 'Director' operates by coordinating a 'System of Systems', supervising the Digital Brain to execute complex workflows in unison."
  }
];

interface StudyGuideProps {
  progress: UserProgress;
  onUpdateNotes: (sectionId: number, content: string) => void;
  onToggleSectionCompleted: (sectionId: number) => void;
  selectedSectionId: number;
  setSelectedSectionId: (id: number) => void;
}

export default function StudyGuide({
  progress,
  onUpdateNotes,
  onToggleSectionCompleted,
  selectedSectionId,
  setSelectedSectionId
}: StudyGuideProps) {
  // Find current section
  const currentSection = studySections.find(s => s.id === selectedSectionId) || studySections[0];

  // Text-to-Speech States
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceName, setSelectedVoiceName] = useState('');
  const [currentTrackSection, setCurrentTrackSection] = useState('');
  const [isSupported, setIsSupported] = useState(false);

  // Refs for tracking async variables in TTS callbacks to avoid stale closures
  const isSpeakingRef = useRef(false);
  const isPausedRef = useRef(false);
  const playbackRateRef = useRef(1);
  const selectedVoiceNameRef = useRef('');
  const chunksRef = useRef<{ category: string; text: string }[]>([]);
  const currentChunkIndexRef = useRef(0);

  // Keep refs in sync with state
  useEffect(() => {
    isSpeakingRef.current = isSpeaking;
  }, [isSpeaking]);

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
  }, [playbackRate]);

  useEffect(() => {
    selectedVoiceNameRef.current = selectedVoiceName;
  }, [selectedVoiceName]);

  // Voice Loading and Support detection
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setIsSupported(true);

      const updateVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        // Filter for English voices or use all
        const englishVoices = availableVoices.filter(v => v.lang.startsWith('en'));
        const listToSet = englishVoices.length > 0 ? englishVoices : availableVoices;
        setVoices(listToSet);
        
        // Pick a default voice
        if (listToSet.length > 0) {
          const defaultVoice = listToSet.find(v => v.default || v.name.includes('Google') || v.name.includes('Natural')) || listToSet[0];
          setSelectedVoiceName(defaultVoice.name);
        }
      };

      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;

      return () => {
        if (window.speechSynthesis) {
          window.speechSynthesis.cancel();
          window.speechSynthesis.onvoiceschanged = null;
        }
      };
    }
  }, []);

  const getSpeechChunks = (section: StudySection) => {
    const list: { category: string; text: string }[] = [];
    
    // 1. Title & Subtitle
    list.push({
      category: "Module Overview",
      text: `Module ${section.id}. ${section.title}. ${section.subtitle}.`
    });

    // 2. Key Concepts
    if (section.keyConcepts && section.keyConcepts.length > 0) {
      list.push({
        category: "Key Concepts",
        text: "Key concepts to master."
      });
      section.keyConcepts.forEach((concept, i) => {
        list.push({
          category: `Concept ${i + 1}`,
          text: `${concept}`
        });
      });
    }

    // 3. Vocabulary
    if (section.vocabulary && section.vocabulary.length > 0) {
      list.push({
        category: "Vocabulary Highlights",
        text: "Vocabulary terminology highlight."
      });
      section.vocabulary.forEach((vocab) => {
        list.push({
          category: `Term: ${vocab.term}`,
          text: `${vocab.term}. Definition: ${vocab.definition}.`
        });
      });
    }

    // 4. Data Metrics (Section 2)
    if (section.id === 2 && section.keyNumbers && section.keyNumbers.length > 0) {
      list.push({
        category: "Simulation Metrics",
        text: "Key data and simulation metrics."
      });
      section.keyNumbers.forEach((num) => {
        list.push({
          category: "Data Metric",
          text: `${num.value}, ${num.label}.`
        });
      });
    }

    // 5. Counter-Intuitive Core Insight (Section 3)
    if (section.id === 3 && section.counterIntuitive) {
      list.push({
        category: "Core Insight",
        text: `The counter intuitive core insight. ${section.counterIntuitive}`
      });
    }

    // 6. Key Quotes (Section 5 or 6)
    if ((section.id === 5 || section.id === 6) && section.keyQuote) {
      list.push({
        category: "Core Quote",
        text: `Key quote. ${section.keyQuote}`
      });
    }

    // 7. Questions to Ponder
    if (section.questionsToPonder && section.questionsToPonder.length > 0) {
      list.push({
        category: "Questions to Ponder",
        text: "Interactive self review. Questions to ponder."
      });
      section.questionsToPonder.forEach((q, i) => {
        list.push({
          category: `Ponder Q ${i + 1}`,
          text: `Question ${i + 1}. ${q}`
        });
      });
    }

    return list;
  };

  const playNextChunk = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const index = currentChunkIndexRef.current;
    if (index >= chunksRef.current.length) {
      // Completed reading all chunks!
      setIsSpeaking(false);
      setIsPaused(false);
      setCurrentTrackSection('');
      return;
    }

    const chunk = chunksRef.current[index];
    setCurrentTrackSection(chunk.category);

    // Cancel anything currently playing to prevent overlaps
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(chunk.text);
    utterance.rate = playbackRateRef.current;

    if (selectedVoiceNameRef.current) {
      const v = window.speechSynthesis.getVoices().find(voice => voice.name === selectedVoiceNameRef.current);
      if (v) utterance.voice = v;
    }

    utterance.onend = () => {
      // Move to next chunk if we are still active and not paused
      if (isSpeakingRef.current && !isPausedRef.current) {
        currentChunkIndexRef.current += 1;
        playNextChunk();
      }
    };

    utterance.onerror = (e) => {
      // In some browsers, cancel() triggers onerror. We only advance if it's an actual interruption
      if (e.error !== 'interrupted') {
        console.warn("Speech Synthesis error occurred:", e.error);
        if (isSpeakingRef.current && !isPausedRef.current) {
          currentChunkIndexRef.current += 1;
          playNextChunk();
        }
      }
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  const handleStartSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    if (isSpeaking && isPaused) {
      // Resume
      window.speechSynthesis.resume();
      setIsPaused(false);
      isPausedRef.current = false;
      // In some browsers, resume does not trigger onend if it was a custom pause. To be safe, trigger playNextChunk if synthesis is not speaking
      if (!window.speechSynthesis.speaking) {
        playNextChunk();
      }
      return;
    }

    // Cancel any active speech
    window.speechSynthesis.cancel();

    // Compile chunks
    const list = getSpeechChunks(currentSection);
    chunksRef.current = list;
    currentChunkIndexRef.current = 0;

    setIsSpeaking(true);
    setIsPaused(false);
    isSpeakingRef.current = true;
    isPausedRef.current = false;

    // Start playback
    playNextChunk();
  };

  const handlePauseSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
    isPausedRef.current = true;
  };

  const handleStopSpeak = () => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
    setIsPaused(false);
    isSpeakingRef.current = false;
    isPausedRef.current = false;
    currentChunkIndexRef.current = 0;
    setCurrentTrackSection('');
  };

  const handleRateChange = (rate: number) => {
    setPlaybackRate(rate);
    playbackRateRef.current = rate;
    
    if (isSpeaking && !isPaused) {
      // Re-trigger current chunk with the new speed
      playNextChunk();
    }
  };

  const handleVoiceChange = (voiceName: string) => {
    setSelectedVoiceName(voiceName);
    selectedVoiceNameRef.current = voiceName;
    
    if (isSpeaking && !isPaused) {
      // Re-trigger current chunk with the new voice
      playNextChunk();
    }
  };

  // Notes state
  const [noteText, setNoteText] = useState('');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Quick Check states
  const [currentQuestion, setCurrentQuestion] = useState<QuickCheckQuestion | null>(null);
  const [showQuickCheckModal, setShowQuickCheckModal] = useState(false);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isAnswerCorrect, setIsAnswerCorrect] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [hasTriggeredThisVisit, setHasTriggeredThisVisit] = useState(false);
  const [isAutoTriggered, setIsAutoTriggered] = useState(false);

  // Load existing note if exists
  useEffect(() => {
    const existingNote = progress.notes.find(n => n.sectionId === currentSection.id);
    setNoteText(existingNote ? existingNote.content : '');
    setSaveStatus('idle');
  }, [currentSection.id, progress.notes]);

  // Handle note save
  const handleSaveNote = () => {
    setSaveStatus('saving');
    onUpdateNotes(currentSection.id, noteText);
    setTimeout(() => {
      setSaveStatus('saved');
    }, 600);
  };

  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleExportNoteText = () => {
    const filename = `study-notes-module-0${currentSection.id}.txt`;
    const cleanNoteText = noteText.trim() || "(No notes written for this module yet)";
    const content = `==================================================
STUDY NOTE GUIDE: MODULE 0${currentSection.id}
==================================================
Title: ${currentSection.title}
Subtitle: ${currentSection.subtitle}
Last Updated: ${new Date().toLocaleString()}

--------------------------------------------------
YOUR NOTES:
--------------------------------------------------
${cleanNoteText}

--------------------------------------------------
SELF-REVIEW QUESTIONS & RESPONSES:
--------------------------------------------------
${currentSection.questionsToPonder.map((q, idx) => {
  const qKey = `${currentSection.id}-${idx}`;
  const response = scratchpads[qKey] || "(No notes drafted)";
  const expertInsight = idealAnswers[qKey] || "";
  return `Q${idx + 1}: ${q}
Your Response: ${response}
Expert Guideline: ${expertInsight}
`;
}).join('\n')}
==================================================`;

    downloadFile(content, filename, 'text/plain');
  };

  const handleExportNoteJson = () => {
    const qAndAs = currentSection.questionsToPonder.map((q, idx) => {
      const qKey = `${currentSection.id}-${idx}`;
      return {
        questionNumber: idx + 1,
        questionText: q,
        yourResponse: scratchpads[qKey] || "",
        expertGuideline: idealAnswers[qKey] || ""
      };
    });

    const exportData = {
      sectionId: currentSection.id,
      moduleTitle: currentSection.title,
      moduleSubtitle: currentSection.subtitle,
      yourNotes: noteText,
      selfReviewQuestions: qAndAs,
      exportedAt: new Date().toISOString()
    };

    const filename = `study-notes-module-0${currentSection.id}.json`;
    downloadFile(JSON.stringify(exportData, null, 2), filename, 'application/json');
  };

  const handleExportAllNotesText = () => {
    let content = `==================================================
COMPLETE MASTER SYSTEM STUDY NOTES - ALL MODULES
==================================================
Generated on: ${new Date().toLocaleString()}
\n\n`;

    studySections.forEach((sec) => {
      const existingNote = progress.notes.find(n => n.sectionId === sec.id);
      const noteContent = existingNote ? existingNote.content : "(No notes saved for this module)";
      
      content += `==================================================
MODULE 0${sec.id}: ${sec.title}
Subtitle: ${sec.subtitle}
--------------------------------------------------
YOUR NOTES:
${noteContent}

--------------------------------------------------
SELF-REVIEW QUESTIONS & RESPONSES:
`;

      sec.questionsToPonder.forEach((q, idx) => {
        const qKey = `${sec.id}-${idx}`;
        const response = scratchpads[qKey] || "(No notes drafted)";
        const expertInsight = idealAnswers[qKey] || "";
        content += `Q${idx + 1}: ${q}
Your Response: ${response}
Expert Guideline: ${expertInsight}\n`;
      });

      content += `==================================================\n\n\n`;
    });

    downloadFile(content, 'all-study-notes.txt', 'text/plain');
  };

  const handleExportAllNotesJson = () => {
    const allData = studySections.map((sec) => {
      const existingNote = progress.notes.find(n => n.sectionId === sec.id);
      const qAndAs = sec.questionsToPonder.map((q, idx) => {
        const qKey = `${sec.id}-${idx}`;
        return {
          questionNumber: idx + 1,
          questionText: q,
          yourResponse: scratchpads[qKey] || "",
          expertGuideline: idealAnswers[qKey] || ""
        };
      });

      return {
        sectionId: sec.id,
        moduleTitle: sec.title,
        moduleSubtitle: sec.subtitle,
        yourNotes: existingNote ? existingNote.content : "",
        selfReviewQuestions: qAndAs
      };
    });

    const exportData = {
      appName: "Master System Study Guide Notebook",
      exportedAt: new Date().toISOString(),
      modules: allData
    };

    downloadFile(JSON.stringify(exportData, null, 2), 'all-study-notes.json', 'application/json');
  };

  // Questions to Ponder answers reveal state
  const [revealedQuestions, setRevealedQuestions] = useState<{ [key: string]: boolean }>({});
  const [scratchpads, setScratchpads] = useState<{ [key: string]: string }>({});

  const toggleQuestionReveal = (questionIndex: number) => {
    const key = `${currentSection.id}-${questionIndex}`;
    setRevealedQuestions(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleScratchpadChange = (questionIndex: number, text: string) => {
    const key = `${currentSection.id}-${questionIndex}`;
    setScratchpads(prev => ({
      ...prev,
      [key]: text
    }));
  };

  // Ideal answer guide for Questions to Ponder based on textbook text
  const idealAnswers: { [key: string]: string } = {
    // Sec 1
    '1-0': "Traditional simulations are slow, taking hours to days, and cost around $3,000 per run. This makes testing multiple parameters impossible in real-time, slowing capital allocation decisions and creating a rigid planning bottleneck.",
    '1-1': "The 'Mastery' era promises executive decision-makers absolute certainty and precision-driven optimization, transforming subsurface financial risk into highly predictable, multi-billion-dollar assets.",
    // Sec 2
    '2-0': "SRM constructs computationally lightweight surrogate models (neural networks) trained to map inputs to outputs. Because it bypasses compiling partial differential physical equations step-by-step, it preserves resolution while scaling speed by millions of times.",
    '2-1': "Exhaustive UQ provides probabilistic guarantees (P10, P50, P90 confidence) for subsurface scenarios. Executives no longer guess risk; they actively review the entire risk profile of the asset to protect capital.",
    // Sec 3
    '3-0': "Human intuition was anchored in classical linear reservoir physics: more flow equals faster water breakthrough. It failed to anticipate non-linear physical interactions where oil production scales exponentially and overwhelms the water.",
    '3-1': "AI discovered non-linear spatio-temporal relationships in fluid mechanics showing that water relative permeability does not always increase linearly under relaxed fluid drawdowns in mature oil fields.",
    // Sec 4
    '4-0': "Data-to-Computation treats physical field measurements as the absolute truth rather than forcing field data to fit idealized, simplified formulas. It captures the true complex, heterogeneous physical behaviors of the active asset directly.",
    '4-1': "In System Theory, active monitoring of the input-output feedback loop (e.g. injection rates vs oil production rates) allows modeling the entire system objectively, bypassing traditional physics assumptions.",
    // Sec 5
    '5-0': "AI hallucinations can invent fictitious safety parameters, leading to catastrophic plant shut-ins, or misstate contract terms leading to litigation. Controlling AI output with rigid bounds prevents these high-risk errors.",
    '5-1': "A legally defensible model must justify its conclusions using specific historical documents and policies. By quoting and citing direct documents, RAG establishes absolute auditable compliance.",
    // Sec 6
    '6-0': "GANs play a generative role: a Generator network invents realistic synthetic property layouts (e.g., high-resolution permeability grids), while a Discriminator validates them against real-world geological patterns, filling sparse gaps.",
    '6-1': "The risk is propagating realistic-looking but physically impossible parameters. To mitigate this, GAN outputs must always undergo strict thermodynamic, spatial, and fluid flow validations before deployment.",
    // Sec 7
    '7-0': "Becoming a Director requires: 1. Deep petroleum domain expertise, 2. Systems engineering & AI architecture comprehension (how RAG, GANs, and SRMs connect), and 3. Analytical auditing skills.",
    '7-1': "The engineer moves away from manually preparing grid blocks or drawing contours. Instead, they design the objective parameters, audit generated outcomes, and direct computational assets to realize massive business benefits."
  };

  const isSectionCompleted = progress.completedSections.includes(currentSection.id);

  // Initialize/Select a random question on section change
  useEffect(() => {
    const sectionQuestions = quickCheckQuestions.filter(q => q.sectionId === currentSection.id);
    if (sectionQuestions.length > 0) {
      const randomIndex = Math.floor(Math.random() * sectionQuestions.length);
      setCurrentQuestion(sectionQuestions[randomIndex]);
    } else {
      setCurrentQuestion(null);
    }
    setHasTriggeredThisVisit(false);

    // Cancel active speech on section change
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setIsPaused(false);
    isSpeakingRef.current = false;
    isPausedRef.current = false;
    currentChunkIndexRef.current = 0;
    setCurrentTrackSection('');
  }, [currentSection.id, playNextChunk]);

  // Method to manually or automatically trigger the pop-up
  const triggerQuickCheck = useCallback((isAuto: boolean = false) => {
    // If we don't have a question yet, try to select one
    let selectedQuestion = currentQuestion;
    if (!selectedQuestion) {
      const sectionQuestions = quickCheckQuestions.filter(q => q.sectionId === currentSection.id);
      if (sectionQuestions.length > 0) {
        const randomIndex = Math.floor(Math.random() * sectionQuestions.length);
        selectedQuestion = sectionQuestions[randomIndex];
        setCurrentQuestion(selectedQuestion);
      }
    }

    if (!selectedQuestion) return;

    setSelectedOptionIndex(null);
    setIsAnswerSubmitted(false);
    setIsAnswerCorrect(false);
    setShowFeedback(false);
    setIsAutoTriggered(isAuto);
    setShowQuickCheckModal(true);
  }, [currentSection.id, currentQuestion]);

  // Scroll to bottom detection via IntersectionObserver and traditional scroll event fallback
  useEffect(() => {
    if (hasTriggeredThisVisit || showQuickCheckModal || isSectionCompleted) return;

    // 1. Intersection Observer for viewport detection
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasTriggeredThisVisit(true);
          triggerQuickCheck(true);
        }
      },
      {
        root: null, // viewport
        rootMargin: '0px 0px 80px 0px', // trigger slightly before hitting the absolute bottom for butter-smooth feel
        threshold: 0.1,
      }
    );

    const target = document.getElementById('bottom-scroll-trigger');
    if (target) {
      observer.observe(target);
    }

    // 2. Window-level scroll event fallback to support iframe and sandbox edge cases
    const handleScrollFallback = () => {
      if (hasTriggeredThisVisit || showQuickCheckModal || isSectionCompleted) return;
      
      const scrollHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop;
      const clientHeight = window.innerHeight;
      
      // If we are within 100px of the absolute bottom of the document scroll
      if (scrollTop + clientHeight >= scrollHeight - 100) {
        setHasTriggeredThisVisit(true);
        triggerQuickCheck(true);
      }
    };

    window.addEventListener('scroll', handleScrollFallback, { passive: true });

    return () => {
      if (target) {
        observer.unobserve(target);
      }
      window.removeEventListener('scroll', handleScrollFallback);
    };
  }, [hasTriggeredThisVisit, showQuickCheckModal, isSectionCompleted, currentSection.id, triggerQuickCheck]);

  const handleToggleCompletion = () => {
    if (isSectionCompleted) {
      // If already completed, toggle it off directly
      onToggleSectionCompleted(currentSection.id);
    } else {
      triggerQuickCheck(false);
    }
  };

  const handleSubmitAnswer = () => {
    if (selectedOptionIndex === null || !currentQuestion) return;
    const correct = selectedOptionIndex === currentQuestion.correctIndex;
    setIsAnswerCorrect(correct);
    setIsAnswerSubmitted(true);
    setShowFeedback(true);
  };

  const handleRetry = () => {
    // Select another random question from this section for the retry to reinforce learning!
    const sectionQuestions = quickCheckQuestions.filter(q => q.sectionId === currentSection.id);
    if (sectionQuestions.length > 1) {
      const available = sectionQuestions.filter(q => q.question !== currentQuestion?.question);
      const randomIndex = Math.floor(Math.random() * available.length);
      setCurrentQuestion(available[randomIndex]);
    }
    setSelectedOptionIndex(null);
    setIsAnswerSubmitted(false);
    setIsAnswerCorrect(false);
    setShowFeedback(false);
  };

  const handleCompleteAndClose = () => {
    onToggleSectionCompleted(currentSection.id);
    setShowQuickCheckModal(false);
  };

  return (
    <div id="study-guide-view" className="grid gap-8 lg:grid-cols-4 animate-fade-in">
      {/* Sidebar navigation - Left */}
      <div id="sidebar-navigation" className="lg:col-span-1 space-y-3">
        <div className="flex items-center space-x-2 border-b border-slate-900 pb-3">
          <List className="h-4 w-4 text-emerald-400" />
          <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">Study Syllabus</h3>
        </div>

        {/* Scrollable list of modules */}
        <div className="space-y-1.5 max-h-[80vh] overflow-y-auto pr-1">
          {studySections.map((sec) => {
            const isCompleted = progress.completedSections.includes(sec.id);
            const isActive = sec.id === currentSection.id;

            return (
              <button
                id={`sidebar-sec-btn-${sec.id}`}
                key={sec.id}
                onClick={() => {
                  setSelectedSectionId(sec.id);
                  setRevealedQuestions({}); // Reset revealed on switch
                }}
                className={`group flex w-full items-start space-x-3 rounded-lg border p-3 text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-emerald-500/30 bg-emerald-950/20 text-white'
                    : 'border-slate-900 bg-slate-950 hover:border-slate-800 text-slate-400'
                }`}
              >
                <span className="mt-0.5 shrink-0">
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4 text-emerald-400 fill-emerald-950" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-600 group-hover:text-slate-400" />
                  )}
                </span>
                <div className="min-w-0">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-500/80">
                    Module 0{sec.id}
                  </span>
                  <h4 className={`text-xs font-semibold leading-snug group-hover:text-slate-200 transition-colors ${isActive ? 'text-emerald-300' : ''}`}>
                    {sec.title.replace(/Section \d+: /, '')}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Textbook Active Section View - Right */}
      <div id="active-syllabus-content" className="lg:col-span-3 space-y-6">
        {/* Module Header card */}
        <div className="rounded-xl border border-emerald-900/40 bg-radial from-slate-950 to-slate-950 p-6 md:p-8 shadow-md space-y-5">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-400">
                MODULE 0{currentSection.id} / 07
              </span>
              <h2 className="font-sans text-xl font-extrabold tracking-tight text-white md:text-2xl mt-1">
                {currentSection.title}
              </h2>
              <p className="text-sm text-slate-300 italic mt-1.5 font-medium">
                &ldquo;{currentSection.subtitle}&rdquo;
              </p>
            </div>

            {/* Toggle Read/Complete Button */}
            <button
              id={`btn-complete-sec-${currentSection.id}`}
              onClick={handleToggleCompletion}
              className={`inline-flex shrink-0 items-center space-x-2 rounded-lg px-4 py-2 text-xs font-bold border transition-all cursor-pointer ${
                isSectionCompleted
                  ? 'bg-emerald-950 border-emerald-500/40 text-emerald-400 hover:bg-slate-900 hover:border-slate-700'
                  : 'bg-emerald-500 border-transparent text-slate-950 hover:bg-emerald-400'
              }`}
            >
              {isSectionCompleted ? (
                <>
                  <Check className="h-4 w-4 stroke-[3px]" />
                  <span>Module Completed</span>
                </>
              ) : (
                <>
                  <Circle className="h-4 w-4" />
                  <span>Mark as Completed</span>
                </>
              )}
            </button>
          </div>

          {/* Elegant Text-to-Speech Audio Guide Player */}
          {isSupported && (
            <div className="border-t border-slate-900 pt-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg border transition-all ${
                  isSpeaking 
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.15)] animate-pulse' 
                    : 'bg-slate-900 border-slate-800 text-slate-400'
                }`}>
                  <Volume2 className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-200">Interactive Audio Course Guide</h4>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className={`inline-block h-1.5 w-1.5 rounded-full ${isSpeaking && !isPaused ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    <span className="text-[10px] text-slate-400 font-mono">
                      {isSpeaking 
                        ? `Now Reading: ${currentTrackSection}` 
                        : isPaused 
                          ? "Audio playback paused" 
                          : "Acoustic TTS voice synthesis ready"}
                    </span>
                    {isSpeaking && !isPaused && (
                      <div className="flex items-center gap-0.5 ml-1.5">
                        <span className="w-0.5 h-2 bg-emerald-400 rounded-full animate-pulse" />
                        <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: '150ms' }} />
                        <span className="w-0.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" style={{ animationDelay: '300ms' }} />
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {/* Player buttons */}
                <div className="flex items-center bg-slate-900 rounded-lg border border-slate-800 p-0.5">
                  {isSpeaking && !isPaused ? (
                    <button
                      onClick={handlePauseSpeak}
                      title="Pause Playback"
                      className="p-1.5 rounded text-amber-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <Pause className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <button
                      onClick={handleStartSpeak}
                      title={isPaused ? "Resume Playback" : "Start Reading"}
                      className="p-1.5 rounded text-emerald-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <Play className="h-3.5 w-3.5 fill-emerald-500/10" />
                    </button>
                  )}
                  
                  {isSpeaking && (
                    <button
                      onClick={handleStopSpeak}
                      title="Stop Playback"
                      className="p-1.5 rounded text-rose-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <Square className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Speed Controls (Button Group) */}
                <div className="flex items-center bg-slate-900 rounded-lg border border-slate-800 p-0.5">
                  {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
                    <button
                      key={rate}
                      onClick={() => handleRateChange(rate)}
                      className={`px-2 py-1 text-[9px] font-mono font-bold rounded transition-all cursor-pointer ${
                        playbackRate === rate
                          ? 'bg-emerald-950/80 text-emerald-400 border border-emerald-500/20'
                          : 'text-slate-400 hover:text-slate-200 border border-transparent'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>

                {/* Voice Selector Dropdown */}
                {voices.length > 0 && (
                  <div className="relative">
                    <select
                      value={selectedVoiceName}
                      onChange={(e) => handleVoiceChange(e.target.value)}
                      className="appearance-none bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-2 pr-6 text-[9px] font-sans font-medium text-slate-300 focus:outline-none focus:border-emerald-500/40 cursor-pointer max-w-[140px] truncate"
                    >
                      {voices.map((v) => (
                        <option key={v.name} value={v.name}>
                          {v.name.replace(/Microsoft|Google|Apple|Natural/gi, '').trim()} ({v.lang})
                        </option>
                      ))}
                    </select>
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500 text-[6px]">
                      ▼
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Core Study content */}
        <div className="grid gap-6 md:grid-cols-2">
          {/* Left Column: Key Concepts */}
          <div id="study-panel-concepts" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-900 pb-2">
              Key Concepts to Master
            </h3>
            <ul className="space-y-3">
              {currentSection.keyConcepts.map((concept, index) => (
                <li key={index} className="flex items-start space-x-3 text-xs leading-relaxed text-slate-300">
                  <span className="mt-1 flex h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  <span>{concept}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column: Vocabulary Highlights */}
          <div id="study-panel-vocab" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-900 pb-2">
              Vocabulary Terminology
            </h3>
            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
              {currentSection.vocabulary.map((vocab, index) => (
                <div key={index} className="rounded border border-slate-900/60 bg-slate-950 p-3 space-y-1 hover:border-slate-800 transition-all">
                  <h4 className="font-mono text-xs font-extrabold text-emerald-400">
                    {vocab.term}
                  </h4>
                  <p className="text-[11px] leading-relaxed text-slate-400">
                    {vocab.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Conditional Sections based on ID */}
        
        {/* Section 2 Key Numbers */}
        {currentSection.id === 2 && currentSection.keyNumbers && (
          <div id="study-panel-numbers" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-900 pb-2">
              Key Data & Simulation Metrics
            </h3>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
              {currentSection.keyNumbers.map((num, i) => (
                <div key={i} className="rounded-lg border border-slate-900 bg-slate-950/60 p-3 text-center">
                  <div className="font-mono text-lg font-black text-amber-400 md:text-xl">
                    {num.value}
                  </div>
                  <div className="font-sans text-[10px] text-slate-400 uppercase mt-1 leading-tight">
                    {num.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Section 3 Counter Intuitive Spotlight */}
        {currentSection.id === 3 && currentSection.counterIntuitive && (
          <div id="study-panel-counter-intuitive" className="rounded-xl border border-amber-900/30 bg-amber-950/10 p-5 space-y-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold font-sans text-xs uppercase tracking-wider">
              <Lightbulb className="h-4 w-4" />
              <span>THE COUNTER-INTUITIVE CORE INSIGHT</span>
            </div>
            <p className="text-xs leading-relaxed text-amber-200">
              {currentSection.counterIntuitive}
            </p>
          </div>
        )}

        {/* Section 5 & 6 Key Quotes */}
        {(currentSection.id === 5 || currentSection.id === 6) && currentSection.keyQuote && (
          <div id="study-panel-quote" className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="border-l-2 border-emerald-500 pl-4 py-1 italic text-slate-300 font-medium text-xs md:text-sm leading-relaxed">
              {currentSection.keyQuote}
            </div>
          </div>
        )}

        {/* Interactive Scratchpad Questions to Ponder */}
        <div id="study-panel-ponder" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-900 pb-2">
            <HelpCircle className="h-4 w-4 text-emerald-400" />
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">
              Interactive Self-Review: Questions to Ponder
            </h3>
          </div>

          <div className="space-y-5">
            {currentSection.questionsToPonder.map((q, index) => {
              const qKey = `${currentSection.id}-${index}`;
              const isRevealed = revealedQuestions[qKey];
              const textValue = scratchpads[qKey] || '';

              return (
                <div key={index} className="rounded-lg border border-slate-900 bg-slate-950/40 p-4 space-y-3">
                  <div className="flex items-start space-x-2">
                    <span className="font-mono text-xs text-slate-500 font-bold">{index + 1}.</span>
                    <p className="text-xs font-bold text-slate-200">{q}</p>
                  </div>

                  {/* Interactive Scratchpad input */}
                  <div className="space-y-2">
                    <textarea
                      id={`scratchpad-${qKey}`}
                      placeholder="Type your notes or response here to self-test..."
                      value={textValue}
                      onChange={(e) => handleScratchpadChange(index, e.target.value)}
                      rows={2}
                      className="w-full rounded border border-slate-900 bg-slate-950 p-2 text-xs text-slate-300 focus:border-emerald-500/50 focus:outline-none"
                    />
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-slate-500 font-mono">
                        {textValue.length > 0 ? `${textValue.length} characters written` : 'Draft active'}
                      </span>
                      <button
                        id={`btn-ponder-reveal-${qKey}`}
                        onClick={() => toggleQuestionReveal(index)}
                        className="text-xs font-mono font-bold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                      >
                        {isRevealed ? 'Hide Guidelines' : 'Compare with Expert Guidelines'}
                      </button>
                    </div>
                  </div>

                  {/* Reveal Answer comparison */}
                  {isSectionCompleted || isRevealed ? (
                    <div className="rounded border border-emerald-950 bg-emerald-950/10 p-3 mt-2 space-y-1.5">
                      <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-wider font-bold block">
                        EXPERT INSIGHT GUIDELINE:
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {idealAnswers[qKey] || "Observe the core texts to identify how this paradigm changes asset optimization."}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section Custom Scratchpad Notebook */}
        <div id="study-panel-notes" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-400">
              Digital Brain Notepad (My Course Notes)
            </h3>
            <span className="font-mono text-[9px] text-slate-500 uppercase">Saved to Local Storage</span>
          </div>

          <div className="space-y-3">
            <textarea
              id={`notes-textarea-${currentSection.id}`}
              placeholder="Synthesize what you read, summarize the technical shifts, or outline personal action items..."
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={4}
              className="w-full rounded-lg border border-slate-900 bg-slate-950 p-3 text-xs text-slate-300 focus:border-emerald-500/50 focus:outline-none"
            />

            <div className="flex justify-end items-center gap-3">
              {saveStatus === 'saved' && (
                <span className="text-[10px] font-mono text-emerald-400 flex items-center space-x-1">
                  <Check className="h-3 w-3" />
                  <span>Notes saved successfully!</span>
                </span>
              )}
              <button
                id={`btn-save-notes-${currentSection.id}`}
                onClick={handleSaveNote}
                disabled={saveStatus === 'saving'}
                className="inline-flex items-center space-x-1.5 rounded bg-emerald-950 border border-emerald-500/20 px-3 py-1.5 text-xs font-mono font-bold text-emerald-300 hover:bg-emerald-900/30 transition-colors cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saveStatus === 'saving' ? 'Saving...' : 'Save Notes'}</span>
              </button>
            </div>

            {/* Offline Export Tools */}
            <div className="pt-4 border-t border-slate-900/60 mt-4 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h4 className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                    <Download className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Offline Review Export Center</span>
                  </h4>
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Export your notes, self-review questions, and expert insights for local study and reference.
                  </p>
                </div>
                
                <span className="text-[9px] font-mono text-slate-500 bg-slate-900/40 border border-slate-800 px-1.5 py-0.5 rounded self-start sm:self-center">
                  Offline-Ready Packets
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {/* Current Section Export Box */}
                <div className="rounded-lg border border-slate-900 bg-slate-950/40 p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-slate-300">
                      Module 0{currentSection.id} Study Pack
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono">Current Section Only</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      id="btn-export-curr-txt"
                      onClick={handleExportNoteText}
                      className="flex-1 inline-flex items-center justify-center space-x-1 rounded bg-slate-900 border border-slate-800/80 px-2.5 py-1.5 text-[10px] font-mono font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Download text file for current module"
                    >
                      <FileText className="h-3 w-3 text-emerald-400" />
                      <span>Text (.txt)</span>
                    </button>
                    <button
                      id="btn-export-curr-json"
                      onClick={handleExportNoteJson}
                      className="flex-1 inline-flex items-center justify-center space-x-1 rounded bg-slate-900 border border-slate-800/80 px-2.5 py-1.5 text-[10px] font-mono font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Download JSON data for current module"
                    >
                      <Download className="h-3 w-3 text-emerald-400" />
                      <span>JSON (.json)</span>
                    </button>
                  </div>
                </div>

                {/* All Sections Export Box */}
                <div className="rounded-lg border border-slate-900 bg-slate-950/40 p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-slate-300">
                      Complete Syllabus Binder
                    </span>
                    <span className="text-[9px] text-emerald-400 font-mono">All 7 Modules</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button
                      id="btn-export-all-txt"
                      onClick={handleExportAllNotesText}
                      className="flex-1 inline-flex items-center justify-center space-x-1 rounded bg-slate-900 border border-slate-800/80 px-2.5 py-1.5 text-[10px] font-mono font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Download compiled text file of all modules"
                    >
                      <FileText className="h-3 w-3 text-amber-500" />
                      <span>All (.txt)</span>
                    </button>
                    <button
                      id="btn-export-all-json"
                      onClick={handleExportAllNotesJson}
                      className="flex-1 inline-flex items-center justify-center space-x-1 rounded bg-slate-900 border border-slate-800/80 px-2.5 py-1.5 text-[10px] font-mono font-bold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Download compiled JSON dataset of all modules"
                    >
                      <Download className="h-3 w-3 text-amber-500" />
                      <span>All (.json)</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Tracker Target Element */}
        <div id="bottom-scroll-trigger" className="h-2 w-full mt-4 animate-pulse opacity-25" />
      </div>

      {/* Quick Check Modal */}
      <AnimatePresence>
        {showQuickCheckModal && currentQuestion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                if (!isAnswerSubmitted) setShowQuickCheckModal(false);
              }}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', duration: 0.4 }}
              className="relative w-full max-w-lg rounded-xl border border-emerald-500/30 bg-slate-900 p-6 shadow-2xl z-10"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px] font-bold">
                    ✓
                  </span>
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-slate-200">
                    Quick Check: Retention Check
                  </h3>
                </div>
                {!isAnswerSubmitted && (
                  <button
                    onClick={() => setShowQuickCheckModal(false)}
                    className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors text-xs font-mono cursor-pointer"
                  >
                    Close
                  </button>
                )}
              </div>

              <div className="space-y-4">
                {isAutoTriggered && (
                  <div className="rounded-lg border border-emerald-500/20 bg-emerald-950/20 p-3 text-[11px] leading-relaxed text-emerald-300">
                    💡 <strong>Auto Check:</strong> We noticed you scrolled to the bottom of the section! Complete this quick check to automatically mark Module 0{currentSection.id} as Completed.
                  </div>
                )}
                <div>
                  <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-500/80 font-bold">
                    MODULE 0{currentSection.id} REINFORCEMENT
                  </span>
                  <h4 className="font-sans text-xs font-bold text-slate-100 mt-1 leading-relaxed">
                    {currentQuestion.question}
                  </h4>
                </div>

                {/* Options List */}
                <div className="space-y-2">
                  {currentQuestion.options.map((option, idx) => {
                    const isSelected = selectedOptionIndex === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;
                    
                    let optionStyle = "border-slate-800 bg-slate-950 text-slate-300 hover:border-slate-700 hover:bg-slate-950/70";
                    if (isSelected) {
                      optionStyle = "border-emerald-500 bg-emerald-950/20 text-emerald-300";
                    }
                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        optionStyle = "border-emerald-500 bg-emerald-500/10 text-emerald-300";
                      } else if (isSelected) {
                        optionStyle = "border-red-500/50 bg-red-950/20 text-red-300";
                      } else {
                        optionStyle = "border-slate-800 bg-slate-950 text-slate-500 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswerSubmitted}
                        onClick={() => setSelectedOptionIndex(idx)}
                        className={`w-full flex items-start space-x-3 rounded-lg border p-3 text-left text-xs transition-all ${
                          !isAnswerSubmitted ? 'cursor-pointer' : ''
                        } ${optionStyle}`}
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-current font-mono text-[9px] font-bold">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Feedback / Explanations */}
                {showFeedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`rounded-lg border p-3 space-y-1.5 ${
                      isAnswerCorrect 
                        ? 'border-emerald-500/30 bg-emerald-950/10 text-slate-300' 
                        : 'border-red-500/30 bg-red-950/10 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center space-x-1.5">
                      {isAnswerCorrect ? (
                        <>
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-400" />
                          <span className="font-mono text-[9px] font-bold text-emerald-400 uppercase tracking-wider">
                            Correct! Concept Retained
                          </span>
                        </>
                      ) : (
                        <>
                          <span className="font-mono text-red-400 font-bold text-xs">⚠️</span>
                          <span className="font-mono text-[9px] font-bold text-red-400 uppercase tracking-wider">
                            Incorrect. Concept Review Needed
                          </span>
                        </>
                      )}
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300">
                      {isAnswerCorrect 
                        ? currentQuestion.explanation 
                        : "That's not the correct answer discussed in this textbook module. Review the vocabulary terms and key concepts, then try again!"}
                    </p>
                  </motion.div>
                )}

                {/* Footer Buttons */}
                <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
                  {!isAnswerSubmitted ? (
                    <>
                      <button
                        onClick={() => setShowQuickCheckModal(false)}
                        className="rounded px-4 py-2 text-xs font-mono font-bold text-slate-400 hover:text-white transition-colors cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        disabled={selectedOptionIndex === null}
                        onClick={handleSubmitAnswer}
                        className={`rounded px-4 py-2 text-xs font-mono font-bold transition-all ${
                          selectedOptionIndex === null
                            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                            : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 cursor-pointer'
                        }`}
                      >
                        Submit Answer
                      </button>
                    </>
                  ) : (
                    <>
                      {!isAnswerCorrect ? (
                        <button
                          onClick={handleRetry}
                          className="rounded bg-slate-800 hover:bg-slate-700 px-4 py-2 text-xs font-mono font-bold text-slate-200 transition-colors cursor-pointer"
                        >
                          Try Again
                        </button>
                      ) : (
                        <button
                          onClick={handleCompleteAndClose}
                          className="rounded bg-emerald-500 hover:bg-emerald-400 px-4 py-2 text-xs font-mono font-bold text-slate-950 transition-all flex items-center space-x-1.5 cursor-pointer"
                        >
                          <span>Complete Module</span>
                          <ArrowRight className="h-3.5 w-3.5 stroke-[3px]" />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
