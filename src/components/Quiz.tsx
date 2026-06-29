import { useState } from 'react';
import { Award, CheckCircle2, XCircle, Info, RefreshCw, ChevronRight, HelpCircle, FileText, Check, ShieldAlert } from 'lucide-react';
import { QuizQuestion, QuizAttempt, UserProgress, CaseStudy } from '../types';
import { quizQuestions, caseStudyData, matchingItems } from '../data';

interface QuizProps {
  progress: UserProgress;
  onSaveQuizAttempt: (attempt: QuizAttempt) => void;
}

export default function Quiz({ progress, onSaveQuizAttempt }: QuizProps) {
  // Quiz View State
  const [quizState, setQuizState] = useState<'lobby' | 'taking' | 'grading' | 'results'>('lobby');
  const [activeTab, setActiveTab] = useState<'mc' | 'tf' | 'blank' | 'short' | 'case' | 'match'>('mc');

  // Answers State
  const [mcAnswers, setMcAnswers] = useState<{ [qId: number]: string }>({});
  const [tfAnswers, setTfAnswers] = useState<{ [qId: number]: string }>({});
  
  // Fill in the blanks answers
  // Q11 has 2 blanks, Q12 has 1, Q13 has 3, Q14 has 1, Q15 has 1
  const [blankAnswers, setBlankAnswers] = useState<{ [key: string]: string }>({
    '11_1': '', '11_2': '',
    '12_1': '',
    '13_1': '', '13_2': '', '13_3': '',
    '14_1': '',
    '15_1': ''
  });

  // Short answers
  const [shortAnswers, setShortAnswers] = useState<{ [qId: number]: string }>({
    16: '', 17: '', 18: '', 19: '', 20: ''
  });

  // Case Study sub-questions
  const [caseAnswers, setCaseAnswers] = useState<{ [subId: string]: string }>({
    'q21_a': '', 'q21_b': '', 'q21_c': ''
  });

  // Matching selections
  // Maps terms (1, 2, 3, 4, 5) to chosen definition letter (A, B, C, D, E)
  const [matchingSelections, setMatchingSelections] = useState<{ [termId: number]: string }>({
    1: '', 2: '', 3: '', 4: '', 5: ''
  });

  // self grading checklist state
  const [shortGradingChecklists, setShortGradingChecklists] = useState<{ [qId: number]: { [critIdx: number]: boolean } }>({
    16: { 0: false, 1: false, 2: false },
    17: { 0: false, 1: false, 2: false },
    18: { 0: false, 1: false, 2: false },
    19: { 0: false, 1: false, 2: false },
    20: { 0: false, 1: false, 2: false }
  });

  const [caseGradingChecklists, setCaseGradingChecklists] = useState<{ [subId: string]: { [critIdx: number]: boolean } }>({
    'q21_a': { 0: false, 1: false, 2: false },
    'q21_b': { 0: false, 1: false, 2: false },
    'q21_c': { 0: false, 1: false, 2: false }
  });

  // Calculated Results
  const [scoreSummary, setScoreSummary] = useState<{
    mcScore: number;
    tfScore: number;
    blankScore: number;
    shortScore: number;
    caseScore: number;
    matchScore: number;
    totalScore: number;
    maxPossible: number;
  } | null>(null);

  const [lastSavedAttempt, setLastSavedAttempt] = useState<QuizAttempt | null>(null);

  // Restart Helper
  const startQuiz = () => {
    setMcAnswers({});
    setTfAnswers({});
    setBlankAnswers({
      '11_1': '', '11_2': '',
      '12_1': '',
      '13_1': '', '13_2': '', '13_3': '',
      '14_1': '',
      '15_1': ''
    });
    setShortAnswers({ 16: '', 17: '', 18: '', 19: '', 20: '' });
    setCaseAnswers({ 'q21_a': '', 'q21_b': '', 'q21_c': '' });
    setMatchingSelections({ 1: '', 2: '', 3: '', 4: '', 5: '' });
    
    // Reset checklists
    setShortGradingChecklists({
      16: { 0: false, 1: false, 2: false },
      17: { 0: false, 1: false, 2: false },
      18: { 0: false, 1: false, 2: false },
      19: { 0: false, 1: false, 2: false },
      20: { 0: false, 1: false, 2: false }
    });
    setCaseGradingChecklists({
      'q21_a': { 0: false, 1: false, 2: false },
      'q21_b': { 0: false, 1: false, 2: false },
      'q21_c': { 0: false, 1: false, 2: false }
    });

    setScoreSummary(null);
    setQuizState('taking');
    setActiveTab('mc');
  };

  // Grade Objective Parts and transition to Qualitative Grading Stage
  const submitToGrading = () => {
    setQuizState('grading');
    setActiveTab('short'); // Jump straight to self grading rubrics
  };

  // Finalize Grading and Log Attempt
  const finalizeGradingAndSave = () => {
    // 1. Calculate Part 1: Multiple Choice
    const mcQuestions = quizQuestions.filter(q => q.type === 'multiple-choice');
    let mcScore = 0;
    mcQuestions.forEach(q => {
      if (mcAnswers[q.id] === q.correctAnswer) mcScore += 1;
    });

    // 2. Calculate Part 2: True / False
    const tfQuestions = quizQuestions.filter(q => q.type === 'true-false');
    let tfScore = 0;
    tfQuestions.forEach(q => {
      if (tfAnswers[q.id] === q.correctAnswer) tfScore += 1;
    });

    // 3. Calculate Part 3: Fill in the Blanks (Fuzzy Matches)
    let blankScore = 0;
    // Q11 Blanks: "10" and "3000"
    const ans11_1 = blankAnswers['11_1'].trim().replace(/,/g, '');
    const ans11_2 = blankAnswers['11_2'].trim().replace(/,/g, '').replace(/\$/g, '');
    if (ans11_1 === '10' && (ans11_2 === '3000' || ans11_2 === '3,000')) blankScore += 1;

    // Q12 Blank: "2 billion" or "$2 billion" or "2000000000"
    const ans12_1 = blankAnswers['12_1'].trim().toLowerCase().replace(/\$/g, '');
    if (ans12_1.includes('2 billion') || ans12_1.includes('2,000,000,000') || ans12_1.includes('2000000000')) blankScore += 1;

    // Q13 Blanks: "13%", "9%", "6%"
    const ans13_1 = blankAnswers['13_1'].trim().replace(/\s/g, '');
    const ans13_2 = blankAnswers['13_2'].trim().replace(/\s/g, '');
    const ans13_3 = blankAnswers['13_3'].trim().replace(/\s/g, '');
    if (ans13_1 === '13%' && ans13_2 === '9%' && ans13_3 === '6%') blankScore += 1;

    // Q14 Blank: "Jim Gray"
    const ans14_1 = blankAnswers['14_1'].trim().toLowerCase();
    if (ans14_1.includes('jim gray')) blankScore += 1;

    // Q15 Blank: "Control"
    const ans15_1 = blankAnswers['15_1'].trim().toLowerCase();
    if (ans15_1 === 'control') blankScore += 1;

    // 4. Calculate Part 4: Short Answers (Graded by Checkbox Criteria)
    // 3 criteria per question. 5 questions. Total 15 points.
    let shortScore = 0;
    Object.values(shortGradingChecklists).forEach(criteriaObj => {
      Object.values(criteriaObj).forEach(val => {
        if (val) shortScore += 1;
      });
    });
    // Let's normalize it to 5 questions (1 point per question = percentage of criteria met)
    const normalizedShortScore = shortScore / 3;

    // 5. Calculate Part 5: Case Study (Graded by Checkbox Criteria)
    // 3 sub questions. 3 criteria each = 9 points total.
    let caseScore = 0;
    Object.values(caseGradingChecklists).forEach(criteriaObj => {
      Object.values(criteriaObj).forEach(val => {
        if (val) caseScore += 1;
      });
    });
    const normalizedCaseScore = caseScore / 3; // 3 points total

    // 6. Calculate Part 6: Key Terms Matching
    // Terms 1-5 map to: 1-C, 2-A, 3-B, 4-D, 5-E
    const matches: { [key: number]: string } = { 1: 'C', 2: 'A', 3: 'B', 4: 'D', 5: 'E' };
    let matchScore = 0;
    const matchingScores: { [termId: number]: boolean } = {};
    Object.entries(matchingSelections).forEach(([termId, selectedLetter]) => {
      const isCorrect = selectedLetter === matches[Number(termId)];
      matchingScores[Number(termId)] = isCorrect;
      if (isCorrect) matchScore += 1;
    });

    // Aggregate Scores
    // Total Questions = 5 MC + 5 TF + 5 Blank + 5 SA + 3 Case + 5 Match = 28 total raw points
    // Let's count them out:
    const mcWeight = 5;
    const tfWeight = 5;
    const blankWeight = 5;
    const shortWeight = 5; // 1 point per question, based on matching 3/3 points
    const caseWeight = 3;  // 1 point per sub question
    const matchWeight = 5; // 1 point per pair
    const maxPossible = mcWeight + tfWeight + blankWeight + shortWeight + caseWeight + matchWeight; // 28

    const totalRawGraded = mcScore + tfScore + blankScore + normalizedShortScore + normalizedCaseScore + matchScore;
    const finalRoundedScore = Math.round(totalRawGraded);

    const summary = {
      mcScore,
      tfScore,
      blankScore,
      shortScore: Math.round(normalizedShortScore * 10) / 10,
      caseScore: Math.round(normalizedCaseScore * 10) / 10,
      matchScore,
      totalScore: finalRoundedScore,
      maxPossible
    };

    setScoreSummary(summary);

    // Prepare attempt record
    // Flatten short answer responses and blanks for persistence
    const flattenedAnswers: { [key: number]: string } = {};
    Object.entries(mcAnswers).forEach(([k, v]) => { flattenedAnswers[Number(k)] = v as string; });
    Object.entries(tfAnswers).forEach(([k, v]) => { flattenedAnswers[Number(k)] = v as string; });
    // Blanks represented as a string
    flattenedAnswers[11] = `Blank 1: ${blankAnswers['11_1']}, Blank 2: ${blankAnswers['11_2']}`;
    flattenedAnswers[12] = blankAnswers['12_1'];
    flattenedAnswers[13] = `${blankAnswers['13_1']}, ${blankAnswers['13_2']}, ${blankAnswers['13_3']}`;
    flattenedAnswers[14] = blankAnswers['14_1'];
    flattenedAnswers[15] = blankAnswers['15_1'];
    // Short answers
    Object.entries(shortAnswers).forEach(([k, v]) => { flattenedAnswers[Number(k)] = v as string; });

    const newAttempt: QuizAttempt = {
      id: Math.random().toString(36).substring(2, 9),
      timestamp: new Date().toISOString(),
      score: finalRoundedScore,
      totalQuestions: maxPossible,
      answers: flattenedAnswers,
      caseStudyAnswers: caseAnswers,
      matchingScores
    };

    setLastSavedAttempt(newAttempt);
    onSaveQuizAttempt(newAttempt);
    setQuizState('results');
  };

  // Short answer evaluation criteria helper
  const shortCriteria = [
    {
      id: 16,
      question: "16. Difference between 'Physics-to-Data' and 'Data-to-Computation'",
      criteria: [
        "Clearly identified that Physics-to-Data starts with theoretical equations first.",
        "Noted that Data-to-Computation treats physical empirical field data as the absolute ground truth.",
        "Explained that algorithms extract non-linear physics directly from data rather than squeezing observations into old rules."
      ]
    },
    {
      id: 17,
      question: "17. Why is RAG important for AI in industrial environments?",
      criteria: [
        "Mentioned that traditional AI left unconstrained will hallucinate safety metrics or contracts.",
        "Explained RAG as an 'open-book test' that anchors prompts strictly in validated company files.",
        "Identified legal and safety compliance advantages (e.g. preventing cloud fees or plant breaches)."
      ]
    },
    {
      id: 18,
      question: "18. What was the counter-intuitive finding in the oil field case study?",
      criteria: [
        "Noted that the 'worst' wells with the highest water cuts (up to 13%) performed best after rate relaxation.",
        "Explained that oil production scaled so aggressively that relative water cut actually fell.",
        "Highlighted that conventional human engineering intuition was completely inverted."
      ]
    },
    {
      id: 19,
      question: "19. How do GANs address sparse subsurface data?",
      criteria: [
        "Described the adversarial framework: Generator invents data, Discriminator evaluates realism.",
        "Mentioned creating high-fidelity synthetic property distributions (such as permeability) to fill sparse grid gaps.",
        "Explained capturing complex spatial relationships that standard numerical simulators fail to detect."
      ]
    },
    {
      id: 20,
      question: "20. Describe the shift from being a 'User' to a 'Director' in AI reservoir management.",
      criteria: [
        "Differentiated simple step-by-step tool output requests from strategic high-level control.",
        "Mentioned orchestration of an integrated 'System of Systems' rather than isolated modules.",
        "Highlighted the engineer's new role as designer, strategic director, and computational system auditor."
      ]
    }
  ];

  const caseCriteria = [
    {
      id: 'q21_a',
      question: "a) How could SRM change your approach to this problem?",
      criteria: [
        "Highlighted executing 1,000s of scenarios in seconds rather than days.",
        "Mentioned testing all 150 wells simultaneously instead of being bottlenecked to 5 runs.",
        "Explained accessing precise Uncertainty Quantification metrics (P10, P50, P90)."
      ]
    },
    {
      id: 'q21_b',
      question: "b) Based on the case study, should you automatically shut in the high water-cut wells? Why?",
      criteria: [
        "Explicitly said 'No, do not automatically shut in the wells.'",
        "Explained rate relaxation can stimulate oil flow exponentially to overcome the water.",
        "Mentioned Wells 1b, 2b, 3a as precedents showing a relative drop in water cut under relaxation."
      ]
    },
    {
      id: 'q21_c',
      question: "c) What role could GANs play in understanding the reservoir better?",
      criteria: [
        "Mentioned synthesizing highly realistic, high-resolution permeability and rock layouts.",
        "Explained filling data gaps where physical wells are sparse or logs are highly expensive.",
        "Noted discovering hidden spatial structures (latent shale barriers or pathways)."
      ]
    }
  ];

  return (
    <div id="quiz-view" className="space-y-6 animate-fade-in">
      {/* 1. Lobby State */}
      {quizState === 'lobby' && (
        <div id="quiz-lobby" className="mx-auto max-w-2xl rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 space-y-6 text-center">
          <Award className="h-14 w-14 text-amber-500 mx-auto animate-pulse" />
          <div className="space-y-2">
            <h2 className="font-sans text-2xl font-black tracking-tight text-white">
              Subsurface Director Certification Assessment
            </h2>
            <p className="text-sm text-slate-300 max-w-md mx-auto">
              Evaluate your structural grasp of Surrogate Simulations, RAG control systems, non-linear water cuts, and GAN synthesizers.
            </p>
          </div>

          <div className="rounded-xl bg-slate-900/40 border border-slate-900 p-4 text-left space-y-3">
            <h4 className="font-mono text-xs font-bold text-emerald-400 uppercase tracking-wider">Assessment Parameters:</h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span><strong>Part 1 & 2</strong>: Auto-Graded Multiple Choice & True/False (10 pts)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span><strong>Part 3</strong>: Auto-Parsed Fill-in-the-Blanks (5 pts)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span><strong>Part 4 & 5</strong>: Criteria-Based Self-Graded Short Answers & Case Study (8 pts)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span><strong>Part 6</strong>: Interactive Key Terms Matching (5 pts)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span><strong>Passing Grade</strong>: 80% (23 / 28 points) to unlock <em>Director Credentials</em></span>
              </li>
            </ul>
          </div>

          {progress.quizAttempts.length > 0 && (
            <div className="text-xs font-mono text-slate-500">
              You have previously attempted this exam {progress.quizAttempts.length} time(s).
            </div>
          )}

          <button
            id="btn-start-quiz"
            onClick={startQuiz}
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 rounded-lg bg-emerald-500 px-6 py-3 text-sm font-bold text-slate-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-950/40 cursor-pointer"
          >
            <span>Initiate Certification Exam</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* 2. Taking State */}
      {quizState === 'taking' && (
        <div id="quiz-taking" className="grid gap-6 lg:grid-cols-4">
          {/* Left panel: Part navigation */}
          <div className="lg:col-span-1 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2 px-1">
              EXAM COMPARTMENTS
            </span>
            {[
              { id: 'mc', name: '1. Multiple Choice', done: Object.keys(mcAnswers).length === 5 },
              { id: 'tf', name: '2. True or False', done: Object.keys(tfAnswers).length === 5 },
              { id: 'blank', name: '3. Fill in Blanks', done: Object.values(blankAnswers).every(v => v !== '') },
              { id: 'short', name: '4. Short Answers', done: Object.values(shortAnswers).every(v => v !== '') },
              { id: 'case', name: '5. Case Analysis', done: Object.values(caseAnswers).every(v => v !== '') },
              { id: 'match', name: '6. Term Matching', done: Object.values(matchingSelections).every(v => v !== '') }
            ].map((p) => (
              <button
                id={`quiz-part-btn-${p.id}`}
                key={p.id}
                onClick={() => setActiveTab(p.id as any)}
                className={`flex w-full items-center justify-between rounded-lg border p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                  activeTab === p.id
                    ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300'
                    : 'border-slate-900 bg-slate-950 hover:border-slate-850 text-slate-400'
                }`}
              >
                <span>{p.name}</span>
                {p.done && <Check className="h-3.5 w-3.5 text-emerald-400" />}
              </button>
            ))}

            <button
              id="btn-submit-to-grading-lobby"
              onClick={submitToGrading}
              className="w-full mt-6 rounded-lg bg-emerald-500 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-all shadow-md cursor-pointer"
            >
              Finish Answers & Grade
            </button>
          </div>

          {/* Right panel: Compartment Workspace */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 space-y-6">
            {/* Part 1: Multiple Choice */}
            {activeTab === 'mc' && (
              <div id="quiz-workspace-mc" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 1: Multiple Choice</h3>
                  <p className="text-xs text-slate-400">Select the absolute best option for each question.</p>
                </div>

                <div className="space-y-6 divide-y divide-slate-900">
                  {quizQuestions.filter(q => q.type === 'multiple-choice').map((q, idx) => (
                    <div key={q.id} className={`space-y-3 ${idx > 0 ? 'pt-6' : ''}`}>
                      <h4 className="text-xs font-bold text-slate-200">
                        {idx + 1}. {q.text}
                      </h4>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options?.map((opt) => (
                          <button
                            id={`opt-btn-${q.id}-${opt.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()}`}
                            key={opt}
                            onClick={() => setMcAnswers(prev => ({ ...prev, [q.id]: opt }))}
                            className={`flex items-center space-x-3 rounded-lg border p-3 text-left text-xs font-medium transition-all cursor-pointer ${
                              mcAnswers[q.id] === opt
                                ? 'border-emerald-500/40 bg-emerald-950/10 text-white'
                                : 'border-slate-900 bg-slate-950/40 hover:border-slate-800 text-slate-400'
                            }`}
                          >
                            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${
                              mcAnswers[q.id] === opt ? 'border-emerald-400 bg-emerald-500 text-slate-950' : 'border-slate-700 text-slate-500'
                            }`}>
                              {opt.substring(0, 1)}
                            </span>
                            <span>{opt}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Part 2: True or False */}
            {activeTab === 'tf' && (
              <div id="quiz-workspace-tf" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 2: True or False</h3>
                  <p className="text-xs text-slate-400">Mark each assertion below as True or False based on the text.</p>
                </div>

                <div className="space-y-6 divide-y divide-slate-900">
                  {quizQuestions.filter(q => q.type === 'true-false').map((q, idx) => (
                    <div key={q.id} className={`space-y-3 ${idx > 0 ? 'pt-6' : ''}`}>
                      <h4 className="text-xs font-bold text-slate-200">
                        {idx + 6}. {q.text}
                      </h4>
                      <div className="flex space-x-4">
                        {['True', 'False'].map((val) => (
                          <button
                            id={`tf-btn-${q.id}-${val.toLowerCase()}`}
                            key={val}
                            onClick={() => setTfAnswers(prev => ({ ...prev, [q.id]: val }))}
                            className={`flex-1 rounded-lg border p-3 text-center text-xs font-bold transition-all cursor-pointer ${
                              tfAnswers[q.id] === val
                                ? val === 'True'
                                  ? 'border-emerald-500/40 bg-emerald-950/10 text-emerald-400'
                                  : 'border-red-500/40 bg-red-950/10 text-red-400'
                                : 'border-slate-900 bg-slate-950/40 hover:border-slate-800 text-slate-400'
                            }`}
                          >
                            {val}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Part 3: Fill in the Blanks */}
            {activeTab === 'blank' && (
              <div id="quiz-workspace-blank" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 3: Fill in the Blanks</h3>
                  <p className="text-xs text-slate-400">Provide precise numeric values, terminology, or proper names.</p>
                </div>

                <div className="space-y-6 divide-y divide-slate-900">
                  {/* Q11 */}
                  <div className="space-y-3 pt-4">
                    <h4 className="text-xs font-bold text-slate-200">
                      11. A traditional simulation often takes <strong className="text-emerald-400">[___]</strong> hours and costs approximately $<strong className="text-emerald-400">[___]</strong>.
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div className="space-y-1">
                        <label className="font-mono text-[10px] text-slate-500 uppercase">Hours blank:</label>
                        <input
                          id="blank-11-1"
                          type="text"
                          placeholder="e.g. 10"
                          value={blankAnswers['11_1']}
                          onChange={(e) => setBlankAnswers(prev => ({ ...prev, '11_1': e.target.value }))}
                          className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-mono text-[10px] text-slate-500 uppercase">Cost blank ($):</label>
                        <input
                          id="blank-11-2"
                          type="text"
                          placeholder="e.g. 3000"
                          value={blankAnswers['11_2']}
                          onChange={(e) => setBlankAnswers(prev => ({ ...prev, '11_2': e.target.value }))}
                          className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Q12 */}
                  <div className="space-y-3 pt-6">
                    <h4 className="text-xs font-bold text-slate-200">
                      12. The SRM enabled millions of scenarios to be tested, identifying the specific well settings that unlocked $<strong className="text-emerald-400">[___]</strong> in extra revenue.
                    </h4>
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] text-slate-500 uppercase">Extra Revenue blank ($):</label>
                      <input
                        id="blank-12-1"
                        type="text"
                        placeholder="e.g. 2 billion"
                        value={blankAnswers['12_1']}
                        onChange={(e) => setBlankAnswers(prev => ({ ...prev, '12_1': e.target.value }))}
                        className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Q13 */}
                  <div className="space-y-3 pt-6">
                    <h4 className="text-xs font-bold text-slate-200">
                      13. In the counter-intuitive goldmine case study, wells #1b, #2b, and #3a had pre-relaxation water cuts of <strong className="text-emerald-400">[___]</strong>, <strong className="text-emerald-400">[___]</strong>, and <strong className="text-emerald-400">[___]</strong> respectively.
                    </h4>
                    <div className="grid gap-3 sm:grid-cols-3">
                      <div className="space-y-1">
                        <label className="font-mono text-[10px] text-slate-500 uppercase">Well 1b water cut (%):</label>
                        <input
                          id="blank-13-1"
                          type="text"
                          placeholder="e.g. 13%"
                          value={blankAnswers['13_1']}
                          onChange={(e) => setBlankAnswers(prev => ({ ...prev, '13_1': e.target.value }))}
                          className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-mono text-[10px] text-slate-500 uppercase">Well 2b water cut (%):</label>
                        <input
                          id="blank-13-2"
                          type="text"
                          placeholder="e.g. 9%"
                          value={blankAnswers['13_2']}
                          onChange={(e) => setBlankAnswers(prev => ({ ...prev, '13_2': e.target.value }))}
                          className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-mono text-[10px] text-slate-500 uppercase">Well 3a water cut (%):</label>
                        <input
                          id="blank-13-3"
                          type="text"
                          placeholder="e.g. 6%"
                          value={blankAnswers['13_3']}
                          onChange={(e) => setBlankAnswers(prev => ({ ...prev, '13_3': e.target.value }))}
                          className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Q14 */}
                  <div className="space-y-3 pt-6">
                    <h4 className="text-xs font-bold text-slate-200">
                      14. The concept of the 'Fourth Paradigm' was pioneered by computer scientist <strong className="text-emerald-400">[___]</strong>.
                    </h4>
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] text-slate-500 uppercase">Pioneer scientist name:</label>
                      <input
                        id="blank-14-1"
                        type="text"
                        placeholder="e.g. Jim Gray"
                        value={blankAnswers['14_1']}
                        onChange={(e) => setBlankAnswers(prev => ({ ...prev, '14_1': e.target.value }))}
                        className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Q15 */}
                  <div className="space-y-3 pt-6">
                    <h4 className="text-xs font-bold text-slate-200">
                      15. According to the text, <strong className="text-emerald-400">[___]</strong> is more important than Code in high-end AI delivery.
                    </h4>
                    <div className="space-y-1">
                      <label className="font-mono text-[10px] text-slate-500 uppercase">Target term:</label>
                      <input
                        id="blank-15-1"
                        type="text"
                        placeholder="e.g. Control"
                        value={blankAnswers['15_1']}
                        onChange={(e) => setBlankAnswers(prev => ({ ...prev, '15_1': e.target.value }))}
                        className="w-full rounded border border-slate-900 bg-slate-950 px-3 py-2 text-xs text-slate-200 focus:border-emerald-500/50 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Part 4: Short Answer */}
            {activeTab === 'short' && (
              <div id="quiz-workspace-short" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 4: Short Answer</h3>
                  <p className="text-xs text-slate-400">Synthesize coherent answers. These will undergo criteria grading in the next step.</p>
                </div>

                <div className="space-y-6 divide-y divide-slate-900">
                  {quizQuestions.filter(q => q.type === 'short-answer').map((q, idx) => (
                    <div key={q.id} className={`space-y-3 ${idx > 0 ? 'pt-6' : ''}`}>
                      <h4 className="text-xs font-bold text-slate-200">
                        {q.text}
                      </h4>
                      <textarea
                        id={`sa-input-${q.id}`}
                        placeholder="Draft your detailed scientific summary here..."
                        value={shortAnswers[q.id]}
                        onChange={(e) => setShortAnswers(prev => ({ ...prev, [q.id]: e.target.value }))}
                        rows={3}
                        className="w-full rounded-lg border border-slate-900 bg-slate-950 p-3 text-xs text-slate-300 focus:border-emerald-500/50 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Part 5: Case Study Analysis */}
            {activeTab === 'case' && (
              <div id="quiz-workspace-case" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 5: Case Study Scenario Analysis</h3>
                  <p className="text-xs text-slate-400">Formulate engineering recommendations based on the textbook scenario.</p>
                </div>

                <div className="rounded-xl border border-emerald-950 bg-emerald-950/10 p-5 space-y-3">
                  <div className="flex items-center space-x-2 text-emerald-400 font-bold font-sans text-xs uppercase tracking-wider">
                    <FileText className="h-4 w-4" />
                    <span>CASE SCENARIO</span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300 italic">
                    &ldquo;{caseStudyData.scenario}&rdquo;
                  </p>
                </div>

                <div className="space-y-6 divide-y divide-slate-900">
                  {caseStudyData.subQuestions.map((sq, idx) => (
                    <div key={sq.id} className={`space-y-3 ${idx > 0 ? 'pt-6' : ''}`}>
                      <h4 className="text-xs font-bold text-slate-200">
                        {sq.question}
                      </h4>
                      <textarea
                        id={`case-input-${sq.id}`}
                        placeholder="Draft your engineering strategy recommendation..."
                        value={caseAnswers[sq.id]}
                        onChange={(e) => setCaseAnswers(prev => ({ ...prev, [sq.id]: e.target.value }))}
                        rows={3}
                        className="w-full rounded-lg border border-slate-900 bg-slate-950 p-3 text-xs text-slate-300 focus:border-emerald-500/50 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Part 6: Key Terms Matching */}
            {activeTab === 'match' && (
              <div id="quiz-workspace-match" className="space-y-6">
                <div>
                  <h3 className="font-sans text-base font-extrabold text-white">Part 6: Key Terms Matching</h3>
                  <p className="text-xs text-slate-400">Map each core subsurface term on the left to its definition letter.</p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  {/* Terms (Left) */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-slate-500 uppercase font-bold px-1">Subsurface Terms</h4>
                    {matchingItems.map((item) => (
                      <div key={item.id} className="rounded-lg border border-slate-900 bg-slate-950/60 p-3.5 flex items-center justify-between">
                        <div>
                          <span className="font-mono text-[9px] text-emerald-500 font-bold">0{item.id}. </span>
                          <span className="font-sans text-xs font-extrabold text-slate-200">{item.term}</span>
                        </div>
                        
                        {/* Selector Dropdown */}
                        <select
                          id={`match-select-${item.id}`}
                          value={matchingSelections[item.id]}
                          onChange={(e) => setMatchingSelections(prev => ({ ...prev, [item.id]: e.target.value }))}
                          className="rounded border border-slate-800 bg-slate-950 px-2 py-1 text-xs text-slate-300 outline-none cursor-pointer"
                        >
                          <option value="">Match Letter...</option>
                          <option value="A">A</option>
                          <option value="B">B</option>
                          <option value="C">C</option>
                          <option value="D">D</option>
                          <option value="E">E</option>
                        </select>
                      </div>
                    ))}
                  </div>

                  {/* Definitions (Right) */}
                  <div className="space-y-3">
                    <h4 className="font-mono text-[10px] text-slate-500 uppercase font-bold px-1">Definitions Matrix</h4>
                    {[
                      { letter: 'A', text: "AI that creates synthetic data (GAN)" },
                      { letter: 'B', text: "Architecture that retrieves answers from proprietary data (RAG)" },
                      { letter: 'C', text: "AI model that mimics full-scale simulations (SRM)" },
                      { letter: 'D', text: "Measuring the range of possible outcomes (UQ)" },
                      { letter: 'E', text: "Plasticity dependent on spike timing (STDP)" }
                    ].map((def) => (
                      <div key={def.letter} className="rounded-lg border border-slate-900 bg-slate-950/30 p-3 flex items-start space-x-3">
                        <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/40 border border-amber-900/30 px-1.5 py-0.5 rounded">
                          {def.letter}
                        </span>
                        <p className="text-[11px] text-slate-300 leading-normal">{def.text}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. Self-Grading Qualitative Lobby */}
      {quizState === 'grading' && (
        <div id="quiz-grading-compartment" className="grid gap-6 lg:grid-cols-4">
          {/* Navigation panel */}
          <div className="lg:col-span-1 space-y-2">
            <span className="font-mono text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-2 px-1">
              SELF-AUDIT MODULES
            </span>
            <button
              id="grading-tab-short"
              onClick={() => setActiveTab('short')}
              className={`flex w-full items-center justify-between rounded-lg border p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'short' ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300' : 'border-slate-900 bg-slate-950'
              }`}
            >
              <span>Audit Short Answers</span>
            </button>
            <button
              id="grading-tab-case"
              onClick={() => setActiveTab('case')}
              className={`flex w-full items-center justify-between rounded-lg border p-3 text-left text-xs font-semibold transition-all cursor-pointer ${
                activeTab === 'case' ? 'border-emerald-500/30 bg-emerald-950/20 text-emerald-300' : 'border-slate-900 bg-slate-950'
              }`}
            >
              <span>Audit Case Studies</span>
            </button>

            <button
              id="btn-finalize-saved-attempt"
              onClick={finalizeGradingAndSave}
              className="w-full mt-6 rounded-lg bg-emerald-500 py-3 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-all shadow-md cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Submit & Lock Grades</span>
            </button>
          </div>

          {/* Grading Workspace */}
          <div className="lg:col-span-3 rounded-2xl border border-slate-900 bg-slate-950 p-6 md:p-8 space-y-6">
            <div className="border-b border-slate-900 pb-3">
              <h3 className="font-sans text-base font-extrabold text-white">
                Step-by-Step Qualitative Self-Grading
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                True directors can objectively audit their performance. Check off the conceptual guidelines that your written responses successfully contained.
              </p>
            </div>

            {/* Sub-workspace: Short Answers Grading */}
            {activeTab === 'short' && (
              <div id="self-grading-short" className="space-y-6">
                {shortCriteria.map((q) => {
                  const draft = shortAnswers[q.id];
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-900 bg-slate-950/50 p-5 space-y-4">
                      <h4 className="text-xs font-extrabold text-emerald-400">{q.question}</h4>
                      
                      {/* Draft response panel */}
                      <div className="rounded border border-slate-900 bg-slate-950 p-3">
                        <span className="font-mono text-[9px] text-slate-500 uppercase block mb-1">Your response:</span>
                        <p className="text-xs text-slate-300 leading-relaxed italic">
                          {draft.trim() !== '' ? `"${draft}"` : "(No response drafted)"}
                        </p>
                      </div>

                      {/* Criteria Checklists */}
                      <div className="space-y-2 pt-2">
                        <span className="font-sans text-[10px] text-slate-400 font-bold uppercase block">CONCEPT CHECKLIST (AUDIT POINTS):</span>
                        {q.criteria.map((crit, idx) => (
                          <button
                            id={`sa-crit-checkbox-${q.id}-${idx}`}
                            key={idx}
                            onClick={() => {
                              setShortGradingChecklists(prev => ({
                                ...prev,
                                [q.id]: {
                                  ...prev[q.id],
                                  [idx]: !prev[q.id][idx]
                                }
                              }));
                            }}
                            className="flex w-full items-start space-x-3 rounded-md border border-slate-900/60 bg-slate-950/20 p-2.5 text-left text-xs transition-colors hover:bg-slate-900/40 cursor-pointer"
                          >
                            <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              shortGradingChecklists[q.id][idx] ? 'border-emerald-500 bg-emerald-500 text-slate-950' : 'border-slate-800'
                            }`}>
                              {shortGradingChecklists[q.id][idx] && <Check className="h-3 w-3 stroke-[3px]" />}
                            </span>
                            <span className="text-slate-300">{crit}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Sub-workspace: Case Study Grading */}
            {activeTab === 'case' && (
              <div id="self-grading-case" className="space-y-6">
                {caseCriteria.map((q) => {
                  const draft = caseAnswers[q.id];
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-900 bg-slate-950/50 p-5 space-y-4">
                      <h4 className="text-xs font-extrabold text-emerald-400">{q.question}</h4>

                      {/* Draft response panel */}
                      <div className="rounded border border-slate-900 bg-slate-950 p-3">
                        <span className="font-mono text-[9px] text-slate-500 uppercase block mb-1">Your response:</span>
                        <p className="text-xs text-slate-300 leading-relaxed italic">
                          {draft.trim() !== '' ? `"${draft}"` : "(No response drafted)"}
                        </p>
                      </div>

                      {/* Criteria Checklists */}
                      <div className="space-y-2 pt-2">
                        <span className="font-sans text-[10px] text-slate-400 font-bold uppercase block">CONCEPT CHECKLIST (AUDIT POINTS):</span>
                        {q.criteria.map((crit, idx) => (
                          <button
                            id={`case-crit-checkbox-${q.id}-${idx}`}
                            key={idx}
                            onClick={() => {
                              setCaseGradingChecklists(prev => ({
                                ...prev,
                                [q.id]: {
                                  ...prev[q.id],
                                  [idx]: !prev[q.id][idx]
                                }
                              }));
                            }}
                            className="flex w-full items-start space-x-3 rounded-md border border-slate-900/60 bg-slate-950/20 p-2.5 text-left text-xs transition-colors hover:bg-slate-900/40 cursor-pointer"
                          >
                            <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                              caseGradingChecklists[q.id][idx] ? 'border-emerald-500 bg-emerald-500 text-slate-950' : 'border-slate-800'
                            }`}>
                              {caseGradingChecklists[q.id][idx] && <Check className="h-3 w-3 stroke-[3px]" />}
                            </span>
                            <span className="text-slate-300">{crit}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Results / Scorecard View */}
      {quizState === 'results' && scoreSummary && (
        <div id="quiz-results-card" className="space-y-8 animate-fade-in">
          {/* Certificate Header Banner */}
          <div className="rounded-2xl border border-amber-500/30 bg-radial from-amber-950/30 via-slate-950 to-slate-950 p-6 md:p-8 text-center space-y-4">
            <Award className="h-16 w-16 text-amber-500 mx-auto filter drop-shadow animate-bounce" />
            
            <div className="space-y-1">
              <h2 className="font-sans text-2xl font-black tracking-tight text-white md:text-3xl">
                {scoreSummary.totalScore >= 23 ? 'Credential Achieved! 🎓' : 'Attempt Completed'}
              </h2>
              <p className="text-sm font-mono tracking-wide text-amber-400 uppercase">
                {scoreSummary.totalScore >= 23 ? 'CERTIFIED SUBSURFACE DIGITAL BRAIN DIRECTOR' : 'GEOLOGICAL OBSERVER'}
              </p>
            </div>

            {/* Master Gauge Score */}
            <div className="inline-flex items-center space-x-3 bg-slate-900/80 border border-slate-800 rounded-full px-5 py-2">
              <span className="font-sans text-xs text-slate-400 font-medium">Final Graded Score:</span>
              <span className="font-mono text-lg font-black text-white">
                {scoreSummary.totalScore} / {scoreSummary.maxPossible} points
              </span>
              <span className="font-sans text-xs px-2.5 py-0.5 rounded-full font-bold bg-emerald-950 border border-emerald-500/25 text-emerald-400">
                {Math.round((scoreSummary.totalScore / scoreSummary.maxPossible) * 100)}%
              </span>
            </div>

            <p className="text-xs text-slate-400 max-w-md mx-auto">
              {scoreSummary.totalScore >= 23
                ? "Outstanding! You have successfully mastered surrogate simulations, non-linear rate relaxations, generative networks, and industrial safety controls."
                : "A score of 80% (23/28 points) is required to pass. Review your custom feedback breakdown below and re-assess to secure credentials."}
            </p>

            <div className="flex justify-center gap-4 pt-2">
              <button
                id="btn-quiz-retry"
                onClick={startQuiz}
                className="inline-flex items-center space-x-1.5 rounded-lg bg-emerald-500 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Practice Re-Run</span>
              </button>
              <button
                id="btn-results-to-dashboard"
                onClick={() => window.location.reload()}
                className="inline-flex items-center space-x-1.5 rounded-lg border border-slate-800 bg-slate-900 px-5 py-2.5 text-xs font-bold text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <span>Return to Dashboard</span>
              </button>
            </div>
          </div>

          {/* Graded Components Breakdown */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { title: '1. Multiple Choice', score: scoreSummary.mcScore, max: 5, color: 'text-emerald-400' },
              { title: '2. True or False', score: scoreSummary.tfScore, max: 5, color: 'text-blue-400' },
              { title: '3. Fill in Blanks', score: scoreSummary.blankScore, max: 5, color: 'text-purple-400' },
              { title: '4. Short Answers', score: scoreSummary.shortScore, max: 5, color: 'text-amber-400' },
              { title: '5. Case Studies', score: scoreSummary.caseScore, max: 3, color: 'text-rose-400' },
              { title: '6. Term Matching', score: scoreSummary.matchScore, max: 5, color: 'text-cyan-400' }
            ].map((part, index) => (
              <div key={index} className="rounded-xl border border-slate-900 bg-slate-950 p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-xs font-bold text-slate-400">{part.title}</h4>
                  <p className="font-mono text-sm font-extrabold text-white mt-1">
                    {part.score} / {part.max} <span className="text-[10px] text-slate-500 font-normal">pts</span>
                  </p>
                </div>
                <div className={`h-9 w-9 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs font-bold ${part.color}`}>
                  {Math.round((part.score / part.max) * 100)}%
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Question Review Sheet */}
          <div id="quiz-review-breakdown" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-6">
            <div className="border-b border-slate-900 pb-3">
              <h3 className="font-sans text-sm font-extrabold text-slate-200">
                Detailed Diagnostic & Explanatory Review Sheet
              </h3>
              <p className="text-[10px] text-slate-500 font-mono mt-0.5 uppercase">
                Audit every single answer context with official answers
              </p>
            </div>

            <div className="space-y-6 divide-y divide-slate-900">
              {/* Part 1 & 2 Questions */}
              {quizQuestions.map((q, idx) => {
                const userAns = q.type === 'multiple-choice' ? mcAnswers[q.id] : tfAnswers[q.id];
                const isCorrect = userAns === q.correctAnswer;

                return (
                  <div key={q.id} className={`space-y-3.5 ${idx > 0 ? 'pt-6' : ''}`}>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-start space-x-2">
                        <span className="font-mono text-xs text-slate-500 font-bold">{q.id}.</span>
                        <h4 className="text-xs font-bold text-slate-200">{q.text}</h4>
                      </div>
                      <span className="shrink-0">
                        {isCorrect ? (
                          <span className="flex items-center space-x-1 font-mono text-[10px] text-emerald-400 bg-emerald-950/40 border border-emerald-900/30 px-2 py-0.5 rounded-full font-bold">
                            <CheckCircle2 className="h-3 w-3" />
                            <span>Correct</span>
                          </span>
                        ) : (
                          <span className="flex items-center space-x-1 font-mono text-[10px] text-red-400 bg-red-950/40 border border-red-900/30 px-2 py-0.5 rounded-full font-bold">
                            <XCircle className="h-3 w-3" />
                            <span>Incorrect</span>
                          </span>
                        )}
                      </span>
                    </div>

                    <div className="grid gap-2 sm:grid-cols-2 text-xs font-mono">
                      <div className="rounded border border-slate-900 bg-slate-950/50 p-2 text-slate-400">
                        <span className="text-[9px] uppercase tracking-wider block mb-0.5 text-slate-500">Your choice:</span>
                        <span className={isCorrect ? 'text-emerald-400' : 'text-red-400 font-bold'}>
                          {userAns || '(Omitted)'}
                        </span>
                      </div>
                      <div className="rounded border border-emerald-950 bg-emerald-950/10 p-2 text-slate-400">
                        <span className="text-[9px] uppercase tracking-wider block mb-0.5 text-emerald-500">Correct Answer:</span>
                        <span className="text-emerald-400 font-bold">{q.correctAnswer}</span>
                      </div>
                    </div>

                    <div className="rounded-lg bg-slate-900/30 border border-slate-900 p-3 text-[11px] leading-relaxed text-slate-400">
                      <strong className="text-slate-300">Context Explanation:</strong> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
