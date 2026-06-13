import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useVotosStore } from '../store/useVotosStore';
import type { Pessoa } from '../types';

const PERFIS: { nome: Pessoa; bolinha: string; cor: string; bgCor: string; borderCor: string }[] = [
  { nome: 'Vivi',    bolinha: 'bg-purple-500', cor: 'text-purple-300', bgCor: 'bg-purple-500/20', borderCor: 'border-purple-500' },
  { nome: 'Amanda',  bolinha: 'bg-sky-400',    cor: 'text-sky-300',    bgCor: 'bg-sky-500/20',    borderCor: 'border-sky-400'    },
  { nome: 'Cristian',bolinha: 'bg-orange-500', cor: 'text-orange-300', bgCor: 'bg-orange-500/20', borderCor: 'border-orange-500' },
  { nome: 'Neto',    bolinha: 'bg-green-500',  cor: 'text-green-300',  bgCor: 'bg-green-500/20',  borderCor: 'border-green-500'  },
];

const TOTAL_ATRACOES = 28;

export default function Home() {
  const navigate = useNavigate();
  const { setPessoa, votos, pessoasQueVotaram } = useVotosStore();
  const jaVotaram = pessoasQueVotaram();

  const handleSelect = (pessoa: Pessoa) => {
    setPessoa(pessoa);
    navigate('/votar');
  };

  const totalVotadosPessoa = (pessoa: Pessoa) => {
    return Object.values(votos).filter(v => v[pessoa] !== undefined).length;
  };

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center px-4 py-8">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <div className="text-6xl mb-3">⛰️</div>
        <h1 className="text-3xl font-black text-white leading-tight mb-1">
          Viagem com Amigos
        </h1>
        <p className="text-[#4FC3F7] font-bold text-xl mb-1">Gramado 2026</p>
        <p className="text-slate-400 text-sm">02 a 09 de Julho · Serra Gaúcha 🌲</p>
      </motion.div>

      {/* Cards de Perfil */}
      <div className="w-full max-w-sm space-y-3">
        <p className="text-slate-400 text-sm text-center mb-4">Quem é você?</p>

        {PERFIS.map((perfil, i) => {
          const jaVotou = jaVotaram.includes(perfil.nome);
          const qtdVotados = totalVotadosPessoa(perfil.nome);

          return (
            <motion.button
              key={perfil.nome}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => handleSelect(perfil.nome)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition-all active:scale-95 ${perfil.bgCor} ${perfil.borderCor}`}
            >
              {/* Bolinha colorida */}
              <div className={`w-12 h-12 rounded-full ${perfil.bolinha} flex items-center justify-center shrink-0 shadow-lg`}>
                <span className="text-white font-black text-lg">{perfil.nome[0]}</span>
              </div>

              <div className="flex-1 text-left">
                <div className={`font-bold text-lg ${perfil.cor}`}>{perfil.nome}</div>
                {qtdVotados > 0 ? (
                  <div className="text-slate-400 text-xs">
                    {qtdVotados}/{TOTAL_ATRACOES} atrações avaliadas
                  </div>
                ) : (
                  <div className="text-slate-500 text-xs">Ainda não votou</div>
                )}
              </div>

              {jaVotou && (
                <div className="flex items-center gap-1 text-green-400">
                  <CheckCircle size={20} fill="currentColor" />
                  <span className="text-xs font-medium">Completo</span>
                </div>
              )}
              {!jaVotou && qtdVotados > 0 && (
                <div className="text-[#4FC3F7] text-xs font-medium">
                  Continuar →
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Status dos votos */}
      {jaVotaram.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 w-full max-w-sm"
        >
          <div className="bg-[#1a2d42] rounded-2xl p-4">
            <div className="text-center mb-3">
              <span className="text-sm text-slate-400">
                {jaVotaram.length === 4 ? '🎉 Todos votaram!' : `${jaVotaram.length}/4 pessoas votaram`}
              </span>
            </div>
            <div className="flex justify-center gap-2 mb-3">
              {PERFIS.map(p => (
                <div
                  key={p.nome}
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                    jaVotaram.includes(p.nome)
                      ? p.bolinha
                      : 'bg-slate-700'
                  }`}
                >
                  <span className="text-white">{p.nome[0]}</span>
                </div>
              ))}
            </div>
            {jaVotaram.length === 4 && (
              <button
                onClick={() => navigate('/resultado')}
                className="w-full py-3 bg-[#4FC3F7] text-[#0d1b2a] font-black rounded-xl text-sm active:scale-95 transition-all"
              >
                🗺️ Ver Roteiro Completo
              </button>
            )}
          </div>
        </motion.div>
      )}

      <p className="text-slate-600 text-xs mt-8">
        Clique no seu nome para votar nas atrações
      </p>
    </div>
  );
}
