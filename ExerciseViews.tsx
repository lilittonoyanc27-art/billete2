import React, { useState } from 'react';
import { 
  Volume2, 
  Check, 
  X, 
  HelpCircle, 
  Sparkles, 
  ArrowRight, 
  Eye, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  Lightbulb
} from 'lucide-react';
import { SectionData, ExerciseItem, ErrorFindingItem } from './types';
import { playSpanishAudio } from './speech';

interface ExerciseViewsProps {
  section: SectionData;
  userAnswers: Record<string, any>;
  onAnswerChange: (questionId: string, answer: any) => void;
}

export const ExerciseViews: React.FC<ExerciseViewsProps> = ({
  section,
  userAnswers,
  onAnswerChange,
}) => {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // Matching pair state for section 3
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);

  const handleAudio = (id: string, text?: string) => {
    if (!text) return;
    setSpeakingId(id);
    playSpanishAudio(text, () => setSpeakingId(null));
  };

  const toggleHint = (id: string) => {
    setRevealedHints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSolution = (id: string) => {
    setRevealedSolutions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Section 3: Matching logic
  const handleMatchingClickLeft = (leftId: string) => {
    setSelectedLeft(leftId);
  };

  const handleMatchingClickRight = (rightId: string) => {
    if (!selectedLeft) return;
    const currentMatches = userAnswers['section-3-matches'] || {};
    onAnswerChange('section-3-matches', {
      ...currentMatches,
      [selectedLeft]: rightId,
    });
    setSelectedLeft(null);
  };

  const handleUnmatch = (leftId: string) => {
    const currentMatches = { ...(userAnswers['section-3-matches'] || {}) };
    delete currentMatches[leftId];
    onAnswerChange('section-3-matches', currentMatches);
  };

  // Helper to format Spanish text with highlighted blanks
  const renderFormattedQuestion = (text: string) => {
    if (text.includes('______') || text.includes('___')) {
      const parts = text.split(/(______+|___+)/);
      return (
        <span>
          {parts.map((p, i) => {
            if (p.startsWith('_')) {
              return (
                <span
                  key={i}
                  className="px-3 sm:px-4 py-0.5 sm:py-1 bg-indigo-50 border-b-2 border-indigo-500 text-indigo-700 font-bold mx-1 inline-block"
                >
                  {p}
                </span>
              );
            }
            return <span key={i}>{p}</span>;
          })}
        </span>
      );
    }
    return text;
  };

  /* =========================================================================
     1. MULTIPLE CHOICE SECTIONS (1, 2, 4, 6, 7)
     ========================================================================= */
  if (
    section.type === 'haber_form' ||
    section.type === 'participio' ||
    section.type === 'first_action' ||
    section.type === 'real_situations' ||
    section.type === 'habias_answers'
  ) {
    return (
      <div className="space-y-6">
        {section.items?.map((item) => {
          const selectedOption = userAnswers[item.id];
          const isAnswered = selectedOption !== undefined;
          const isCorrect = isAnswered && selectedOption === item.correctAnswer;
          const showSol = revealedSolutions[item.id];

          return (
            <div
              key={item.id}
              className={`w-full bg-white rounded-2xl shadow-sm border overflow-hidden transition-all ${
                isAnswered
                  ? isCorrect
                    ? 'border-emerald-300 ring-1 ring-emerald-400/20'
                    : 'border-rose-300 ring-1 ring-rose-400/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Question Top Header Bar */}
              <div className="bg-slate-50 px-6 sm:px-8 py-3.5 border-b border-slate-200 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
                  Հարց {item.number} de {section.items?.length || 5}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-slate-400">
                    Pluscuamperfecto
                  </span>
                  {item.audioText && (
                    <button
                      type="button"
                      onClick={() => handleAudio(item.id, item.audioText)}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 transition"
                      title="Լսել արտասանությունը"
                    >
                      <Volume2 className={`w-3.5 h-3.5 ${speakingId === item.id ? 'text-indigo-600 animate-pulse' : ''}`} />
                    </button>
                  )}
                </div>
              </div>

              {/* Central Question Display */}
              <div className="p-6 sm:p-8 text-center space-y-2">
                {item.contextEs && (
                  <div className="inline-block mb-2 px-3 py-1 bg-slate-100/80 rounded-md border border-slate-200 text-xs font-medium text-slate-700">
                    <span className="text-indigo-700 font-bold">Կոնտեքստ՝ </span>
                    <span>{item.contextEs}</span>
                    {item.contextHy && (
                      <span className="text-slate-500 block sm:inline sm:ml-2">({item.contextHy})</span>
                    )}
                  </div>
                )}

                <h3 className="text-xl sm:text-2xl lg:text-3xl font-light text-slate-800 leading-snug">
                  {renderFormattedQuestion(item.questionEs)}
                </h3>

                <p className="text-slate-500 text-sm sm:text-base italic">
                  {item.questionHy}
                </p>
              </div>

              {/* Options Grid (Geometric Balance Style) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 p-5 sm:p-8 bg-slate-50 border-t border-slate-200">
                {item.options?.map((opt) => {
                  const isThisSelected = selectedOption === opt.id;
                  const isThisCorrect = opt.id === item.correctAnswer;

                  let cardStyle = 'bg-white border-2 border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50 text-slate-700';
                  let circleStyle = 'border-2 border-slate-300 group-hover:border-indigo-500';

                  if (isAnswered) {
                    if (isThisSelected) {
                      if (isCorrect) {
                        cardStyle = 'bg-emerald-500 border-2 border-emerald-600 text-white shadow-sm';
                        circleStyle = 'bg-white border-white text-emerald-600 font-bold';
                      } else {
                        cardStyle = 'bg-rose-500 border-2 border-rose-600 text-white shadow-sm';
                        circleStyle = 'bg-white border-white text-rose-600 font-bold';
                      }
                    } else if (isThisCorrect && (showSol || !isCorrect)) {
                      cardStyle = 'bg-emerald-50 border-2 border-emerald-400 text-emerald-900 font-semibold';
                      circleStyle = 'border-2 border-emerald-500 bg-emerald-500 text-white';
                    } else {
                      cardStyle = 'bg-white border-2 border-slate-200 text-slate-400 opacity-60';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onAnswerChange(item.id, opt.id)}
                      className={`p-4 sm:p-5 rounded-xl transition-all group flex items-center justify-between text-left cursor-pointer ${cardStyle}`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-base sm:text-lg font-bold font-mono">
                          {opt.id})
                        </span>
                        <div>
                          <span className="text-base sm:text-lg font-semibold block">
                            {opt.text}
                          </span>
                          {opt.translationHy && (
                            <span className="text-xs opacity-90 block mt-0.5">
                              {opt.translationHy}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Circle Indicator */}
                      <span className={`w-6 h-6 rounded-full transition-colors flex items-center justify-center shrink-0 ${circleStyle}`}>
                        {isAnswered && isThisSelected ? (
                          isCorrect ? <Check className="w-3.5 h-3.5" /> : <X className="w-3.5 h-3.5" />
                        ) : null}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Feedback & Explanation */}
              {isAnswered && (
                <div className={`p-4 sm:p-5 border-t text-xs sm:text-sm ${
                  isCorrect
                    ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50/90 border-rose-200 text-rose-950'
                }`}>
                  <div className="flex items-start gap-2.5 max-w-2xl mx-auto">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <p className="font-bold">
                        {isCorrect ? '✅ Ճիշտ է / ¡Correcto!' : '❌ Սխալ է / Incorrecto'}
                      </p>
                      <p className="text-slate-700">{item.explanationHy}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  /* =========================================================================
     2. SECTION 3: MATCHING PAIRS (Միացրու երկու մասերը)
     ========================================================================= */
  if (section.type === 'matching') {
    const pairs = section.matchingPairs || [];
    const currentMatches: Record<string, string> = userAnswers['section-3-matches'] || {};
    const totalPairs = pairs.length;
    const answeredCount = Object.keys(currentMatches).length;
    const correctCount = pairs.filter(p => currentMatches[p.leftId] === p.correctMatch).length;
    const isAllMatched = answeredCount === totalPairs;

    const rightItems = pairs.map(p => ({
      id: p.rightId,
      textEs: p.rightTextEs,
      textHy: p.rightTextHy,
    }));

    return (
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm space-y-0">
        <div className="bg-slate-50 px-6 sm:px-8 py-3.5 border-b border-slate-200 flex justify-between items-center">
          <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
            Conexión de Frases (Մասերի միացում)
          </span>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => onAnswerChange('section-3-matches', {})}
              className="text-xs font-semibold text-rose-600 hover:text-rose-700 flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Վերսկսել</span>
            </button>
          )}
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="font-bold text-slate-800 text-sm sm:text-base">
              Սեղմիր ձախ մասի վրա (1-4), ապա ընտրիր համապատասխան աջ մասը (a-d):
            </h3>
          </div>

          {/* Status Score */}
          {isAllMatched && (
            <div className={`p-4 rounded-xl border flex items-center gap-3 ${
              correctCount === totalPairs
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}>
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-bold">Արդյունք՝ {correctCount} / {totalPairs} ճիշտ։ </span>
                {correctCount === totalPairs
                  ? 'Հիանալի է, բոլոր զույգերը ճիշտ են միացված!'
                  : 'Որոշ զույգեր սխալ են, կարող ես վերամիացնել:'}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left Column */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                1. Սկիզբ (Cuando...)
              </span>
              {pairs.map((p) => {
                const matchedRightId = currentMatches[p.leftId];
                const isSelected = selectedLeft === p.leftId;
                const isCorrect = matchedRightId === p.correctMatch;

                let cardStyle = 'bg-white border-2 border-slate-200 hover:border-indigo-400';
                if (isSelected) {
                  cardStyle = 'bg-indigo-50 border-2 border-indigo-600 ring-2 ring-indigo-400/20';
                } else if (matchedRightId) {
                  cardStyle = isCorrect
                    ? 'bg-emerald-50/80 border-2 border-emerald-400'
                    : 'bg-rose-50/80 border-2 border-rose-400';
                }

                return (
                  <div
                    key={p.leftId}
                    onClick={() => handleMatchingClickLeft(p.leftId)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${cardStyle}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-slate-900 text-sm sm:text-base">
                          {p.leftTextEs}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {p.leftTextHy}
                        </p>
                      </div>
                      {matchedRightId && (
                        <span className="text-xs font-mono font-bold px-2 py-0.5 bg-indigo-600 text-white rounded-md shrink-0">
                          → {matchedRightId}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Column */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block font-mono">
                2. Շարունակություն (...ya había...)
              </span>
              {rightItems.map((r) => {
                const matchedLeftId = Object.keys(currentMatches).find(
                  (k) => currentMatches[k] === r.id
                );

                return (
                  <div
                    key={r.id}
                    onClick={() => handleMatchingClickRight(r.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                      matchedLeftId
                        ? 'bg-slate-100/70 border-slate-200 text-slate-600'
                        : selectedLeft
                        ? 'bg-indigo-50/50 border-indigo-300 hover:bg-indigo-100/60'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-bold text-slate-900 text-sm sm:text-base">
                          {r.textEs}
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {r.textHy}
                        </p>
                      </div>
                      {matchedLeftId && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleUnmatch(matchedLeftId);
                          }}
                          className="text-xs text-rose-500 hover:text-rose-700 p-1 hover:bg-rose-50 rounded"
                          title="Չեղարկել"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     3. SECTION 5: SENTENCE BUILDER / FILL BLANKS
     ========================================================================= */
  if (section.type === 'sentence_builder') {
    return (
      <div className="space-y-6">
        {section.items?.map((item) => {
          const userVal = (userAnswers[item.id] || '').trim();
          const cleanUser = userVal.toLowerCase().replace(/[.,!?:;]/g, '').trim();
          const isAnswered = userVal.length > 0;
          
          const isCorrect = item.sampleAnswers?.some(sa => {
            const cleanSample = sa.toLowerCase().replace(/[.,!?:;]/g, '').trim();
            return cleanUser === cleanSample || cleanUser.includes(cleanSample);
          });

          const showHint = revealedHints[item.id];
          const showSol = revealedSolutions[item.id];

          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border overflow-hidden transition-all shadow-sm ${
                isAnswered
                  ? isCorrect
                    ? 'border-emerald-300 ring-1 ring-emerald-400/20'
                    : 'border-amber-300 ring-1 ring-amber-400/20'
                  : 'border-slate-200'
              }`}
            >
              {/* Card Header */}
              <div className="bg-slate-50 px-6 sm:px-8 py-3.5 border-b border-slate-200 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
                  Նախադասություն {item.number} de {section.items?.length || 5}
                </span>
                {item.audioText && (
                  <button
                    type="button"
                    onClick={() => handleAudio(item.id, item.audioText)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 transition"
                    title="Լսել արտասանությունը"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                {/* Events Context */}
                <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-xl text-xs sm:text-sm font-medium text-slate-800">
                  <span className="font-bold text-indigo-700">Իրադարձություններ՝ </span>
                  <span className="font-mono">{item.contextEs}</span>
                  {item.contextHy && (
                    <span className="block text-slate-500 font-normal mt-0.5">{item.contextHy}</span>
                  )}
                </div>

                <div className="text-center py-2">
                  <h3 className="text-xl sm:text-2xl font-light text-slate-800">
                    {renderFormattedQuestion(item.questionEs)}
                  </h3>
                  <p className="text-slate-500 text-sm mt-1 italic">
                    {item.questionHy}
                  </p>
                </div>

                {/* Input with Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch gap-2.5">
                  <input
                    type="text"
                    value={userAnswers[item.id] || ''}
                    onChange={(e) => onAnswerChange(item.id, e.target.value)}
                    placeholder="Օրինակ՝ había terminado los deberes"
                    className="grow px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-hidden font-mono text-sm bg-slate-50 focus:bg-white transition"
                  />

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleHint(item.id)}
                      className="px-3.5 py-3 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-1.5 transition"
                    >
                      <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
                      <span>Հուշում</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSolution(item.id)}
                      className="px-3.5 py-3 text-xs font-bold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 flex items-center gap-1.5 transition"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Պատասխան</span>
                    </button>
                  </div>
                </div>

                {/* Quick Word chips */}
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] font-semibold text-slate-400 mr-1">Արագ լրացնել՝</span>
                  {['había', 'habías', 'habíamos', 'habían', item.correctAnswer.split(' ').slice(1).join(' ')].filter(Boolean).map((chip, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        const current = (userAnswers[item.id] || '').trim();
                        const newVal = current ? `${current} ${chip}` : chip;
                        onAnswerChange(item.id, newVal);
                      }}
                      className="px-2.5 py-1 bg-white hover:bg-indigo-50 hover:border-indigo-300 text-slate-700 text-xs font-mono rounded-lg border border-slate-200 transition"
                    >
                      + {chip}
                    </button>
                  ))}
                </div>

                {/* Hint Box */}
                {showHint && item.hint && (
                  <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>{item.hint}</span>
                  </div>
                )}

                {/* Solution Box */}
                {(showSol || (isAnswered && isCorrect)) && (
                  <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs sm:text-sm text-emerald-950 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold font-mono text-sm">{item.correctAnswer}</span>
                      <p className="text-slate-600 mt-0.5">{item.explanationHy}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  /* =========================================================================
     4. SECTION 8 & 9: OPEN-ENDED PRACTICE
     ========================================================================= */
  if (section.type === 'self_answers' || section.type === 'finish_situation') {
    return (
      <div className="space-y-6">
        {section.items?.map((item) => {
          const userVal = userAnswers[item.id] || '';
          const showSol = revealedSolutions[item.id];

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm space-y-0"
            >
              <div className="bg-slate-50 px-6 sm:px-8 py-3.5 border-b border-slate-200 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
                  Իրավիճակ {item.number}
                </span>
                {item.audioText && (
                  <button
                    type="button"
                    onClick={() => handleAudio(item.id, item.audioText)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 text-slate-600 hover:text-indigo-700 transition"
                    title="Լսել"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-800">
                    {item.questionEs}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {item.questionHy}
                  </p>
                </div>

                {/* Starter chips */}
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-xs text-slate-400 font-semibold self-center mr-1">Սկսիր՝</span>
                  {(section.type === 'self_answers'
                    ? ['Sí, ya había...', 'No, todavía no había...', 'No, nunca había...']
                    : ['ya había...', 'ya habíamos...', 'ya habían...']
                  ).map((starter, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => {
                        const cleanStarter = starter.replace('...', ' ');
                        onAnswerChange(item.id, cleanStarter);
                      }}
                      className="px-2.5 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg border border-indigo-100 text-xs font-mono font-medium transition"
                    >
                      {starter}
                    </button>
                  ))}
                </div>

                {/* Custom Input */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="text"
                    value={userVal}
                    onChange={(e) => onAnswerChange(item.id, e.target.value)}
                    placeholder="Գրիր քո պատասխանը իսպաներենով..."
                    className="grow px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-indigo-500 focus:outline-hidden font-mono text-sm bg-slate-50 focus:bg-white transition"
                  />

                  <button
                    type="button"
                    onClick={() => toggleSolution(item.id)}
                    className="px-4 py-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-xl border border-indigo-200 text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 transition"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Օրինակ պատասխաններ</span>
                  </button>
                </div>

                {/* Sample Answers Box */}
                {showSol && (
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-2.5 text-xs">
                    <p className="font-bold text-slate-700 uppercase tracking-wider">
                      💡 Օրինակելի տարբերակներ:
                    </p>
                    <div className="space-y-1.5">
                      {item.sampleAnswers?.map((sa, saIdx) => (
                        <div
                          key={saIdx}
                          onClick={() => handleAudio(`${item.id}-sa-${saIdx}`, sa)}
                          className="flex items-center justify-between p-2.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 cursor-pointer group"
                        >
                          <span className="font-mono text-slate-800 font-semibold">{sa}</span>
                          <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
                        </div>
                      ))}
                    </div>
                    <p className="text-slate-500 pt-1.5 border-t border-slate-200">{item.explanationHy}</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  /* =========================================================================
     5. SECTION 10: FIND THE ERROR
     ========================================================================= */
  if (section.type === 'find_error') {
    return (
      <div className="space-y-6">
        {section.errorItems?.map((err) => {
          const isRevealed = revealedSolutions[err.id];
          const isCorrectSentence = err.isAlreadyCorrect;

          return (
            <div
              key={err.id}
              className={`bg-white rounded-2xl border overflow-hidden shadow-sm transition-all ${
                isRevealed
                  ? isCorrectSentence
                    ? 'border-emerald-300 ring-1 ring-emerald-400/20'
                    : 'border-amber-300 ring-1 ring-amber-400/20'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="bg-slate-50 px-6 sm:px-8 py-3.5 border-b border-slate-200 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest font-mono">
                  Առաջադրանք {err.number}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleAudio(err.id, err.correctedSentence)}
                    className="p-1.5 rounded-lg bg-white border border-slate-200 hover:border-indigo-300 text-slate-600 transition"
                    title="Լսել ճիշտ տարբերակը"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleSolution(err.id)}
                    className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-xs transition"
                  >
                    {isRevealed ? 'Թաքցնել' : 'Ստուգել'}
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3">
                <div>
                  <p className="text-lg sm:text-xl font-bold text-slate-900 font-mono">
                    {err.originalSentence}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                    {err.translationHy}
                  </p>
                </div>

                {/* Reveal Section */}
                {isRevealed && (
                  <div className={`p-4 rounded-xl border text-xs sm:text-sm ${
                    isCorrectSentence
                      ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950'
                      : 'bg-amber-50/90 border-amber-200 text-amber-950'
                  }`}>
                    <div className="space-y-2.5">
                      {isCorrectSentence ? (
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                          <p className="font-bold text-emerald-800">
                            ✨ Այս նախադասությունը ԼԻՈՎԻՆ ՃԻՇՏ Է: (habíamos visto)
                          </p>
                        </div>
                      ) : (
                        <div className="flex flex-wrap items-center gap-3">
                          <div className="p-2 bg-rose-100 text-rose-800 rounded-lg font-mono font-bold line-through">
                            {err.wrongPart}
                          </div>
                          <ArrowRight className="w-4 h-4 text-slate-400" />
                          <div className="p-2 bg-emerald-100 text-emerald-800 rounded-lg font-mono font-bold">
                            {err.correctPart}
                          </div>
                        </div>
                      )}

                      <div className="pt-2 border-t border-slate-200/60">
                        <p className="font-bold text-slate-900 font-mono text-sm">
                          Ճիշտ նախադասություն՝ «{err.correctedSentence}»
                        </p>
                        <p className="text-slate-700 mt-1">{err.explanationHy}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return null;
};
