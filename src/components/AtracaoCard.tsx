import { useState } from 'react';
import { motion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { ExternalLink, Clock, MapPin, Star } from 'lucide-react';
import type { Atracao, TipoVoto, Pessoa } from '../types';

interface Props {
  atracao: Atracao;
  votoAtual?: TipoVoto;
  onVoto: (voto: TipoVoto) => void;
  pessoaAtual: Pessoa;
}

const CORES_CATEGORIA: Record<string, string> = {
  parque: 'bg-blue-500/20 text-blue-300',
  kids: 'bg-pink-500/20 text-pink-300',
  gastronomia: 'bg-amber-500/20 text-amber-300',
  noite: 'bg-purple-500/20 text-purple-300',
  canela: 'bg-emerald-500/20 text-emerald-300',
  gratuito: 'bg-green-500/20 text-green-300',
};

const LABEL_CATEGORIA: Record<string, string> = {
  parque: 'Parque',
  kids: 'Kids',
  gastronomia: 'Gastronomia',
  noite: 'À Noite',
  canela: 'Canela',
  gratuito: 'Gratuito',
};

export default function AtracaoCard({ atracao, votoAtual, onVoto }: Props) {
  const [expanded, setExpanded] = useState(false);
  const [dragX, setDragX] = useState(0);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x > 80) onVoto('quero_muito');
    else if (info.offset.x < -80) onVoto('passo');
    setDragX(0);
  };

  const votoBg = votoAtual === 'quero_muito'
    ? 'ring-2 ring-green-400'
    : votoAtual === 'gostei'
    ? 'ring-2 ring-yellow-400'
    : votoAtual === 'passo'
    ? 'ring-2 ring-red-400 opacity-60'
    : '';

  return (
    <motion.div
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.3}
      onDragEnd={handleDragEnd}
      onDrag={(_, info) => setDragX(info.offset.x)}
      animate={{ x: 0 }}
      className={`relative bg-[#1a2d42] rounded-2xl overflow-hidden shadow-lg select-none cursor-grab active:cursor-grabbing ${votoBg}`}
    >
      {/* Swipe indicators */}
      {dragX > 30 && (
        <div className="absolute inset-0 bg-green-500/20 flex items-center justify-start pl-6 rounded-2xl z-10 pointer-events-none">
          <span className="text-3xl">💚</span>
        </div>
      )}
      {dragX < -30 && (
        <div className="absolute inset-0 bg-red-500/20 flex items-center justify-end pr-6 rounded-2xl z-10 pointer-events-none">
          <span className="text-3xl">❌</span>
        </div>
      )}

      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <span className="text-3xl shrink-0">{atracao.emoji}</span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-white text-base leading-tight">{atracao.nome}</h3>
                {atracao.mustDo && (
                  <span className="flex items-center gap-1 text-xs bg-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-full font-medium shrink-0">
                    <Star size={10} fill="currentColor" /> Must
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 mt-1 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CORES_CATEGORIA[atracao.categoria]}`}>
                  {LABEL_CATEGORIA[atracao.categoria]}
                </span>
                {atracao.localizacao === 'canela' && (
                  <span className="flex items-center gap-1 text-xs text-slate-400">
                    <MapPin size={10} /> Canela
                  </span>
                )}
                {atracao.cobertoSeChover && (
                  <span className="text-xs text-slate-400">☂️ Coberto</span>
                )}
              </div>
            </div>
          </div>
          <a
            href={atracao.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="shrink-0 text-slate-400 hover:text-pink-400 transition-colors"
          >
            <ExternalLink size={18} />
          </a>
        </div>

        {/* Descrição */}
        <p className="text-slate-300 text-sm leading-relaxed mb-3">
          {expanded ? atracao.descricaoLonga : atracao.descricao}
        </p>
        <button
          onClick={() => setExpanded(e => !e)}
          className="text-[#4FC3F7] text-xs mb-3 font-medium"
        >
          {expanded ? 'Ver menos ↑' : 'Ver mais ↓'}
        </button>

        {/* Duração */}
        <div className="flex items-center gap-1 text-slate-400 text-sm mb-4">
          <Clock size={13} />
          <span>{atracao.duracao}</span>
          {atracao.precoAdulto === 0 && (
            <span className="ml-2 text-green-400 font-medium text-xs">· Gratuito</span>
          )}
        </div>

        {/* Botões de Voto */}
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={() => onVoto('quero_muito')}
            className={`py-3 rounded-xl text-sm font-bold transition-all active:scale-95 ${
              votoAtual === 'quero_muito'
                ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                : 'bg-green-500/10 text-green-400 hover:bg-green-500/20'
            }`}
          >
            💚 Quero!
          </button>
          <button
            onClick={() => onVoto('gostei')}
            className={`py-3 rounded-xl text-sm font-bold transition-all active:scale-95 ${
              votoAtual === 'gostei'
                ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/30'
                : 'bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20'
            }`}
          >
            💛 Gostei
          </button>
          <button
            onClick={() => onVoto('passo')}
            className={`py-3 rounded-xl text-sm font-bold transition-all active:scale-95 ${
              votoAtual === 'passo'
                ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                : 'bg-red-500/10 text-red-400 hover:bg-red-500/20'
            }`}
          >
            ❌ Passo
          </button>
        </div>
      </div>
    </motion.div>
  );
}
