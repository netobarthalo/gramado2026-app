import type { Dia } from '../types';
import { Home, Moon, Sun, Sunset } from 'lucide-react';

interface Props {
  dias: Dia[];
}

export default function Roteiro({ dias }: Props) {
  return (
    <div className="space-y-4">
      {dias.map((dia, i) => (
        <div key={i} className="bg-[#1a2d42] rounded-2xl overflow-hidden">
          {/* Header do dia */}
          <div className="bg-[#152233] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-[#4FC3F7] text-xs font-medium uppercase tracking-wide">{dia.diaSemana}</div>
                <div className="text-white font-black text-2xl leading-none">{dia.numeroData}</div>
                <div className="text-slate-400 text-xs">Jul</div>
              </div>
              <div className="h-10 w-px bg-slate-600" />
              <div>
                <div className="text-white font-semibold text-sm">
                  {i === 0 ? '✈️ Chegada' : i === 7 ? '✈️ Partida' : `Dia ${i + 1}`}
                </div>
                <div className="text-slate-400 text-xs">{dia.iconeClima} Frio e nublado • ~5°C</div>
              </div>
            </div>
            <div />
          </div>

          {/* Atrações */}
          <div className="p-4 space-y-2">
            {dia.atracoesManhaAlmoco.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-medium mb-2">
                  <Sun size={12} /> Manhã / Almoço
                </div>
                <div className="space-y-1.5 pl-3">
                  {dia.atracoesManhaAlmoco.map((ad, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <span className="text-slate-400 text-xs w-10 shrink-0">{ad.horarioSugerido}</span>
                      <span className="text-base">{ad.atracao.emoji}</span>
                      <span className="text-white text-sm">{ad.atracao.nome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dia.atracoesTarde.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 text-orange-300 text-xs font-medium mb-2 mt-3">
                  <Sunset size={12} /> Tarde
                </div>
                <div className="space-y-1.5 pl-3">
                  {dia.atracoesTarde.map((ad, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <span className="text-slate-400 text-xs w-10 shrink-0">{ad.horarioSugerido}</span>
                      <span className="text-base">{ad.atracao.emoji}</span>
                      <span className="text-white text-sm">{ad.atracao.nome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {dia.atracaoNoite && (
              <div>
                <div className="flex items-center gap-1.5 mb-2 mt-3">
                  {dia.noiteEmCasa ? (
                    <span className="flex items-center gap-1.5 text-indigo-300 text-xs font-medium">
                      <Home size={12} /> Noite em Casa
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-purple-300 text-xs font-medium">
                      <Moon size={12} /> Noite
                    </span>
                  )}
                </div>
                <div className="pl-3 flex items-center gap-2">
                  <span className="text-slate-400 text-xs w-10 shrink-0">{dia.atracaoNoite.horarioSugerido}</span>
                  <span className="text-base">{dia.atracaoNoite.atracao.emoji}</span>
                  <span className="text-white text-sm">{dia.atracaoNoite.atracao.nome}</span>
                  {dia.noiteEmCasa && (
                    <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full">🏠 Casa</span>
                  )}
                </div>
              </div>
            )}

            {i === 7 && (
              <div className="mt-3 bg-amber-500/10 rounded-lg p-3 text-amber-300 text-xs">
                ⚠️ Saída prevista às 15h — só programar atrações da manhã!
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
