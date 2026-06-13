import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Printer, RotateCcw } from 'lucide-react';
import { useVotosStore } from '../store/useVotosStore';
import { calcularPontuacao, gerarRoteiro, gerarTextoWhatsApp } from '../lib/roteiro';
import RankingItem from '../components/RankingItem';
import Roteiro from '../components/Roteiro';

type Aba = 'ranking' | 'roteiro';

export default function Resultado() {
  const navigate = useNavigate();
  const { votos, resetarVotos } = useVotosStore();
  const [aba, setAba] = useState<Aba>('roteiro');
  const [confirmReset, setConfirmReset] = useState(false);

  const ranking = useMemo(() => calcularPontuacao(votos), [votos]);
  const dias = useMemo(() => gerarRoteiro(votos), [votos]);

  const handleCompartilhar = () => {
    const texto = gerarTextoWhatsApp(dias);
    const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank');
  };

  const handleReset = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 3000);
      return;
    }
    await resetarVotos();
    navigate('/');
  };

  const abas: { id: Aba; label: string; emoji: string }[] = [
    { id: 'roteiro', label: 'Roteiro', emoji: '🗓️' },
    { id: 'ranking', label: 'Ranking', emoji: '🏆' },
  ];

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
          <div className="flex-1">
            <div className="text-white font-bold">Viagem com Amigos ⛰️</div>
            <div className="text-slate-400 text-xs">Gramado 2026 · Roteiro Completo</div>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              onClick={handleCompartilhar}
              className="p-2 text-slate-400 hover:text-[#4FC3F7] transition-colors active:scale-95"
              title="Compartilhar no WhatsApp"
            >
              <Share2 size={18} />
            </button>
            <button
              onClick={() => window.print()}
              className="p-2 text-slate-400 hover:text-[#4FC3F7] transition-colors active:scale-95"
              title="Imprimir"
            >
              <Printer size={18} />
            </button>
            <button
              onClick={handleReset}
              className={`p-2 transition-colors active:scale-95 ${confirmReset ? 'text-red-400' : 'text-slate-400 hover:text-red-400'}`}
              title={confirmReset ? 'Clique para confirmar reset' : 'Resetar votos'}
            >
              <RotateCcw size={18} />
            </button>
          </div>
        </div>

        {/* Abas */}
        <div className="flex gap-0 px-4 pb-3">
          {abas.map(a => (
            <button
              key={a.id}
              onClick={() => setAba(a.id)}
              className={`flex-1 py-2 text-sm font-medium transition-all rounded-lg active:scale-95 ${
                aba === a.id
                  ? 'bg-[#4FC3F7] text-[#0d1b2a]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {a.emoji} {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Conteúdo */}
      <div className="flex-1 px-4 py-4 pb-8">
        {aba === 'ranking' && (
          <div className="space-y-3">
            <p className="text-slate-400 text-xs text-center mb-4">
              {ranking.filter(a => a.status !== 'evitar').length} atrações selecionadas de {ranking.length}
            </p>
            {ranking.map((item, i) => (
              <RankingItem key={item.id} item={item} posicao={i + 1} />
            ))}
          </div>
        )}

        {aba === 'roteiro' && (
          <div>
            <p className="text-slate-400 text-xs text-center mb-4">
              🗓️ Roteiro gerado com base nos votos do grupo
            </p>
            <Roteiro dias={dias} />
          </div>
        )}

        {confirmReset && (
          <div className="fixed bottom-6 left-4 right-4 bg-red-900/90 backdrop-blur-sm rounded-xl p-4 text-center border border-red-500">
            <p className="text-white text-sm font-medium mb-1">⚠️ Confirmar reset?</p>
            <p className="text-red-300 text-xs">Clique no ícone novamente para apagar todos os votos.</p>
          </div>
        )}
      </div>
    </div>
  );
}
