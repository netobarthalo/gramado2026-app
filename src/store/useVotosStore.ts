import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Pessoa, TipoVoto } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface VotosState {
  pessoaAtual: Pessoa | null;
  votos: Record<string, Record<Pessoa, TipoVoto | undefined>>;
  sincronizando: boolean;
  setPessoa: (pessoa: Pessoa | null) => void;
  registrarVoto: (atracaoId: string, voto: TipoVoto) => Promise<void>;
  carregarVotosDoServidor: () => Promise<void>;
  resetarVotos: () => Promise<void>;
  pessoasQueVotaram: () => Pessoa[];
  todosVotaram: () => boolean;
  totalVotados: (pessoa: Pessoa) => number;
}

const PESSOAS: Pessoa[] = ['Vivi', 'Amanda', 'Cristian', 'Neto'];
const TOTAL_ATRACOES = 48;

export const useVotosStore = create<VotosState>()(
  persist(
    (set, get) => ({
      pessoaAtual: null,
      votos: {},
      sincronizando: false,

      setPessoa: (pessoa) => set({ pessoaAtual: pessoa }),

      registrarVoto: async (atracaoId, voto) => {
        const pessoa = get().pessoaAtual;
        if (!pessoa) return;

        set(state => ({
          votos: {
            ...state.votos,
            [atracaoId]: {
              ...(state.votos[atracaoId] ?? {}),
              [pessoa]: voto,
            },
          },
        }));

        if (isSupabaseConfigured && supabase) {
          try {
            await supabase.from('votos').upsert(
              { pessoa, atracao_id: atracaoId, voto },
              { onConflict: 'pessoa,atracao_id' }
            );
          } catch {
            // Falha silenciosa — voto salvo localmente
          }
        }
      },

      carregarVotosDoServidor: async () => {
        if (!isSupabaseConfigured || !supabase) return;

        set({ sincronizando: true });
        try {
          const { data } = await supabase.from('votos').select('*');
          if (!data) return;

          const novosVotos: Record<string, Record<Pessoa, TipoVoto | undefined>> = {};
          for (const row of data) {
            if (!novosVotos[row.atracao_id]) novosVotos[row.atracao_id] = {} as Record<Pessoa, TipoVoto | undefined>;
            novosVotos[row.atracao_id][row.pessoa as Pessoa] = row.voto as TipoVoto;
          }

          set(state => ({
            votos: { ...novosVotos, ...Object.fromEntries(
              Object.entries(state.votos).map(([id, pVotos]) => [
                id,
                { ...novosVotos[id], ...pVotos },
              ])
            )},
          }));
        } finally {
          set({ sincronizando: false });
        }
      },

      resetarVotos: async () => {
        set({ votos: {} });
        if (isSupabaseConfigured && supabase) {
          try {
            await supabase.from('votos').delete().neq('id', '00000000-0000-0000-0000-000000000000');
          } catch {
            // ignore
          }
        }
      },

      pessoasQueVotaram: () => {
        const { votos } = get();
        return PESSOAS.filter(p => {
          const votosP = Object.values(votos).filter(v => v[p] !== undefined);
          return votosP.length >= TOTAL_ATRACOES;
        });
      },

      todosVotaram: () => {
        return get().pessoasQueVotaram().length === PESSOAS.length;
      },

      totalVotados: (pessoa) => {
        const { votos } = get();
        return Object.values(votos).filter(v => v[pessoa] !== undefined).length;
      },
    }),
    {
      name: 'gramado-votos-2026',
      partialize: (state) => ({ votos: state.votos }),
    }
  )
);
