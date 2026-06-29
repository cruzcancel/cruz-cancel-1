import { useState, useEffect } from 'react';
import { UserProgress, QuizAttempt, UserNote } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import StudyGuide from './components/StudyGuide';
import Flashcards from './components/Flashcards';
import Quiz from './components/Quiz';

// Default initial user state
const defaultProgress: UserProgress = {
  completedSections: [],
  flashcardStatus: {},
  notes: [],
  quizAttempts: [],
  studyStreak: 1,
  lastStudyDate: '',
  studyHistory: [],
};

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedSectionId, setSelectedSectionId] = useState<number>(1);
  const [theme, setTheme] = useState<'deep-space' | 'readability'>(() => {
    return (localStorage.getItem('study_brain_theme') as 'deep-space' | 'readability') || 'deep-space';
  });

  const handleToggleTheme = () => {
    const nextTheme = theme === 'deep-space' ? 'readability' : 'deep-space';
    setTheme(nextTheme);
    localStorage.setItem('study_brain_theme', nextTheme);
  };

  // Load progress on initial render
  useEffect(() => {
    const saved = localStorage.getItem('subsurface_digital_brain_progress');
    let currentProgress = defaultProgress;

    if (saved) {
      try {
        currentProgress = JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse study progress, using default', e);
      }
    }

    if (!currentProgress.studyHistory) {
      currentProgress.studyHistory = [];
    }

    // Seed realistic study history dates from the last 90 days if the list is empty
    if (currentProgress.studyHistory.length === 0) {
      const seededDates: string[] = [];
      const today = new Date();
      // Add a mix of study days in the last 90 days
      for (let i = 1; i <= 90; i++) {
        const pastDate = new Date();
        pastDate.setDate(today.getDate() - i);
        const dateStr = pastDate.toISOString().split('T')[0];
        // 35% chance to have studied on any given day, higher density in last 2 weeks (65%)
        const probability = i <= 14 ? 0.65 : i <= 45 ? 0.35 : 0.15;
        if (Math.random() < probability) {
          seededDates.push(dateStr);
        }
      }
      currentProgress.studyHistory = seededDates;
    }

    // Always ensure today is registered as a study day
    const todayStr = new Date().toISOString().split('T')[0];
    if (!currentProgress.studyHistory.includes(todayStr)) {
      currentProgress.studyHistory.push(todayStr);
    }

    // Calculate/update streak
    const lastDate = currentProgress.lastStudyDate;

    if (lastDate === '') {
      currentProgress.studyStreak = 1;
      currentProgress.lastStudyDate = todayStr;
    } else if (lastDate !== todayStr) {
      const lastTime = new Date(lastDate).getTime();
      const todayTime = new Date(todayStr).getTime();
      const diffDays = Math.round((todayTime - lastTime) / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Studied yesterday, increment streak
        currentProgress.studyStreak += 1;
      } else if (diffDays > 1) {
        // Missed yesterday, reset streak to 1
        currentProgress.studyStreak = 1;
      }
      currentProgress.lastStudyDate = todayStr;
    }

    setProgress(currentProgress);
    localStorage.setItem('subsurface_digital_brain_progress', JSON.stringify(currentProgress));
  }, []);

  // Save progress helper
  const saveProgress = (newProgress: UserProgress) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const history = newProgress.studyHistory ? [...newProgress.studyHistory] : [];
    if (!history.includes(todayStr)) {
      history.push(todayStr);
    }
    const updated = {
      ...newProgress,
      studyHistory: history,
    };
    setProgress(updated);
    localStorage.setItem('subsurface_digital_brain_progress', JSON.stringify(updated));
  };

  // Toggle study section completion
  const handleToggleSectionCompleted = (sectionId: number) => {
    const completed = [...progress.completedSections];
    const idx = completed.indexOf(sectionId);

    if (idx > -1) {
      completed.splice(idx, 1);
    } else {
      completed.push(sectionId);
    }

    const updated = {
      ...progress,
      completedSections: completed,
    };
    saveProgress(updated);
  };

  // Update notes
  const handleUpdateNotes = (sectionId: number, content: string) => {
    const notes = [...progress.notes];
    const idx = notes.findIndex((n) => n.sectionId === sectionId);
    const updatedNote: UserNote = {
      sectionId,
      content,
      updatedAt: new Date().toISOString(),
    };

    if (idx > -1) {
      notes[idx] = updatedNote;
    } else {
      notes.push(updatedNote);
    }

    const updated = {
      ...progress,
      notes,
    };
    saveProgress(updated);
  };

  // Update vocabulary flashcard status
  const handleUpdateFlashcardStatus = (term: string, status: 'unstudied' | 'learning' | 'mastered') => {
    const updated = {
      ...progress,
      flashcardStatus: {
        ...progress.flashcardStatus,
        [term]: status,
      },
    };
    saveProgress(updated);
  };

  // Save new quiz assessment attempt
  const handleSaveQuizAttempt = (attempt: QuizAttempt) => {
    const updated = {
      ...progress,
      quizAttempts: [...progress.quizAttempts, attempt],
    };
    saveProgress(updated);
  };

  // Reset Progress with warning confirmation
  const handleResetProgress = () => {
    const confirm = window.confirm(
      'Are you absolutely sure you want to reset all progress, vocabulary mastery counts, custom study notes, and quiz histories? This is permanent.'
    );
    if (confirm) {
      const todayStr = new Date().toISOString().split('T')[0];
      const resetState: UserProgress = {
        completedSections: [],
        flashcardStatus: {},
        notes: [],
        quizAttempts: [],
        studyStreak: 1,
        lastStudyDate: todayStr,
      };
      saveProgress(resetState);
      setActiveTab('dashboard');
      setSelectedSectionId(1);
    }
  };

  return (
    <div
      id="app-root-container"
      className={`min-h-screen pb-12 transition-colors duration-300 ${
        theme === 'readability'
          ? 'theme-readability bg-slate-50 text-slate-900 selection:bg-emerald-600 selection:text-white'
          : 'bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950'
      }`}
    >
      {/* Navigation & Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        progress={progress}
        onReset={handleResetProgress}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      {/* Main Content Space */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            progress={progress}
            setActiveTab={setActiveTab}
            setSelectedSectionId={setSelectedSectionId}
          />
        )}

        {activeTab === 'study' && (
          <StudyGuide
            progress={progress}
            onUpdateNotes={handleUpdateNotes}
            onToggleSectionCompleted={handleToggleSectionCompleted}
            selectedSectionId={selectedSectionId}
            setSelectedSectionId={setSelectedSectionId}
          />
        )}

        {activeTab === 'flashcards' && (
          <Flashcards
            progress={progress}
            onUpdateFlashcardStatus={handleUpdateFlashcardStatus}
          />
        )}

        {activeTab === 'quiz' && (
          <Quiz
            progress={progress}
            onSaveQuizAttempt={handleSaveQuizAttempt}
          />
        )}
      </main>
    </div>
  );
}
