import { BookOpen, RefreshCw, Award, Zap, ChevronRight, PenTool, Flame, ShieldAlert, Sparkles, TrendingUp } from 'lucide-react';
import { UserProgress, StudySection } from '../types';
import { studySections } from '../data';

interface DashboardProps {
  progress: UserProgress;
  setActiveTab: (tab: string) => void;
  setSelectedSectionId: (id: number) => void;
}

export default function Dashboard({ progress, setActiveTab, setSelectedSectionId }: DashboardProps) {
  // Stats calculations
  const readCount = progress.completedSections.length;
  const totalSections = studySections.length;
  const readPercentage = Math.round((readCount / totalSections) * 100);

  const flashcardStatuses = Object.values(progress.flashcardStatus);
  const totalFlashcards = 23;
  const masteredCount = flashcardStatuses.filter(s => s === 'mastered').length;
  const learningCount = flashcardStatuses.filter(s => s === 'learning').length;
  const unstudiedCount = totalFlashcards - masteredCount - learningCount;

  const totalQuizAttempts = progress.quizAttempts.length;
  const latestQuizAttempt = totalQuizAttempts > 0 ? progress.quizAttempts[totalQuizAttempts - 1] : null;
  const bestQuizScore = totalQuizAttempts > 0
    ? Math.max(...progress.quizAttempts.map(a => Math.round((a.score / a.totalQuestions) * 100)))
    : null;

  // Jump to section helper
  const handleSectionJump = (sectionId: number) => {
    setSelectedSectionId(sectionId);
    setActiveTab('study');
  };

  // Badge list and calculation
  const badges = [
    {
      id: 'prospector',
      name: 'Digital Prospector',
      desc: 'Completed Section 1 on guessing risks',
      unlocked: progress.completedSections.includes(1),
      icon: '⛏️',
      color: 'from-amber-500/20 to-amber-700/10 text-amber-300 border-amber-500/30'
    },
    {
      id: 'six_second',
      name: 'Simulation Master',
      desc: 'Unlocked SRM speed metrics in Section 2',
      unlocked: progress.completedSections.includes(2),
      icon: '⏱️',
      color: 'from-cyan-500/20 to-cyan-700/10 text-cyan-300 border-cyan-500/30'
    },
    {
      id: 'intuitive',
      name: 'Counter-Intuitive Scout',
      desc: 'Discovered the rate relaxation secret in Sec 3',
      unlocked: progress.completedSections.includes(3),
      icon: '💰',
      color: 'from-emerald-500/20 to-emerald-700/10 text-emerald-300 border-emerald-500/30'
    },
    {
      id: 'paradigm',
      name: 'Data Disciple',
      desc: 'Understood the Fourth Paradigm in Section 4',
      unlocked: progress.completedSections.includes(4),
      icon: '🌐',
      color: 'from-purple-500/20 to-purple-700/10 text-purple-300 border-purple-500/30'
    },
    {
      id: 'rag_guard',
      name: 'Hallucination Doctor',
      desc: 'Learned the power of RAG limits in Section 5',
      unlocked: progress.completedSections.includes(5),
      icon: '🛡️',
      color: 'from-red-500/20 to-red-700/10 text-red-300 border-red-500/30'
    },
    {
      id: 'generator',
      name: 'Generative Pioneer',
      desc: 'Mastered GAN subsurface synthesizers in Section 6',
      unlocked: progress.completedSections.includes(6),
      icon: '🧬',
      color: 'from-blue-500/20 to-blue-700/10 text-blue-300 border-blue-500/30'
    },
    {
      id: 'director',
      name: 'Subsurface Director',
      desc: 'Read all 7 modules of the study guide',
      unlocked: progress.completedSections.length === 7,
      icon: '👑',
      color: 'from-amber-400/25 to-yellow-600/15 text-yellow-300 border-yellow-500/40 animate-pulse'
    },
    {
      id: 'vocab',
      name: 'Term Architect',
      desc: 'Mastered 10+ core geological AI terms',
      unlocked: masteredCount >= 10,
      icon: '📚',
      color: 'from-pink-500/20 to-pink-700/10 text-pink-300 border-pink-500/30'
    },
    {
      id: 'quiz_grad',
      name: 'Certified Assessor',
      desc: 'Successfully completed the Quiz assessment',
      unlocked: totalQuizAttempts > 0,
      icon: '🎓',
      color: 'from-indigo-500/20 to-indigo-700/10 text-indigo-300 border-indigo-500/30'
    },
    {
      id: 'perfect',
      name: 'Digital Oracle',
      desc: 'Achieved a perfect 100% quiz score',
      unlocked: bestQuizScore === 100,
      icon: '🌟',
      color: 'from-teal-400/25 to-emerald-600/15 text-teal-200 border-teal-400/40'
    }
  ];

  const unlockedBadgesCount = badges.filter(b => b.unlocked).length;

  // Streak milestone levels helper
  const getStreakMilestone = (streak: number) => {
    if (streak < 3) return { next: 3, prev: 0, title: 'Novice Prospector' };
    if (streak < 7) return { next: 7, prev: 3, title: 'Subsurface Explorer' };
    if (streak < 14) return { next: 14, prev: 7, title: 'Simulation Specialist' };
    if (streak < 30) return { next: 30, prev: 14, title: 'Data Scientist' };
    return { next: 60, prev: 30, title: 'AI Director' };
  };

  // Deterministic activity levels for studied dates
  const getActivityLevel = (dateStr: string) => {
    if (!progress.studyHistory?.includes(dateStr)) return 0;
    // Today is always highlighted as active
    const todayStr = new Date().toISOString().split('T')[0];
    if (dateStr === todayStr) return 3;
    const charSum = dateStr.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0);
    return (charSum % 3) + 1; // 1, 2, or 3
  };

  // Generate 98 days (14 weeks) of historical data ending on today
  const todayDateObj = new Date();
  const daysToShow = 98;
  const studyDatesList = [];

  for (let i = daysToShow - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(todayDateObj.getDate() - i);
    const dateString = d.toISOString().split('T')[0];
    const hasStudied = progress.studyHistory?.includes(dateString) || false;
    const label = d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    const dayOfWeek = d.getDay();
    
    studyDatesList.push({
      dateString,
      hasStudied,
      label,
      dayOfWeek
    });
  }

  // Chunk study dates list into 14 weeks of 7 days each
  const weeks = [];
  for (let i = 0; i < studyDatesList.length; i += 7) {
    weeks.push(studyDatesList.slice(i, i + 7));
  }

  return (
    <div id="dashboard-view" className="space-y-8 animate-fade-in">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-900/40 bg-radial from-emerald-950/40 via-slate-950 to-slate-950 p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-emerald-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-amber-500/5 blur-2xl" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center space-x-2 rounded-full border border-emerald-500/25 bg-emerald-950/50 px-3 py-1 font-mono text-xs text-emerald-400">
            <Sparkles className="h-3 w-3" />
            <span>EXECUTIVE EDUCATION SUITE</span>
          </div>
          <h2 className="font-sans text-2xl font-extrabold tracking-tight text-white md:text-3.5xl">
            From User to Director
          </h2>
          <p className="text-sm leading-relaxed text-slate-300 md:text-base">
            Shift your perspective from running manual task-execution steps to strategically commanding computational assets. Master the non-linear AI systems unlocking billions of dollars in subsurface reservoir optimization.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              id="dashboard-btn-study"
              onClick={() => setActiveTab('study')}
              className="inline-flex items-center space-x-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-950/50 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" />
              <span>Resume Study</span>
            </button>
            <button
              id="dashboard-btn-quiz"
              onClick={() => setActiveTab('quiz')}
              className="inline-flex items-center space-x-2 rounded-lg border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-all cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>Take Quiz Assessment</span>
            </button>
          </div>
        </div>
      </div>

      {/* Gamified Study Tracker Section */}
      <div id="gamified-study-tracker" className="rounded-2xl border border-slate-900/60 bg-slate-950/40 p-5 md:p-6 shadow-xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-0.5 bg-gradient-to-b from-amber-500 to-emerald-500" />
        
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-slate-900/80 pb-4 gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2.5">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </div>
              <h3 className="font-sans text-base font-extrabold text-white tracking-tight">Consistency Matrix & Study Engine</h3>
            </div>
            <p className="text-[11px] text-slate-400">
              Daily engagement hardens high-impact computational logic paths. Monitor your learning frequency.
            </p>
          </div>
          
          {/* Legend indicator */}
          <div className="flex items-center space-x-2 text-[10px] font-mono text-slate-500 bg-slate-900/30 px-2.5 py-1 rounded border border-slate-900/60 self-start sm:self-auto">
            <span>Less</span>
            <span className="h-2 w-2 rounded-sm bg-slate-900 border border-slate-800" />
            <span className="h-2 w-2 rounded-sm bg-emerald-950/65 border border-emerald-900/20" />
            <span className="h-2 w-2 rounded-sm bg-emerald-700/60 border border-emerald-600/20" />
            <span className="h-2 w-2 rounded-sm bg-emerald-500 border border-emerald-400/20" />
            <span>More</span>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Column 1: Gamified Streak Hub */}
          <div className="rounded-xl border border-slate-900 bg-slate-900/30 p-4 flex flex-col justify-between space-y-4 relative">
            <div className="flex items-center space-x-4">
              <div className="relative rounded-xl bg-amber-500/10 p-3 ring-1 ring-amber-500/25">
                <Flame className="h-7 w-7 text-amber-500 fill-amber-500" />
              </div>
              <div>
                <div className="flex items-baseline space-x-1">
                  <span className="font-mono text-3xl font-black text-white leading-none">{progress.studyStreak}</span>
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Day{progress.studyStreak !== 1 ? 's' : ''}</span>
                </div>
                <p className="text-xs font-semibold text-slate-200 mt-1">Study Streak</p>
              </div>
            </div>

            {/* Streak Milestone Gauge */}
            {(() => {
              const milestone = getStreakMilestone(progress.studyStreak);
              const totalGap = milestone.next - milestone.prev;
              const currentGap = progress.studyStreak - milestone.prev;
              const percentage = Math.min(100, Math.max(5, (currentGap / totalGap) * 100));

              return (
                <div className="space-y-2.5 pt-2 border-t border-slate-900/60">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-slate-400 font-medium">Goal: <span className="text-amber-400 font-bold">{milestone.title}</span></span>
                    <span className="font-mono text-slate-300 font-bold">{progress.studyStreak}/{milestone.next} Days</span>
                  </div>
                  {/* Progress Track */}
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden p-0.5 border border-slate-800">
                    <div 
                      style={{ width: `${percentage}%` }}
                      className="h-full bg-gradient-to-r from-amber-500 to-yellow-500 transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.3)]"
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 italic leading-snug">
                    {progress.studyStreak >= milestone.next 
                      ? "Milestone achieved! Great work." 
                      : `${milestone.next - progress.studyStreak} more consecutive day${(milestone.next - progress.studyStreak) !== 1 ? 's' : ''} to unlock next tier.`}
                  </p>
                </div>
              );
            })()}
          </div>

          {/* Column 2 & 3: Calendar Heatmap Grid */}
          <div className="md:col-span-2 rounded-xl border border-slate-900 bg-slate-900/10 p-4 space-y-3 flex flex-col justify-between">
            <div className="flex justify-between items-center text-xs text-slate-300 font-semibold">
              <span>Subsurface Synthesis Heatmap</span>
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-500">Last 14 Weeks</span>
            </div>

            {/* Scrollable Container */}
            <div className="overflow-x-auto pb-1 -mx-2 px-2 scrollbar-thin scrollbar-thumb-slate-800">
              <div className="min-w-[440px] flex space-x-1.5 py-1">
                {/* Days of Week Labels */}
                <div className="grid grid-rows-7 gap-1 text-[8px] font-mono text-slate-500 pr-1 justify-items-end h-24 self-center font-bold">
                  <span>S</span>
                  <span>M</span>
                  <span>T</span>
                  <span>W</span>
                  <span>T</span>
                  <span>F</span>
                  <span>S</span>
                </div>

                {/* Calendar Columns (Weeks) */}
                <div className="flex-1 flex space-x-1 justify-between h-24 items-center">
                  {weeks.map((week, wIdx) => (
                    <div key={wIdx} className="flex-1 grid grid-rows-7 gap-1 h-full">
                      {week.map((day, dIdx) => {
                        const activity = getActivityLevel(day.dateString);
                        let colorClass = "bg-slate-900/90 border border-slate-950/20";
                        if (activity === 1) colorClass = "bg-emerald-950/70 border border-emerald-900/15";
                        if (activity === 2) colorClass = "bg-emerald-700/60 border border-emerald-600/15";
                        if (activity === 3) colorClass = "bg-emerald-500 border border-emerald-400/25";

                        const todayStr = new Date().toISOString().split('T')[0];
                        const isToday = day.dateString === todayStr;

                        return (
                          <div
                            key={dIdx}
                            className={`relative flex-1 rounded-sm ${colorClass} transition-all duration-300 cursor-help group/cell ${
                              isToday ? 'ring-1 ring-amber-400 ring-offset-1 ring-offset-slate-950 z-10' : ''
                            }`}
                          >
                            {/* Rich Tooltip popup on hover */}
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover/cell:block bg-slate-900 border border-slate-800 text-[10px] text-slate-200 py-1.5 px-2 rounded-lg shadow-2xl whitespace-nowrap z-50 pointer-events-none font-sans min-w-32">
                              <div className="font-bold text-white text-[11px]">{day.label}</div>
                              <div className="flex items-center space-x-1.5 mt-1">
                                <span className={`h-1.5 w-1.5 rounded-full ${day.hasStudied ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`} />
                                <span className="text-[10px] text-slate-300">
                                  {day.hasStudied ? `Studied (Intensity ${activity}/3)` : 'No study logged'}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick gamified advice/hint bar */}
            <div className="flex items-center space-x-2 text-[11px] text-slate-400 bg-slate-950/60 px-3 py-2 rounded-lg border border-slate-900/80">
              <Sparkles className="h-3.5 w-3.5 text-amber-500 shrink-0" />
              <span className="leading-tight">
                <strong>Gamified Reward:</strong> Study a module today to secure your streak! Scroll to the bottom of any section in the <strong>Study Guide</strong> for a surprise <strong>Quick Check</strong> to instantly claim full completion.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bento Grid Analytics */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Core Stats Overview */}
        <div id="card-overview" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">Study Guide Progression</h3>
            <span className="font-mono text-xs text-emerald-400">{readCount}/{totalSections} Read</span>
          </div>

          <div className="space-y-4">
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-emerald-300 bg-emerald-950/40">
                    Syllabus Completed
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-xs font-semibold inline-block text-emerald-400 font-mono">
                    {readPercentage}%
                  </span>
                </div>
              </div>
              <div className="overflow-hidden h-2.5 text-xs flex rounded bg-slate-900">
                <div
                  style={{ width: `${readPercentage}%` }}
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500 transition-all duration-500"
                />
              </div>
            </div>

            <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
              {studySections.map((sec) => {
                const isCompleted = progress.completedSections.includes(sec.id);
                return (
                  <button
                    id={`jump-sec-${sec.id}`}
                    key={sec.id}
                    onClick={() => handleSectionJump(sec.id)}
                    className="flex w-full items-center justify-between rounded-lg border border-slate-900 bg-slate-950 px-3 py-2 text-left hover:border-slate-800 transition-all cursor-pointer group"
                  >
                    <span className="truncate text-xs text-slate-300 group-hover:text-white transition-colors">
                      {sec.title}
                    </span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${isCompleted ? 'bg-emerald-950 text-emerald-400 border border-emerald-900/30' : 'bg-slate-900 text-slate-500'}`}>
                      {isCompleted ? 'Done' : 'Study'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Flashcard Mastery Status */}
        <div id="card-vocab-mastery" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">Vocabulary & Flashcards</h3>
              <span className="font-mono text-xs text-blue-400">{masteredCount}/{totalFlashcards} Mastered</span>
            </div>

            {/* Micro bar visual */}
            <div className="mt-4 flex items-center justify-between space-x-1.5 font-mono text-[10px] h-6">
              <div
                className="bg-emerald-500 h-full flex items-center justify-center rounded text-slate-950 font-bold transition-all"
                style={{ width: `${Math.max(12, (masteredCount / totalFlashcards) * 100)}%` }}
                title={`${masteredCount} Mastered`}
              >
                {masteredCount}M
              </div>
              <div
                className="bg-blue-500 h-full flex items-center justify-center rounded text-slate-950 font-bold transition-all"
                style={{ width: `${Math.max(12, (learningCount / totalFlashcards) * 100)}%` }}
                title={`${learningCount} Learning`}
              >
                {learningCount}L
              </div>
              <div
                className="bg-slate-800 h-full flex items-center justify-center rounded text-slate-400 transition-all"
                style={{ width: `${Math.max(12, (unstudiedCount / totalFlashcards) * 100)}%` }}
                title={`${unstudiedCount} Unstudied`}
              >
                {unstudiedCount}U
              </div>
            </div>

            <div className="mt-5 space-y-3 text-xs text-slate-400">
              <div className="flex justify-between items-center bg-slate-900/40 p-2 rounded border border-slate-900">
                <span className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Mastered (Recall Checked):</span>
                </span>
                <span className="font-mono text-emerald-300 font-bold">{masteredCount}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/40 p-2 rounded border border-slate-900">
                <span className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400" />
                  <span>Active Learning State:</span>
                </span>
                <span className="font-mono text-blue-300 font-bold">{learningCount}</span>
              </div>
              <div className="flex justify-between items-center bg-slate-900/40 p-2 rounded border border-slate-900">
                <span className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-slate-600" />
                  <span>Unstudied terms:</span>
                </span>
                <span className="font-mono text-slate-300">{unstudiedCount}</span>
              </div>
            </div>
          </div>

          <button
            id="dashboard-btn-to-flashcards"
            onClick={() => setActiveTab('flashcards')}
            className="w-full mt-4 flex items-center justify-center space-x-2 rounded-lg border border-blue-900/30 bg-blue-950/20 py-2 text-xs font-semibold text-blue-300 hover:bg-blue-950/40 transition-colors cursor-pointer group"
          >
            <span>Review Flashcards</span>
            <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Quiz History Performance Graph */}
        <div id="card-quiz-performance" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">Assessment Analytics</h3>
              <span className="font-mono text-xs text-amber-500">
                Best Score: {bestQuizScore !== null ? `${bestQuizScore}%` : 'N/A'}
              </span>
            </div>

            <div className="mt-4 flex flex-col items-center justify-center min-h-36">
              {totalQuizAttempts === 0 ? (
                <div className="text-center p-3 space-y-2">
                  <Award className="h-10 w-10 text-slate-700 mx-auto" />
                  <p className="text-xs text-slate-400 max-w-xs">
                    No assessments taken yet. Achieve Director certification by passing the comprehensive quiz module.
                  </p>
                </div>
              ) : (
                <div className="w-full space-y-3">
                  <div className="flex justify-between items-center font-mono text-[10px] text-slate-400">
                    <span>Quiz History Trend</span>
                    <span>{totalQuizAttempts} Attempt(s)</span>
                  </div>

                  {/* Inline SVG Chart */}
                  <div className="w-full bg-slate-900/30 border border-slate-900 p-2 rounded">
                    <svg viewBox="0 0 100 35" className="w-full h-16 overflow-visible">
                      {/* Grid lines */}
                      <line x1="0" y1="5" x2="100" y2="5" stroke="#1e293b" strokeDasharray="2" strokeWidth="0.5" />
                      <line x1="0" y1="20" x2="100" y2="20" stroke="#1e293b" strokeDasharray="2" strokeWidth="0.5" />
                      <line x1="0" y1="35" x2="100" y2="35" stroke="#1e293b" strokeDasharray="2" strokeWidth="0.5" />
                      
                      {/* Draw points & line */}
                      {(() => {
                        const points = progress.quizAttempts.map((attempt, idx) => {
                          const x = progress.quizAttempts.length > 1
                            ? (idx / (progress.quizAttempts.length - 1)) * 90 + 5
                            : 50;
                          const ratio = attempt.score / attempt.totalQuestions;
                          // Invert y: y=0 is top (100% score -> y=5), y=35 is bottom (0% score -> y=33)
                          const y = 33 - (ratio * 28);
                          return { x, y, score: Math.round(ratio * 100) };
                        });

                        const dPath = points.length > 1
                          ? `M ${points.map(p => `${p.x} ${p.y}`).join(' L ')}`
                          : '';

                        return (
                          <>
                            {points.length > 1 && (
                              <path
                                d={dPath}
                                fill="none"
                                stroke="#f59e0b"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            )}
                            {points.map((p, i) => (
                              <g key={i}>
                                <circle
                                  cx={p.x}
                                  cy={p.y}
                                  r="2.5"
                                  fill="#166534"
                                  stroke="#f59e0b"
                                  strokeWidth="1.5"
                                />
                                <text
                                  x={p.x}
                                  y={p.y - 4}
                                  fontSize="4"
                                  fill="#cbd5e1"
                                  fontFamily="monospace"
                                  textAnchor="middle"
                                  fontWeight="bold"
                                >
                                  {p.score}%
                                </text>
                              </g>
                            ))}
                          </>
                        );
                      })()}
                    </svg>
                  </div>

                  <div className="text-xs text-slate-300 flex justify-between bg-amber-950/10 border border-amber-900/20 p-2 rounded">
                    <span>Latest Assessment Score:</span>
                    <span className="font-mono text-amber-400 font-bold">
                      {latestQuizAttempt ? `${Math.round((latestQuizAttempt.score / latestQuizAttempt.totalQuestions) * 100)}%` : 'N/A'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          <button
            id="dashboard-btn-to-quiz"
            onClick={() => setActiveTab('quiz')}
            className="w-full mt-4 flex items-center justify-center space-x-2 rounded-lg border border-amber-900/30 bg-amber-950/20 py-2 text-xs font-semibold text-amber-300 hover:bg-amber-950/40 transition-colors cursor-pointer group"
          >
            <span>Assess Certification</span>
            <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Block - Notes Summary & Badges/Achievements Achievements Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Unlocked Badges Panel */}
        <div id="panel-achievements" className="md:col-span-2 rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-900 pb-3">
            <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">Professional Credentials Unlocked</h3>
            <span className="font-mono text-xs text-yellow-400">{unlockedBadgesCount}/{badges.length} Achieved</span>
          </div>

          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2 max-h-64 overflow-y-auto pr-1">
            {badges.map((b) => (
              <div
                id={`badge-${b.id}`}
                key={b.id}
                className={`flex items-start space-x-3 rounded-lg border p-2.5 transition-all ${
                  b.unlocked
                    ? `bg-gradient-to-r ${b.color}`
                    : 'bg-slate-950/40 border-slate-900/60 text-slate-500 opacity-40'
                }`}
              >
                <span className="text-xl shrink-0 filter drop-shadow">{b.icon}</span>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold truncate text-slate-200">{b.name}</h4>
                  <p className="text-[10px] text-slate-400 line-clamp-2 mt-0.5 leading-normal">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Notes Scratchpad preview */}
        <div id="panel-quick-notes" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-900 pb-3">
              <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">Saved Study Notes</h3>
              <PenTool className="h-4 w-4 text-emerald-500" />
            </div>

            <div className="mt-4 space-y-3">
              {progress.notes.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500 space-y-1">
                  <p>No study notes saved yet.</p>
                  <p className="text-[10px]">Use the notepad under any Study Guide section to write down summaries.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>Recent Entry</span>
                    <span>{progress.notes.length} note(s) saved</span>
                  </div>
                  {(() => {
                    // Get latest note
                    const latestNote = [...progress.notes].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
                    const targetSection = studySections.find(s => s.id === latestNote.sectionId);
                    return (
                      <div className="rounded border border-slate-900 bg-slate-950 p-2.5 text-xs text-slate-300">
                        <div className="flex items-center justify-between border-b border-slate-900 pb-1 mb-1.5">
                          <span className="font-bold text-slate-200 truncate">{targetSection?.title.split(':')[0]}</span>
                          <span className="text-[9px] font-mono text-slate-500">
                            {new Date(latestNote.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="line-clamp-3 text-[11px] leading-relaxed italic text-slate-400">
                          &ldquo;{latestNote.content}&rdquo;
                        </p>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          </div>

          <button
            id="dashboard-btn-to-study-guide"
            onClick={() => {
              const latestNote = progress.notes.length > 0 ? progress.notes[0].sectionId : 1;
              handleSectionJump(latestNote);
            }}
            className="w-full flex items-center justify-center space-x-1 rounded border border-slate-800 bg-slate-900 py-1.5 text-xs text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <span>Open Study Guide Notes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
