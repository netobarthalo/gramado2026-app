import { useState } from 'react';
import type { AtracaoComPontuacao } from '../types';
import { Minus, Plus } from 'lucide-react';

interface Props {
  atracoes: AtracaoComPontuacao[];
}

export default function ResumoFinanceiro({ atracoes }: Props) {
  const [adultos, setAdultos] = useState(4);

  const incluidas = atracoes.filter(a => a.status !== 'evitar');

  const totalPorCategoria = {
    parques: 0,
    gastronomia: 0,
    outros: 0,
  };

  let totalPorPessoa = 0;
  for (const a of incluidas) {
    totalPorPessoa += a.precoAdulto;
    if (a.categoria === 'parque' || a.categoria === 'kids' || a.categoria === 'canela') {
      totalPorCategoria.parques += a.precoAdulto;
    } else if (a.categoria === 'gastronomia') {
      totalPorCategoria.gastronomia += a.precoAdulto;
    } else {
      totalPorCategoria.outros += a.precoAdulto;
    }
  }

  const totalGrupo = totalPorPessoa * adultos;
  const totalParques = totalPorCategoria.parques * adultos;
  const totalGastronomia = totalPorCategoria.gastronomia * adultos;
  const totalOutros = totalPorCategoria.outros * adultos;
  const totalGeral = totalParques + totalGastronomia + totalOutros;

  const pct = (val: number) => totalGeral > 0 ? Math.round((val / totalGeral) * 100) : 0;

  return (
    <div className="space-y-4">
      {/* Calculadora */}
      <div className="bg-[#1a2d42] rounded-2xl p-4">
        <h3 className="text-white font-semibold mb-3">Calculadora de Custo</h3>
        <div className="flex items-center justify-between mb-4">
          <span className="text-slate-300 text-sm">Número de adultos</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setAdultos(a => Math.max(1, a - 1))}
              className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white active:scale-95"
            >
              <Minus size={14} />
            </button>
            <span className="text-white font-bold text-xl w-6 text-center">{adultos}</span>
            <button
              onClick={() => setAdultos(a => Math.min(10, a + 1))}
              className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-white active:scale-95"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-[#152233] rounded-xl p-3 text-center">
            <div className="text-slate-400 text-xs mb-1">Por pessoa</div>
            <div className="text-[#4FC3F7] font-black text-xl">
              R$ {totalPorPessoa.toLocaleString('pt-BR')}
            </div>
          </div>
          <div className="bg-[#152233] rounded-xl p-3 text-center">
            <div className="text-slate-400 text-xs mb-1">{adultos} pessoas</div>
            <div className="text-green-400 font-black text-xl">
              R$ {totalGrupo.toLocaleString('pt-BR')}
            </div>
          </div>
        </div>

        {/* Gráfico de barras */}
        <div className="space-y-2">
          {[
            { label: '🎡 Parques & Canela', valor: totalParques, cor: 'bg-blue-400', pct: pct(totalParques) },
            { label: '🍽️ Gastronomia', valor: totalGastronomia, cor: 'bg-amber-400', pct: pct(totalGastronomia) },
            { label: '✨ Outros', valor: totalOutros, cor: 'bg-purple-400', pct: pct(totalOutros) },
          ].map(cat => (
            <div key={cat.label}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-300">{cat.label}</span>
                <span className="text-slate-400">R$ {cat.valor.toLocaleString('pt-BR')} ({cat.pct}%)</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className={`h-full ${cat.cor} rounded-full`} style={{ width: `${cat.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Nota */}
      <div className="bg-[#152233] rounded-xl p-4 text-xs text-slate-400 leading-relaxed">
        💡 <strong className="text-slate-300">Dica de economia:</strong> Busque descontos no <strong className="text-[#4FC3F7]">Laçador de Ofertas</strong> e <strong className="text-[#4FC3F7]">Parksnet</strong> para ingressos de parques com até 30% off. Reserve o Snowland e Skyglass com antecedência — esgotam rápido em julho!
      </div>

      {/* Lista de atrações com preços */}
      <div className="bg-[#1a2d42] rounded-2xl p-4">
        <h3 className="text-white font-semibold mb-3">Detalhamento por Atração</h3>
        <div className="space-y-2">
          {incluidas.map(a => (
            <div key={a.id} className="flex items-center justify-between py-1 border-b border-slate-700/50 last:border-0">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-base">{a.emoji}</span>
                <span className="text-slate-300 text-sm truncate">{a.nome}</span>
              </div>
              <div className="text-right shrink-0 ml-2">
                {a.precoAdulto > 0 ? (
                  <>
                    <div className="text-[#4FC3F7] text-sm font-medium">R$ {(a.precoAdulto * adultos).toLocaleString('pt-BR')}</div>
                    <div className="text-slate-500 text-xs">R$ {a.precoAdulto}/p</div>
                  </>
                ) : (
                  <span className="text-green-400 text-sm font-medium">Gratuito</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
