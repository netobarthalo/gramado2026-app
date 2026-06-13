import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { useVotosStore } from '../store/useVotosStore';
import { atracoes, categorias } from '../data/atracoes';
import AtracaoCard from '../components/AtracaoCard';
import type { TipoVoto } from '../types';

const CORES_PESSOA: Record<string, { bg: string; text: string; border: string }> = {
  Vivi: { bg: 'bg-purple-500', text: 'text-purple-200', border: 'border-purple-500' },
  Amanda: { bg: 'bg-sky-400', text: 'text-sky-200', border: 'border-sky-400' },
  Cristian: { bg: 'bg-orange-500', text: 'text-orange-200', border: 'border-orange-500' },
  Neto: { bg: 'bg-green-500', text: 'text-green-200', border: 'border-green-500' },
};

export default function Votacao() {
  const navigate = useNavigate();
  const { pessoaAtual, votos, registrarVoto, carregarVotosDoServidor, totalVotados, todosVotaram } = useVotosStore();
  const [categoria, setCategoria] = useState<string>('todos');

  useEffect(() => {
    if (!pessoaAtual) { navigate('/'); return; }
    carregarVotosDoServidor();
  }, [pessoaAtual, navigate, carregarVotosDoServidor]);

  const atracoesFiltradas = useMemo(() => {
    if (categoria === 'todos') return atracoes;
    return atracoes.filter(a => a.categoria === categoria);
  }, [categoria]);

  if (!pessoaAtual) return null;

  const cores = CORES_PESSOA[pessoaAtual];
  const qtdVotados = totalVotados(pessoaAtual);
  const pctCompleto = Math.round((qtdVotados / atracoes.length) * 100);
  const todos = todosVotaram();

  const handleVoto = (atracaoId: string, voto: TipoVoto) => {
    registrarVoto(atracaoId, voto);
  };

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#0d1b2a]/95 backdrop-blur-sm border-b border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate('/')}
            className="text-slate-400 active:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className={`w-8 h-8 rounded-full ${cores.bg} flex items-center justify-center font-bold text-white text-sm`}>
            {pessoaAtual[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white font-semibold text-sm">{pessoaAtual}</div>
            <div className="text-slate-400 text-xs">{qtdVotados}/{atracoes.length} avaliados</div>
          </div>
          {todos && (
            <button
              onClick={() => navigate('/resultado')}
              className="flex items-center gap-1 bg-[#4FC3F7] text-[#0d1b2a] px-3 py-1.5 rounded-lg text-xs font-bold active:scale-95"
            >
              Resultado <ChevronRight size={12} />
            </button>
          )}
        </div>

        {/* Barra de progresso */}
        <div className="h-1.5 bg-slate-800 mx-4 mb-3 rounded-full overflow-hidden">
          <motion.div
            className={`h-full ${cores.bg} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: `${pctCompleto}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Filtros de categoria */}
        <div className="flex gap-2 px-4 pb-3 overflow-x-auto scrollbar-hide">
          {categorias.map(cat => (
            <button
              key={cat.id}
              onClick={() => setCategoria(cat.id)}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all active:scale-95 ${
                categoria === cat.id
                  ? 'bg-[#4FC3F7] text-[#0d1b2a]'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              <span>{cat.emoji}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Lista de atrações */}
      <div className="flex-1 px-4 py-4 space-y-4 pb-24">
        <AnimatePresence mode="popLayout">
          {atracoesFiltradas.map((atracao, i) => {
            const votoAtual = votos[atracao.id]?.[pessoaAtual];
            return (
              <motion.div
                key={atracao.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.03 }}
              >
                <AtracaoCard
                  atracao={atracao}
                  votoAtual={votoAtual}
                  onVoto={(voto) => handleVoto(atracao.id, voto)}
                  pessoaAtual={pessoaAtual}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Botão flutuante resultado */}
      {todos && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-6 left-4 right-4 z-30"
        >
          <button
            onClick={() => navigate('/resultado')}
            className="w-full py-4 bg-[#4FC3F7] text-[#0d1b2a] font-black rounded-2xl text-base shadow-lg shadow-[#4FC3F7]/30 active:scale-95 transition-all"
          >
            🎉 Todos votaram! Ver Roteiro →
          </button>
        </motion.div>
      )}

      {/* Hint swipe */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0d1b2a]/90 text-center text-slate-500 text-xs py-2 safe-bottom no-print">
        💡 Deslize para votar: direita = 💚 Quero, esquerda = ❌ Passo
      </div>
    </div>
  );
}
