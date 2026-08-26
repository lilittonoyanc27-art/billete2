import React, { useState } from 'react';
import { Sparkles, Volume2, CheckCircle2, HelpCircle, ArrowRight, BookOpen, Layers } from 'lucide-react';
import { HABER_FORMS, PARTICIPIO_RULES } from './data';
import { playSpanishAudio } from './speech';

export const KidFormulaView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'formula' | 'haber' | 'participios'>('formula');

  const handleAudio = (text: string) => {
    playSpanishAudio(text);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Header Banner */}
      <div className="bg-indigo-600 text-white p-6 sm:p-7">
        <div className="flex items-center gap-2 mb-2">
          <span className="p-1.5 bg-white/20 rounded-lg text-white">
            <Sparkles className="w-5 h-5" />
          </span>
          <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-md font-mono">
            Guía Simple • Պարզ սխեմա
          </span>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
          11. Պարզ սխեմա երեխաների և սկսնակների համար
        </h2>
        <p className="text-indigo-100 text-xs sm:text-sm mt-1">
          Ինչպե՞ս մտածել և կառուցել պատասխանը՝ առանց բարդ քերականության մեջ խճճվելու:
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 bg-slate-50 px-6 pt-3 gap-2 overflow-x-auto">
        <button
          type="button"
          onClick={() => setActiveTab('formula')}
          className={`px-4 py-2.5 font-bold text-xs sm:text-sm rounded-t-xl transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'formula'
              ? 'bg-white border-indigo-600 text-indigo-700 shadow-xs font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <HelpCircle className="w-4 h-4 text-indigo-600" />
          <span>Ոսկե կանոն (Կառուցվածք)</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('haber')}
          className={`px-4 py-2.5 font-bold text-xs sm:text-sm rounded-t-xl transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'haber'
              ? 'bg-white border-indigo-600 text-indigo-700 shadow-xs font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <BookOpen className="w-4 h-4 text-indigo-600" />
          <span>HABER աղյուսակ</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('participios')}
          className={`px-4 py-2.5 font-bold text-xs sm:text-sm rounded-t-xl transition border-b-2 flex items-center gap-2 whitespace-nowrap ${
            activeTab === 'participios'
              ? 'bg-white border-indigo-600 text-indigo-700 shadow-xs font-bold'
              : 'border-transparent text-slate-500 hover:text-slate-900'
          }`}
        >
          <Layers className="w-4 h-4 text-indigo-600" />
          <span>Participio (Դերբայներ)</span>
        </button>
      </div>

      {/* Tab Contents */}
      <div className="p-6 sm:p-8">
        {activeTab === 'formula' && (
          <div className="space-y-6">
            {/* Step by step card */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6">
              <h3 className="font-bold text-slate-900 text-base sm:text-lg mb-3 flex items-center gap-2">
                <span>💡 Եթե նախադասության մեջ տեսնում ես.</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <p className="font-bold text-indigo-700 font-mono text-sm">«Cuando llegué...»</p>
                  <p className="text-xs text-slate-600 mt-1">Երբ ես եկա / հասա...</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <p className="font-bold text-indigo-700 font-mono text-sm">«Cuando empezó...»</p>
                  <p className="text-xs text-slate-600 mt-1">Երբ սկսվեց...</p>
                </div>
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
                  <p className="font-bold text-indigo-700 font-mono text-sm">«Cuando llamó...»</p>
                  <p className="text-xs text-slate-600 mt-1">Երբ նա զանգեց...</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-indigo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold text-indigo-700 uppercase tracking-wider font-mono">Եվ երկրորդ մասը նշանակում է՝</p>
                  <p className="text-base font-bold text-slate-900 mt-0.5">
                    «ԱՐԴԵՆ արել էր ավելի շուտ»
                  </p>
                </div>
                <div className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-center shadow-xs font-mono font-bold text-sm shrink-0">
                  había + participio
                </div>
              </div>
            </div>

            {/* How to think */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800">
              <h3 className="font-bold text-indigo-300 text-base mb-2 flex items-center gap-2">
                <span>🤔 Ինչպե՞ս մտածել (Մի՛ մտածիր բարդ քերականության մասին)</span>
              </h3>
              <p className="text-slate-300 text-sm mb-4">
                Ուղղակի տուր քեզ այս մեկ պարզ հարցը՝
              </p>
              
              <div className="bg-slate-800/90 border border-slate-700 rounded-xl p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-indigo-500 text-white font-bold flex items-center justify-center shrink-0">
                    ?
                  </span>
                  <p className="font-bold text-white text-base">
                    Ի՞նչ տեղի ունեցավ ԱՌԱՋԻՆԸ։
                  </p>
                </div>
                <div className="pl-11 space-y-1.5 text-sm">
                  <p className="text-indigo-200 font-semibold flex items-center gap-2">
                    <ArrowRight className="w-4 h-4" />
                    <span>Օրինակ՝ Պեդրոն կերավ։ (Pedro comió)</span>
                  </p>
                  <p className="text-emerald-300 font-bold flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Հետևաբար՝ Pedro ya <span className="underline decoration-2">había comido</span>.</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'haber' && (
          <div className="space-y-4">
            <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 text-xs text-indigo-900 flex items-center justify-between font-medium">
              <span>🔊 Սեղմիր ցանկացած տողի վրա՝ իսպաներեն արտասանությունը լսելու համար:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {HABER_FORMS.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => handleAudio(`${item.pronounEs} ${item.form}`)}
                  className="bg-white hover:bg-indigo-50/50 p-4 rounded-xl border-2 border-slate-200 hover:border-indigo-400 transition cursor-pointer group flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Դերանուն</span>
                      <p className="font-bold text-slate-900 text-base">{item.pronounEs}</p>
                      <p className="text-xs text-slate-500">{item.pronounHy}</p>
                    </div>
                    <button
                      type="button"
                      className="p-1.5 rounded-lg bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white text-slate-400 transition"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-baseline justify-between">
                    <span className="text-xs font-mono text-slate-400">HABER ձևը՝</span>
                    <span className="font-mono font-black text-indigo-600 text-lg group-hover:scale-105 transition-transform">
                      {item.form}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'participios' && (
          <div className="space-y-6">
            {/* Regular Rules */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-mono">
                  Կանոնավոր -AR
                </span>
                <p className="font-mono font-black text-slate-900 text-xl mt-2">
                  -AR → -ADO
                </p>
                <p className="text-xs text-indigo-700 mt-1 font-mono font-bold">
                  {PARTICIPIO_RULES.regularAr.exampleEs}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {PARTICIPIO_RULES.regularAr.exampleHy}
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-mono">
                  Կանոնավոր -ER / -IR
                </span>
                <p className="font-mono font-black text-slate-900 text-xl mt-2">
                  -ER / -IR → -IDO
                </p>
                <p className="text-xs text-indigo-700 mt-1 font-mono font-bold">
                  {PARTICIPIO_RULES.regularErIr.exampleEs}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {PARTICIPIO_RULES.regularErIr.exampleHy}
                </p>
              </div>
            </div>

            {/* Irregular Verbs List */}
            <div>
              <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-600" />
                <span>Անկանոն դերբայներ (Հիշի՛ր այս կարևոր բայերը)</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {PARTICIPIO_RULES.irregular.map((ir, i) => (
                  <div
                    key={i}
                    onClick={() => handleAudio(`${ir.verb}, ${ir.participio}`)}
                    className="bg-white hover:bg-indigo-50/50 p-3.5 rounded-xl border border-slate-200 hover:border-indigo-400 transition cursor-pointer group"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-slate-800 text-xs">
                        {ir.verb}
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-indigo-600" />
                    </div>
                    <p className="font-mono font-extrabold text-indigo-600 text-sm mt-1">
                      → {ir.participio}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {ir.hy}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
