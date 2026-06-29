import { useState } from 'react';
import { RefreshCw, CheckCircle, ChevronLeft, ChevronRight, Sliders, ListFilter, HelpCircle, Eye, Info } from 'lucide-react';
import { UserProgress } from '../types';
import { allFlashcards } from '../data';

interface FlashcardsProps {
  progress: UserProgress;
  onUpdateFlashcardStatus: (term: string, status: 'unstudied' | 'learning' | 'mastered') => void;
}

export default function Flashcards({ progress, onUpdateFlashcardStatus }: FlashcardsProps) {
  // Filter states
  const [selectedSection, setSelectedSection] = useState<number | 'all'>('all');
  const [selectedStatus, setSelectedStatus] = useState<'all' | 'unstudied' | 'learning' | 'mastered'>('all');

  // Filter flashcards list
  const filteredCards = allFlashcards.filter(card => {
    // Section match
    const sectionMatch = selectedSection === 'all' || card.sectionId === selectedSection;
    
    // Status match
    const currentStatus = progress.flashcardStatus[card.term] || 'unstudied';
    const statusMatch = selectedStatus === 'all' || currentStatus === selectedStatus;

    return sectionMatch && statusMatch;
  });

  // Active card index
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Safely get active card
  const activeCard = filteredCards.length > 0 ? filteredCards[currentIndex % filteredCards.length] : null;
  const activeStatus = activeCard ? (progress.flashcardStatus[activeCard.term] || 'unstudied') : 'unstudied';

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev + 1) % filteredCards.length);
    }, 150);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex(prev => (prev - 1 + filteredCards.length) % filteredCards.length);
    }, 150);
  };

  const handleStatusChange = (status: 'learning' | 'mastered') => {
    if (activeCard) {
      onUpdateFlashcardStatus(activeCard.term, status);
      // Automatically advance after a brief lag for user gratification
      setTimeout(() => {
        handleNext();
      }, 300);
    }
  };

  const handleResetDeck = () => {
    filteredCards.forEach(card => {
      onUpdateFlashcardStatus(card.term, 'unstudied');
    });
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  return (
    <div id="flashcards-view" className="space-y-6 animate-fade-in">
      {/* Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-4">
        <div>
          <h2 className="font-sans text-xl font-bold tracking-tight text-white">
            Vocabulary Mastery Deck
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Build fluent comprehension of specialized geological AI and surrogate engineering terms.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 rounded-lg border border-slate-900 bg-slate-950 px-3 py-1.5 text-xs text-slate-300">
            <ListFilter className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-semibold hidden sm:inline">Module:</span>
            <select
              id="select-flashcard-module"
              value={selectedSection}
              onChange={(e) => {
                setSelectedSection(e.target.value === 'all' ? 'all' : Number(e.target.value));
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="bg-transparent border-none text-xs text-slate-200 outline-none font-medium cursor-pointer"
            >
              <option value="all">All Modules (1-7)</option>
              <option value="1">Mod 1: Subsurface Guessing</option>
              <option value="2">Mod 2: Six-Second Sim</option>
              <option value="3">Mod 3: Counter-Intuitive Goldmine</option>
              <option value="4">Mod 4: Fourth Paradigm</option>
              <option value="5">Mod 5: Hallucination Cure</option>
              <option value="6">Mod 6: Reality with GANs</option>
              <option value="7">Mod 7: User to Director</option>
            </select>
          </div>

          <div className="flex items-center space-x-2 rounded-lg border border-slate-900 bg-slate-950 px-3 py-1.5 text-xs text-slate-300">
            <Sliders className="h-3.5 w-3.5 text-blue-400" />
            <span className="font-semibold hidden sm:inline">Status:</span>
            <select
              id="select-flashcard-status"
              value={selectedStatus}
              onChange={(e) => {
                setSelectedStatus(e.target.value as any);
                setCurrentIndex(0);
                setIsFlipped(false);
              }}
              className="bg-transparent border-none text-xs text-slate-200 outline-none font-medium cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="unstudied">Unstudied Only</option>
              <option value="learning">Still Learning</option>
              <option value="mastered">Mastered Only</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Flashcard Player */}
      <div className="grid gap-8 md:grid-cols-3">
        {/* Active Card Player Container */}
        <div className="md:col-span-2 flex flex-col items-center justify-center space-y-6">
          {filteredCards.length === 0 ? (
            <div className="text-center py-20 border border-slate-900 bg-slate-950 rounded-2xl w-full p-8 space-y-4">
              <Info className="h-10 w-10 text-slate-700 mx-auto" />
              <p className="text-sm text-slate-400 max-w-sm mx-auto">
                No flashcards match the selected filters. Change filters or reset vocabulary statuses to practice.
              </p>
              <button
                id="btn-reset-vocab-statuses"
                onClick={handleResetDeck}
                className="rounded bg-slate-900 border border-slate-800 px-3 py-1.5 text-xs font-mono font-bold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset All Vocab to Unstudied
              </button>
            </div>
          ) : (
            <div className="w-full max-w-lg space-y-6">
              {/* Card tracker and help label */}
              <div className="flex justify-between items-center text-xs text-slate-400 font-mono">
                <span>Card {currentIndex + 1} of {filteredCards.length}</span>
                <span className="flex items-center space-x-1">
                  <Eye className="h-3 w-3" />
                  <span>Click card to flip</span>
                </span>
              </div>

              {/* 3D Flip Card */}
              <div
                id="flashcard-3d-wrapper"
                onClick={() => setIsFlipped(!isFlipped)}
                className="group relative h-72 w-full cursor-pointer [perspective:1000px]"
              >
                <div
                  className={`relative h-full w-full rounded-2xl border transition-all duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? '[transform:rotateY(180deg)]' : ''
                  } ${
                    activeStatus === 'mastered'
                      ? 'border-emerald-500/30 bg-radial from-emerald-950/20 via-slate-950 to-slate-950 shadow-emerald-950/20 shadow-xl'
                      : activeStatus === 'learning'
                      ? 'border-blue-500/30 bg-radial from-blue-950/20 via-slate-950 to-slate-950 shadow-blue-950/20 shadow-xl'
                      : 'border-slate-800 bg-radial from-slate-900/40 via-slate-950 to-slate-950'
                  }`}
                >
                  {/* Front Side */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden]">
                    <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-500/80 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/30">
                        Module 0{activeCard?.sectionId}
                      </span>
                      <span className={`font-mono text-[9px] px-2 py-0.5 rounded uppercase font-bold tracking-wider ${
                        activeStatus === 'mastered'
                          ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/30'
                          : activeStatus === 'learning'
                          ? 'bg-blue-950/60 text-blue-400 border border-blue-900/30'
                          : 'bg-slate-900 text-slate-400'
                      }`}>
                        {activeStatus}
                      </span>
                    </div>

                    <div className="text-center my-auto space-y-2 px-4">
                      <h3 className="font-sans text-xl font-black tracking-tight text-white md:text-2xl leading-snug">
                        {activeCard?.term}
                      </h3>
                      <p className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                        Click card to view concept
                      </p>
                    </div>

                    <div className="text-right border-t border-slate-900/60 pt-3 text-[10px] text-slate-500 uppercase font-mono">
                      Subsurface Digital Brain Glossary
                    </div>
                  </div>

                  {/* Back Side */}
                  <div className="absolute inset-0 flex flex-col justify-between p-6 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex items-center justify-between border-b border-slate-900/60 pb-2">
                      <span className="font-sans text-[10px] font-bold text-emerald-400 uppercase">
                        Definition & Concept Context
                      </span>
                      <span className="font-mono text-[10px] text-slate-500">
                        Module 0{activeCard?.sectionId}
                      </span>
                    </div>

                    <div className="my-auto space-y-3">
                      <h4 className="font-sans text-sm font-extrabold text-white">
                        {activeCard?.term}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-300 font-medium">
                        {activeCard?.definition}
                      </p>
                    </div>

                    <div className="border-t border-slate-900/60 pt-2 flex items-center justify-between">
                      <span className="text-[9px] font-mono text-slate-500 uppercase">
                        Mastery status: {activeStatus}
                      </span>
                      <span className="text-[10px] text-slate-400 italic">
                        Click to see term
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between gap-4">
                <button
                  id="btn-flashcard-prev"
                  onClick={handlePrev}
                  className="flex items-center justify-center rounded-lg border border-slate-900 bg-slate-950 p-2.5 text-slate-400 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                  title="Previous Card"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <div className="flex flex-1 items-center justify-center gap-2">
                  <button
                    id="btn-flashcard-learning"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange('learning');
                    }}
                    className="flex-1 rounded-lg border border-blue-900/30 bg-blue-950/20 py-2.5 text-xs font-bold text-blue-300 hover:bg-blue-950/40 transition-all cursor-pointer"
                  >
                    Still Learning 🔴
                  </button>
                  <button
                    id="btn-flashcard-mastered"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStatusChange('mastered');
                    }}
                    className="flex-1 rounded-lg border border-emerald-950 bg-emerald-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-950/30 cursor-pointer"
                  >
                    Got It! 🟢
                  </button>
                </div>

                <button
                  id="btn-flashcard-next"
                  onClick={handleNext}
                  className="flex items-center justify-center rounded-lg border border-slate-900 bg-slate-950 p-2.5 text-slate-400 hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
                  title="Next Card"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Dictionary/Vocabulary Bulk Grid Panel */}
        <div id="dictionary-panel" className="rounded-xl border border-slate-900 bg-slate-950 p-5 space-y-4">
          <div className="border-b border-slate-900 pb-2">
            <h3 className="font-sans text-sm font-bold tracking-tight text-slate-200">
              Filtered Vocabulary Index
            </h3>
            <p className="text-[10px] text-slate-500 font-mono mt-0.5">
              Click any term below to load its interactive card
            </p>
          </div>

          <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
            {filteredCards.map((card, idx) => {
              const status = progress.flashcardStatus[card.term] || 'unstudied';
              const isActive = activeCard?.term === card.term;

              return (
                <button
                  id={`dict-btn-${card.term.replace(/\s+/g, '-').toLowerCase()}`}
                  key={card.term}
                  onClick={() => {
                    setCurrentIndex(idx);
                    setIsFlipped(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg border p-2 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-500/40 bg-emerald-950/10 text-white'
                      : 'border-slate-900 bg-slate-950 hover:border-slate-900 text-slate-400'
                  }`}
                >
                  <div className="min-w-0">
                    <h4 className={`text-xs font-bold truncate ${isActive ? 'text-emerald-300' : 'text-slate-300'}`}>
                      {card.term}
                    </h4>
                    <span className="font-mono text-[8px] text-slate-500 uppercase tracking-wider">
                      Module 0{card.sectionId}
                    </span>
                  </div>

                  <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase ${
                    status === 'mastered'
                      ? 'bg-emerald-950/60 text-emerald-400'
                      : status === 'learning'
                      ? 'bg-blue-950/60 text-blue-400'
                      : 'bg-slate-900 text-slate-500'
                  }`}>
                    {status === 'mastered' ? 'Got It' : status === 'learning' ? 'Learn' : 'New'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
