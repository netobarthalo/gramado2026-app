import type { AtracaoComPontuacao, Pessoa, TipoVoto } from '../types';

interface Props {
  item: AtracaoComPontuacao;
  posicao: number;
}

const CORES_PESSOA: Record<Pessoa, string> = {
  Vivi: 'bg-purple-500',
  Amanda: 'bg-sky-400',
  Cristian: 'bg-orange-500',
  Neto: 'bg-green-500',
};

const EMOJI_VOTO: Record<TipoVoto, string> = {
  quero_muito: '💚',
  gostei: '💛',
  passo: '❌',
};

const STATUS_CONFIG = {
  todos_querem: { label: '🔥 Todos querem!', cor: 'bg-orange-500/20 text-orange-300' },
  maioria_quer: { label: '👍 Maioria quer', cor: 'bg-green-500/20 text-green-300' },
  dividido: { label: '🤔 Dividido', cor: 'bg-yellow-500/20 text-yellow-300' },
  evitar: { label: '❌ Evitar', cor: 'bg-red-500/20 text-red-400' },
};

const PESSOAS: Pessoa[] = ['Vivi', 'Amanda', 'Cristian', 'Neto'];
const MAX_PONTOS = 12;

export default function RankingItem({ item, posicao }: Props) {
  const pct = Math.round((item.pontuacao / MAX_PONTOS) * 100);
  const status = STATUS_CONFIG[item.status];
  const corBarra = item.status === 'todos_querem'
    ? 'bg-orange-400'
    : item.status === 'maioria_quer'
    ? 'bg-green-400'
    : item.status === 'dividido'
    ? 'bg-yellow-400'
    : 'bg-red-400';

  return (
    <div className="bg-[#1a2d42] rounded-xl p-4">
      <div className="flex items-start gap-3">
        <div className="text-2xl font-black text-slate-500 w-7 shrink-0 pt-0.5">
          {posicao <= 3 ? ['🥇', '🥈', '🥉'][posicao - 1] : posicao}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-lg">{item.emoji}</span>
              <span className="font-semibold text-white text-sm truncate">{item.nome}</span>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${status.cor}`}>
              {status.label}
            </span>
          </div>

          {/* Barra de progresso */}
          <div className="h-2 bg-slate-700 rounded-full mb-2 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${corBarra}`}
              style={{ width: `${pct}%` }}
            />
          </div>

          <div className="flex items-center justify-between">
            {/* Mini-avatares com votos */}
            <div className="flex gap-1.5 flex-wrap">
              {PESSOAS.map(p => {
                const voto = item.votos[p];
                return (
                  <div key={p} className="flex items-center gap-1">
                    <div className={`w-4 h-4 rounded-full ${CORES_PESSOA[p]} flex items-center justify-center`}>
                      <span className="text-white text-[8px] font-bold">{p[0]}</span>
                    </div>
                    <span className="text-xs">{voto ? EMOJI_VOTO[voto] : '⬜'}</span>
                  </div>
                );
              })}
            </div>

            <div className="text-right">
              <div className="text-[#4FC3F7] font-bold text-sm">{item.pontuacao}/12</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
