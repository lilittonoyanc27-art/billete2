import React from 'react';
import { BookOpen, RotateCcw, Menu, Volume2, VolumeX } from 'lucide-react';

interface HeaderProps {
  solvedCount: number;
  totalQuestions: number;
  onResetProgress: () => void;
  onOpenAnswersModal: () => void;
  activeSectionNumber?: number;
  activeSectionTitle?: string;
  activeSectionSubtitle?: string;
  onToggleMobileSidebar?: () => void;
  viewMode: 'single' | 'all';
  onToggleViewMode: (mode: 'single' | 'all') => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  solvedCount,
  totalQuestions,
  onResetProgress,
  onOpenAnswersModal,
  activeSectionNumber = 1,
  activeSectionTitle = '',
  activeSectionSubtitle = '',
  onToggleMobileSidebar,
  viewMode,
  onToggleViewMode,
  isMuted,
  onToggleMute,
}) => {
  const formattedNumber = activeSectionNumber < 10 ? `0${activeSectionNumber}` : `${activeSectionNumber}`;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky top-0 z-30">
      {/* Left: Active Section breadcrumb info + Mobile Menu toggle */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        {onToggleMobileSidebar && (
          <button
            type="button"
            onClick={onToggleMobileSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition"
            aria-label="Բացել մենյուն"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-xs sm:text-sm font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100 font-mono shrink-0">
            {formattedNumber}
          </span>
          <h2 className="text-xs sm:text-sm font-bold text-slate-800 uppercase tracking-wide truncate max-w-[200px] sm:max-w-xs md:max-w-md">
            {activeSectionTitle}
          </h2>
        </div>

        {activeSectionSubtitle && (
          <>
            <span className="text-slate-300 hidden md:inline">|</span>
            <p className="text-xs font-medium text-slate-500 italic hidden md:inline truncate max-w-sm">
              {activeSectionSubtitle}
            </p>
          </>
        )}
      </div>

      {/* Right: View Mode & Actions */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* View Mode */}
        <div className="flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-xs font-semibold">
          <button
            type="button"
            onClick={() => onToggleViewMode('single')}
            className={`px-2.5 py-1 rounded-md transition ${
              viewMode === 'single'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Քայլ առ քայլ
          </button>
          <button
            type="button"
            onClick={() => onToggleViewMode('all')}
            className={`px-2.5 py-1 rounded-md transition ${
              viewMode === 'all'
                ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Բոլորը (1-11)
          </button>
        </div>

        {/* Global Sound Toggle Button */}
        <button
          type="button"
          onClick={onToggleMute}
          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-md border text-xs font-semibold transition ${
            isMuted
              ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-indigo-600'
          }`}
          title={isMuted ? 'Ձայնն անջատված է (Սեղմեք միացնելու համար)' : 'Ձայնը միացված է (Սեղմեք անջատելու համար)'}
          aria-label={isMuted ? 'Միացնել ձայնը' : 'Անջատել ձայնը'}
        >
          {isMuted ? (
            <>
              <VolumeX className="w-4 h-4 text-rose-600 shrink-0" />
              <span className="hidden sm:inline">Ձայնն անջատված է</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-indigo-600 shrink-0" />
              <span className="hidden sm:inline">Ձայն</span>
            </>
          )}
        </button>

        {/* Answers button */}
        <button
          type="button"
          onClick={onOpenAnswersModal}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition"
          title="Բոլոր պատասխանները"
        >
          <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
          <span className="hidden sm:inline">Պատասխաններ</span>
        </button>

        {/* Reset */}
        <button
          type="button"
          onClick={onResetProgress}
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition"
          title="Վերսկսել առաջընթացը"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </header>
  );
};
