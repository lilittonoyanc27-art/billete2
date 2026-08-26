import React from 'react';
import { X, BookOpen } from 'lucide-react';

interface AnswersModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AnswersModal: React.FC<AnswersModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] shadow-2xl flex flex-col overflow-hidden border border-slate-200">
        {/* Modal Header */}
        <div className="p-5 bg-indigo-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 text-white rounded-xl">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-bold text-lg sm:text-xl text-white">
                Բոլոր առաջադրանքների պատասխանները
              </h2>
              <p className="text-xs text-indigo-100 font-mono">
                Pretérito Pluscuamperfecto • Respuestas y soluciones
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-indigo-100 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-5 text-sm">
          {/* Ex 1 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">1</span>
              <span>Վարժություն 1: HABER ձևերը</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 font-mono text-xs">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center font-bold text-indigo-700">1-a (había)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center font-bold text-indigo-700">2-b (habías)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center font-bold text-indigo-700">3-c (había)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center font-bold text-indigo-700">4-b (habíamos)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-center font-bold text-indigo-700">5-d (habían)</div>
            </div>
          </div>

          {/* Ex 2 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">2</span>
              <span>Վարժություն 2: Participio-ներ</span>
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">1-a (hablar → hablado)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">2-b (comer → comido)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">3-a (vivir → vivido)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold text-indigo-700">4-b (hacer → hecho)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold text-indigo-700">5-b (ver → visto)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold text-indigo-700">6-b (escribir → escrito)</div>
            </div>
          </div>

          {/* Ex 3 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">3</span>
              <span>Վարժություն 3: Մասերի միացում</span>
            </h3>
            <p className="font-mono text-xs bg-white p-3 rounded-lg border border-slate-200 font-bold text-indigo-700">
              1-b, 2-c, 3-a, 4-d
            </p>
          </div>

          {/* Ex 4 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">4</span>
              <span>Վարժություն 4: Ի՞նչ տեղի ունեցավ առաջինը</span>
            </h3>
            <p className="font-mono text-xs bg-white p-3 rounded-lg border border-slate-200 font-bold text-slate-800">
              1-b (Pedro comió), 2-a (Nosotros llegamos), 3-b (Carlos salió), 4-a (Pedro pidió la comida)
            </p>
          </div>

          {/* Ex 5 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">5</span>
              <span>Վարժություն 5: Առաջին գործողության Pluscuamperfecto ձևերը</span>
            </h3>
            <ul className="space-y-1.5 font-mono text-xs">
              <li className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">1. había terminado los deberes</li>
              <li className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">2. había salido de casa</li>
              <li className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">3. había empezado</li>
              <li className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">4. habían pedido la comida</li>
              <li className="bg-white p-2.5 rounded-lg border border-slate-200 font-bold">5. había preparado la cena</li>
            </ul>
          </div>

          {/* Ex 6 & 7 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">6</span>
                <span>Վարժություն 6: Իրավիճակներ</span>
              </h3>
              <p className="font-mono text-xs bg-white p-3 rounded-lg border border-slate-200 font-bold text-indigo-700">
                1-a, 2-a, 3-a, 4-a, 5-a
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
              <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">7</span>
                <span>Վարժություն 7: ¿Habías...? պատասխաններ</span>
              </h3>
              <p className="font-mono text-xs bg-white p-3 rounded-lg border border-slate-200 font-bold text-indigo-700">
                1-a, 2-a, 3-a
              </p>
            </div>
          </div>

          {/* Ex 10 */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50">
            <h3 className="font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center font-mono">10</span>
              <span>Վարժություն 10: Սխալների ուղղում</span>
            </h3>
            <div className="space-y-1.5 font-mono text-xs">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">1. Yo <strong className="text-emerald-700">había comido</strong> antes. (habían → había)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">2. Pedro <strong className="text-emerald-700">había salido</strong> de casa. (habías → había)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">3. Nosotros <strong className="text-emerald-700">habíamos comprado</strong> los billetes. (había → habíamos)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">4. Ellos <strong className="text-emerald-700">habían llegado</strong> antes. (había → habían)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">5. Lucía <strong className="text-emerald-700">había hecho</strong> los deberes. (hacido → hecho)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">6. Carlos <strong className="text-emerald-700">había escrito</strong> un mensaje. (escribido → escrito)</div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200 text-emerald-800 font-bold">7. Nosotros <strong>habíamos visto</strong> la película antes. — ՃԻՇՏ Է (սխալ չկա)։</div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs sm:text-sm transition shadow-xs"
          >
            Փակել
          </button>
        </div>
      </div>
    </div>
  );
};
