import { BookOpen, Award, CheckCircle, Zap, RefreshCw, Layers, Sun, Moon } from 'lucide-react';
import { UserProgress } from '../types';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  progress: UserProgress;
  onReset: () => void;
  theme: 'deep-space' | 'readability';
  onToggleTheme: () => void;
}

export default function Header({ activeTab, setActiveTab, progress, onReset, theme, onToggleTheme }: HeaderProps) {
  // Calculate completion percentages
  const readCount = progress.completedSections.length;
  const totalSections = 7;
  const readPercentage = Math.round((readCount / totalSections) * 100);

  const masteredCount = Object.values(progress.flashcardStatus).filter(s => s === 'mastered').length;
  const totalFlashcards = 23;
  const flashcardPercentage = Math.round((masteredCount / totalFlashcards) * 100);

  const bestQuizScore = progress.quizAttempts.length > 0
    ? Math.max(...progress.quizAttempts.map(a => Math.round((a.score / a.totalQuestions) * 100)))
    : 0;

  const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: Layers },
    { id: 'study', name: 'Study Guide', icon: BookOpen },
    { id: 'flashcards', name: 'Flashcards', icon: RefreshCw },
    { id: 'quiz', name: 'Quiz Master', icon: Award },
  ];

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full border-b border-emerald-900/40 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Logo Brand */}
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-950 border border-emerald-500/30 text-emerald-400 shadow-lg shadow-emerald-950/40">
              <Zap className="h-5.5 w-5.5 animate-pulse" />
            </div>
            <div>
              <h1 className="font-sans text-lg font-bold tracking-tight text-white sm:text-xl">
                The Two Billion Dollar Digital Brain
              </h1>
              <p className="font-mono text-[10px] tracking-wider text-emerald-500/80 uppercase">
                Subsurface Precision Mastery Guide
              </p>
            </div>
          </div>

          {/* Quick Metrics (Desktop) */}
          <div className="hidden items-center space-x-6 md:flex">
            {/* Streak Counter */}
            <div className="flex items-center space-x-2 rounded-full border border-amber-900/30 bg-amber-950/30 px-3 py-1 text-amber-400 shadow-sm">
              <Zap className="h-4 w-4 fill-amber-500 stroke-amber-500 animate-bounce" />
              <span className="font-mono text-xs font-bold">{progress.studyStreak} Day Streak</span>
            </div>

            {/* Reading Progress */}
            <div className="flex flex-col text-right">
              <span className="font-mono text-[10px] text-slate-400 uppercase">Read Progression</span>
              <div className="flex items-center space-x-2">
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500"
                    style={{ width: `${readPercentage}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-bold text-emerald-400">{readPercentage}%</span>
              </div>
            </div>

            {/* Flashcard Progress */}
            <div className="flex flex-col text-right">
              <span className="font-mono text-[10px] text-slate-400 uppercase">Vocab Mastered</span>
              <div className="flex items-center space-x-2">
                <div className="h-1.5 w-24 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full bg-blue-500 transition-all duration-500"
                    style={{ width: `${flashcardPercentage}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-bold text-blue-400">{masteredCount}/23</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation & Reset Progress */}
        <div className="flex items-center justify-between border-t border-slate-900 py-1">
          <nav className="flex space-x-1 sm:space-x-4">
            {tabs.map((tab) => {
              const IconComponent = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  id={`tab-btn-${tab.id}`}
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center space-x-2 rounded-md px-3 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-950 border border-emerald-500/20 text-emerald-300'
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <IconComponent className={`h-4 w-4 ${isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'}`} />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center space-x-2">
            {/* Theme Toggle Button */}
            <button
              id="theme-toggle-btn"
              onClick={onToggleTheme}
              className={`flex items-center space-x-1.5 rounded px-2.5 py-1.5 font-mono text-[10px] font-bold border transition-all cursor-pointer ${
                theme === 'readability'
                  ? 'bg-emerald-100/80 border-emerald-300 text-emerald-800 hover:bg-emerald-200/80'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-slate-100 hover:bg-slate-800/80'
              }`}
              title={theme === 'readability' ? "Switch to Deep Space Theme" : "Switch to Readability Light Theme"}
            >
              {theme === 'readability' ? (
                <>
                  <Moon className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Deep Space</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 text-amber-400" />
                  <span>Readability</span>
                </>
              )}
            </button>

            <button
              id="btn-reset-data"
              onClick={onReset}
              className="flex items-center space-x-1 rounded px-2 py-1.5 font-mono text-[10px] text-red-400 hover:bg-red-950/20 hover:text-red-300 transition-colors cursor-pointer"
              title="Reset All Progress"
            >
              <RefreshCw className="h-3 w-3" />
              <span className="hidden sm:inline">Reset Progress</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
