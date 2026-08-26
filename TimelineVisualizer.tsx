import React, { useState } from 'react';
import { Volume2, ArrowRight, Clock } from 'lucide-react';
import { playSpanishAudio } from './speech';

const TIMELINE_EXAMPLES = [
  {
    title: 'Օրինակ 1: Ճաշել / Տուն հասնել',
    sentenceEs: 'Cuando llegué a casa, Pedro ya había comido.',
    sentenceHy: 'Երբ ես տուն հասա, Պեդրոն արդեն կերել էր։',
    action1Es: 'Pedro había comido',
    action1Hy: 'Պեդրոն կերել էր (1-ին գործողություն)',
    action2Es: 'Yo llegué a casa',
    action2Hy: 'Ես տուն հասա (2-րդ գործողություն)',
  },
  {
    title: 'Օրինակ 2: Տոմսեր գնել / Ֆիլմը սկսվել',
    sentenceEs: 'Cuando empezó la película, nosotros ya habíamos comprado las entradas.',
    sentenceHy: 'Երբ ֆիլմը սկսվեց, մենք արդեն գնել էինք տոմսերը։',
    action1Es: 'Nosotros habíamos comprado las entradas',
    action1Hy: 'Մենք տոմսերը գնել էինք (1-ին գործողություն)',
    action2Es: 'La película empezó',
    action2Hy: 'Ֆիլմը սկսվեց (2-րդ գործողություն)',
  },
  {
    title: 'Օրինակ 3: Տնից դուրս գալ / Զանգել',
    sentenceEs: 'Cuando Pedro llamó, Carlos ya había salido de casa.',
    sentenceHy: 'Երբ Պեդրոն զանգեց, Կառլոսն արդեն դուրս էր եկել տնից։',
    action1Es: 'Carlos había salido de casa',
    action1Hy: 'Կառլոսը տնից դուրս էր եկել (1-ին գործողություն)',
    action2Es: 'Pedro llamó',
    action2Hy: 'Պեդրոն զանգեց (2-րդ գործողություն)',
  },
];

export const TimelineVisualizer: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [speaking, setSpeaking] = useState(false);

  const current = TIMELINE_EXAMPLES[selectedIdx];

  const handleAudio = (text: string) => {
    setSpeaking(true);
    playSpanishAudio(text, () => setSpeaking(false));
  };

  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-slate-200 relative overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <span>Ժամանակային գիծ</span>
              <span className="text-xs px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-100 rounded-md font-mono font-medium">
                Línea de tiempo
              </span>
            </h2>
            <p className="text-xs text-slate-500">
              Ինչպե՞ս է աշխատում Վաղակատար անցյալը (Pluscuamperfecto)
            </p>
          </div>
        </div>

        {/* Example Switcher */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs">
          {TIMELINE_EXAMPLES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedIdx(i)}
              className={`px-3 py-1.5 rounded-lg transition-all font-medium ${
                selectedIdx === i
                  ? 'bg-white text-indigo-700 font-bold shadow-xs border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Օրինակ {i + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Current sentence card */}
      <div className="bg-slate-50 rounded-xl p-5 border border-slate-200 mb-6">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <p className="text-base sm:text-lg font-bold text-indigo-900 flex items-center gap-2">
              <span>«{current.sentenceEs}»</span>
            </p>
            <p className="text-sm text-slate-700 font-medium">
              {current.sentenceHy}
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleAudio(current.sentenceEs)}
            className="shrink-0 p-2.5 rounded-xl bg-white hover:bg-indigo-50 text-indigo-700 border border-slate-200 transition flex items-center gap-1.5 text-xs font-semibold shadow-2xs"
            title="Լսել իսպաներեն արտասանությունը"
          >
            <Volume2 className={`w-4 h-4 ${speaking ? 'animate-pulse text-indigo-600' : ''}`} />
            <span className="hidden sm:inline">Լսել</span>
          </button>
        </div>
      </div>

      {/* Visual Timeline Bar */}
      <div className="pt-2 pb-2">
        {/* Timeline Line */}
        <div className="relative flex items-center justify-between mb-4 px-4 sm:px-8">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-1 bg-slate-200 rounded-full" />
          
          {/* Node 1: Action 1 (Earliest past) */}
          <div className="relative flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center ring-4 ring-indigo-100 z-10 shadow-xs text-xs font-mono">
              1
            </div>
            <span className="text-[11px] font-bold text-indigo-700 mt-2 uppercase tracking-wider font-mono">
              Ավելի վաղ (Antes)
            </span>
          </div>

          {/* Arrow */}
          <div className="relative z-10 bg-white px-2.5 py-1 rounded-full border border-slate-200 text-slate-500 text-xs flex items-center gap-1 font-mono font-medium shadow-2xs">
            <span>հետո</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </div>

          {/* Node 2: Action 2 (Past) */}
          <div className="relative flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-slate-800 text-white font-bold flex items-center justify-center ring-4 ring-slate-100 z-10 shadow-xs text-xs font-mono">
              2
            </div>
            <span className="text-[11px] font-bold text-slate-700 mt-2 uppercase tracking-wider font-mono">
              Հետո (Después)
            </span>
          </div>

          {/* Node 3: Present */}
          <div className="relative flex flex-col items-center opacity-80">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-bold flex items-center justify-center ring-4 ring-emerald-100 z-10 shadow-xs text-xs">
              Այժմ
            </div>
            <span className="text-[11px] font-bold text-emerald-700 mt-2 uppercase tracking-wider font-mono">
              Ahora (Հիմա)
            </span>
          </div>
        </div>

        {/* Comparison Cards below nodes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
          {/* Action 1 Box */}
          <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-5 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-indigo-600 text-white text-xs font-bold px-2.5 py-0.5 rounded-md font-mono">
                ԳՈՐԾՈՂՈՒԹՅՈՒՆ 1
              </span>
              <span className="text-xs text-indigo-700 font-mono font-bold">
                Pluscuamperfecto
              </span>
            </div>
            <p className="text-base font-bold text-slate-900 mb-1">
              {current.action1Es}
            </p>
            <p className="text-xs text-slate-700">
              {current.action1Hy}
            </p>
            <div className="mt-3 pt-2.5 border-t border-indigo-200 flex items-center gap-2 text-xs text-indigo-800 font-medium">
              <span className="font-mono bg-indigo-100 px-2 py-0.5 rounded text-indigo-800 font-bold">
                había + participio
              </span>
              <span>Տեղի է ունեցել ԱՌԱՋԻՆԸ</span>
            </div>
          </div>

          {/* Action 2 Box */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-slate-800 text-white text-xs font-bold px-2.5 py-0.5 rounded-md font-mono">
                ԳՈՐԾՈՂՈՒԹՅՈՒՆ 2
              </span>
              <span className="text-xs text-slate-700 font-mono font-bold">
                Indefinido
              </span>
            </div>
            <p className="text-base font-bold text-slate-900 mb-1">
              {current.action2Es}
            </p>
            <p className="text-xs text-slate-700">
              {current.action2Hy}
            </p>
            <div className="mt-3 pt-2.5 border-t border-slate-200 flex items-center gap-2 text-xs text-slate-700 font-medium">
              <span className="font-mono bg-slate-200 px-2 py-0.5 rounded text-slate-800 font-bold">
                Cuando + Indefinido
              </span>
              <span>Տեղի է ունեցել ԵՐԿՐՈՐԴԸ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
