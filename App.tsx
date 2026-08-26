import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  HelpCircle, 
  X,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Header } from './Header';
import { TimelineVisualizer } from './TimelineVisualizer';
import { KidFormulaView } from './KidFormulaView';
import { ExerciseViews } from './ExerciseViews';
import { AnswersModal } from './AnswersModal';
import { SECTIONS_DATA } from './data';
import { SectionData } from './types';
import { isAudioMuted, setAudioMuted } from './speech';

export default function App() {
  const [activeSectionId, setActiveSectionId] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'single' | 'all'>('single');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [isMuted, setIsMuted] = useState<boolean>(() => isAudioMuted());
  const [userAnswers, setUserAnswers] = useState<Record<string, any>>(() => {
    try {
      const saved = localStorage.getItem('pluscuamperfecto_answers');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [isAnswersModalOpen, setIsAnswersModalOpen] = useState(false);

  const handleToggleMute = () => {
    setIsMuted(prev => {
      const next = !prev;
      setAudioMuted(next);
      return next;
    });
  };

  // Save progress to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('pluscuamperfecto_answers', JSON.stringify(userAnswers));
    } catch {
      // ignore
    }
  }, [userAnswers]);

  const handleAnswerChange = (questionId: string, answer: any) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleResetProgress = () => {
    if (window.confirm('Ցանկանո՞ւմ եք զրոյացնել բոլոր պատասխանները:')) {
      setUserAnswers({});
      localStorage.removeItem('pluscuamperfecto_answers');
    }
  };

  // Calculate statistics
  let totalQuestionsCount = 0;
  let solvedQuestionsCount = 0;

  SECTIONS_DATA.forEach((sec) => {
    if (sec.items) {
      totalQuestionsCount += sec.items.length;
      sec.items.forEach((item) => {
        if (userAnswers[item.id] !== undefined && userAnswers[item.id] !== '') {
          solvedQuestionsCount++;
        }
      });
    } else if (sec.matchingPairs) {
      totalQuestionsCount += 1;
      const matches = userAnswers['section-3-matches'] || {};
      if (Object.keys(matches).length >= sec.matchingPairs.length) {
        solvedQuestionsCount++;
      }
    } else if (sec.errorItems) {
      totalQuestionsCount += sec.errorItems.length;
    }
  });

  const percent = totalQuestionsCount > 0 ? Math.round((solvedQuestionsCount / totalQuestionsCount) * 100) : 0;
  const activeSection = SECTIONS_DATA.find((s) => s.id === activeSectionId) || SECTIONS_DATA[0];

  // Helper to check if a section is completed
  const isSectionComplete = (sec: SectionData) => {
    if (sec.items) {
      return sec.items.every((it) => userAnswers[it.id] !== undefined && userAnswers[it.id] !== '');
    }
    if (sec.matchingPairs) {
      const matches = userAnswers['section-3-matches'] || {};
      return Object.keys(matches).length >= sec.matchingPairs.length;
    }
    return false;
  };

  return (
    <div className="flex min-h-screen bg-[#F3F4F6] font-sans text-slate-900 overflow-x-hidden">
      {/* =========================================================================
          LEFT ASIDE SIDEBAR (Geometric Balance Layout)
          ========================================================================= */}
      {/* Mobile Backdrop */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden backdrop-blur-xs"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`w-72 bg-white border-r border-slate-200 flex flex-col shadow-xs shrink-0 fixed inset-y-0 left-0 z-50 transition-transform duration-200 ease-in-out lg:static lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Brand Header */}
        <div className="p-6 border-b border-slate-100 bg-indigo-600 text-white flex items-start justify-between">
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase leading-tight">
              Pretérito<br />Pluscuamperfecto
            </h1>
            <p className="text-xs opacity-90 mt-1 font-medium">
              Վաղակատար անցյալ ժամանակ
            </p>
          </div>
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-white/80 hover:text-white hover:bg-indigo-700 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 py-4 overflow-y-auto">
          <div className="px-4 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-between">
            <span>Առաջընթաց</span>
            <span className="text-indigo-600 font-mono font-black">{solvedQuestionsCount}/{totalQuestionsCount}</span>
          </div>

          <ul className="space-y-0.5">
            {SECTIONS_DATA.map((sec) => {
              const isActive = activeSectionId === sec.id;
              const formattedNum = sec.id < 10 ? `0${sec.id}` : `${sec.id}`;
              const completed = isSectionComplete(sec);

              return (
                <li key={sec.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSectionId(sec.id);
                      setMobileSidebarOpen(false);
                      if (viewMode === 'all') {
                        const el = document.getElementById(`section-${sec.id}`);
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className={`w-full px-4 py-2.5 flex items-center gap-3 text-left transition-colors ${
                      isActive
                        ? 'bg-slate-50 border-r-4 border-indigo-600 text-indigo-700 font-semibold'
                        : 'text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 flex items-center justify-center rounded-full text-xs font-bold shrink-0 ${
                        isActive
                          ? 'bg-indigo-100 text-indigo-700'
                          : completed
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {completed ? '✓' : formattedNum}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="text-sm truncate font-medium">
                        {sec.titleEs.replace(/^\d+\.\s*/, '')}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate">
                        {sec.titleHy}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Sidebar Footer with Level and Progress */}
        <div className="p-5 bg-slate-50 mt-auto border-t border-slate-200 space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-2 flex-1 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${percent}%` }}
              />
            </div>
            <span className="text-xs font-bold text-slate-600 font-mono">{percent}%</span>
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-400 uppercase font-bold tracking-tight">
            <span>Nivel: Principiante</span>
            <span>Մակարդակ: Սկսնակ</span>
          </div>

          <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setIsAnswersModalOpen(true)}
              className="flex-1 py-1.5 px-2 bg-white hover:bg-indigo-50 text-indigo-700 border border-slate-200 hover:border-indigo-200 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Պատասխաններ</span>
            </button>

            <button
              type="button"
              onClick={handleToggleMute}
              className={`py-1.5 px-2 border rounded-lg text-xs font-bold transition flex items-center gap-1 ${
                isMuted
                  ? 'bg-rose-50 border-rose-200 text-rose-700 hover:bg-rose-100'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
              title={isMuted ? 'Ձայնն անջատված է (Սեղմեք միացնելու համար)' : 'Ձայնը միացված է (Սեղմեք անջատելու համար)'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-600" /> : <Volume2 className="w-3.5 h-3.5 text-indigo-600" />}
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSectionId(11);
                setMobileSidebarOpen(false);
              }}
              className="py-1.5 px-2.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-lg text-xs font-bold transition flex items-center gap-1"
              title="Պարզ սխեմա երեխաների համար"
            >
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              <span>11</span>
            </button>
          </div>
        </div>
      </aside>

      {/* =========================================================================
          MAIN WORKSPACE
          ========================================================================= */}
      <main className="flex-1 flex flex-col min-w-0 min-h-screen">
        {/* Top Header Bar */}
        <Header
          solvedCount={solvedQuestionsCount}
          totalQuestions={totalQuestionsCount}
          onResetProgress={handleResetProgress}
          onOpenAnswersModal={() => setIsAnswersModalOpen(true)}
          activeSectionNumber={activeSection.id}
          activeSectionTitle={activeSection.titleHy}
          activeSectionSubtitle={activeSection.shortDescHy}
          onToggleMobileSidebar={() => setMobileSidebarOpen(true)}
          viewMode={viewMode}
          onToggleViewMode={setViewMode}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />

        {/* Content Body */}
        <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto space-y-6">
          
          {/* Theory / Concept Intro Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-100 font-mono">
                    Քերականական Կանոն • Regla de Oro
                  </span>
                  <span className="text-xs text-slate-400 font-medium hidden sm:inline">
                    1-ին գործողություն (ավելի վաղ) = había + participio
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 tracking-tight">
                  Ինչպե՞ս կազմել և հասկանալ Pluscuamperfecto-ն
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
                  Երբ անցյալում ունենք <strong>2 գործողություն</strong>, այն գործողությունը, որը եղել է <strong>ավելի շուտ</strong>, դրվում է <strong>Pluscuamperfecto (había + participio)</strong>, իսկ երկրորդը՝ <strong>Indefinido</strong>:
                </p>
              </div>

              {/* Quick Jump Action */}
              <div className="shrink-0 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSectionId(11);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-xs shadow-xs flex items-center gap-1.5 transition"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Պարզ սխեմա (11)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Timeline Visualizer */}
          <TimelineVisualizer />

          {/* Single Step View vs All Continuous View */}
          {viewMode === 'single' ? (
            <div className="space-y-6">
              {/* Section Header Card */}
              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                <div className="bg-slate-50 px-6 py-3.5 border-b border-slate-200 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
                    ԲԱԺԻՆ {activeSection.id} / 11 • {activeSection.slug.toUpperCase()}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    Pluscuamperfecto
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="space-y-1">
                      <h3 className="text-lg sm:text-xl font-bold text-slate-900">
                        {activeSection.titleHy}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {activeSection.shortDescHy}
                      </p>
                    </div>

                    {/* Quick Step Buttons */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={activeSectionId <= 1}
                        onClick={() => setActiveSectionId((prev) => Math.max(1, prev - 1))}
                        className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none transition"
                        title="Նախորդ"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-bold font-mono text-slate-700 px-2">
                        {activeSection.id < 10 ? `0${activeSection.id}` : activeSection.id} / 11
                      </span>
                      <button
                        type="button"
                        disabled={activeSectionId >= 11}
                        onClick={() => setActiveSectionId((prev) => Math.min(11, prev + 1))}
                        className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none transition"
                        title="Հաջորդ"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Rule Tip Banner */}
                  {activeSection.ruleTipHy && (
                    <div className="mt-3.5 p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-indigo-950 flex items-start gap-2.5">
                      <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">{activeSection.ruleTipHy}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Render Selected View */}
              {activeSection.id === 11 ? (
                <KidFormulaView />
              ) : (
                <ExerciseViews
                  section={activeSection}
                  userAnswers={userAnswers}
                  onAnswerChange={handleAnswerChange}
                />
              )}

              {/* Quick Grammar Reference strip */}
              <div className="py-4 border-t border-slate-200 flex flex-wrap justify-center gap-4 sm:gap-8">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Yo</span>
                  <span className="text-xs font-mono font-bold text-indigo-600">había</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Tú</span>
                  <span className="text-xs font-mono font-bold text-indigo-600">habías</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Él / Ella</span>
                  <span className="text-xs font-mono font-bold text-indigo-600">había</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Nosotros</span>
                  <span className="text-xs font-mono font-bold text-indigo-600">habíamos</span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Ellos</span>
                  <span className="text-xs font-mono font-bold text-indigo-600">habían</span>
                </div>
              </div>
            </div>
          ) : (
            /* All Exercises Continuous View */
            <div className="space-y-8">
              {SECTIONS_DATA.map((sec) => (
                <div key={sec.id} id={`section-${sec.id}`} className="space-y-4 pt-2">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-black bg-indigo-600 text-white font-mono">
                        {sec.id < 10 ? `0${sec.id}` : sec.id}
                      </span>
                      <h3 className="font-bold text-slate-900 text-base sm:text-lg">
                        {sec.titleHy}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600">
                      {sec.shortDescHy}
                    </p>
                    {sec.ruleTipHy && (
                      <p className="mt-2 text-xs text-indigo-900 bg-indigo-50 p-2.5 rounded-lg border border-indigo-100">
                        💡 {sec.ruleTipHy}
                      </p>
                    )}
                  </div>

                  {sec.id === 11 ? (
                    <KidFormulaView />
                  ) : (
                    <ExerciseViews
                      section={sec}
                      userAnswers={userAnswers}
                      onAnswerChange={handleAnswerChange}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* =========================================================================
            BOTTOM FOOTER TOOLBAR (Single View Navigation)
            ========================================================================= */}
        {viewMode === 'single' && (
          <footer className="h-20 bg-white border-t border-slate-200 px-4 sm:px-8 flex items-center justify-between sticky bottom-0 z-20 shadow-lg">
            <div className="flex gap-3">
              <button
                type="button"
                disabled={activeSectionId <= 1}
                onClick={() => {
                  setActiveSectionId((prev) => Math.max(1, prev - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 sm:px-6 py-2.5 border border-slate-300 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-30 disabled:pointer-events-none transition"
              >
                Anterior / Նախորդ
              </button>
            </div>

            <div className="flex items-center gap-4 sm:gap-6">
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase leading-none mb-1 underline decoration-indigo-300 decoration-2">
                  Pista / Հուշում
                </span>
                <p className="text-xs text-slate-600 font-medium">
                  {activeSection.id <= 5 ? 'Առաջին գործողությունը → había + participio' : 'Ուշադրություն դարձրու դերանվանը'}
                </p>
              </div>

              <button
                type="button"
                disabled={activeSectionId >= 11}
                onClick={() => {
                  setActiveSectionId((prev) => Math.min(11, prev + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 sm:px-10 py-3 bg-indigo-600 text-white rounded-lg text-xs sm:text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transform transition-transform active:scale-95 disabled:opacity-30 disabled:pointer-events-none flex items-center gap-2"
              >
                <span>Siguiente / Հաջորդը</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </footer>
        )}
      </main>

      {/* Answers Key Modal */}
      <AnswersModal
        isOpen={isAnswersModalOpen}
        onClose={() => setIsAnswersModalOpen(false)}
      />
    </div>
  );
}
