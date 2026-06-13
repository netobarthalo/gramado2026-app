export type Categoria = 'parque' | 'gastronomia' | 'noite' | 'canela' | 'kids' | 'gratuito';
export type Localizacao = 'gramado' | 'canela';
export type PeriodoIdeal = 'manha' | 'tarde' | 'noite' | 'qualquer';
export type TipoVoto = 'quero_muito' | 'gostei' | 'passo';
export type Pessoa = 'Vivi' | 'Amanda' | 'Cristian' | 'Neto';

export interface Atracao {
  id: string;
  nome: string;
  emoji: string;
  categoria: Categoria;
  descricao: string;
  descricaoLonga: string;
  precoAdulto: number;
  precoInfo: string;
  duracao: string;
  mustDo: boolean;
  instagramUrl: string;
  instagramHandle: string;
  localizacao: Localizacao;
  periodoIdeal: PeriodoIdeal;
  cobertoSeChover: boolean;
  tags: string[];
}

export interface Voto {
  pessoa: Pessoa;
  atracaoId: string;
  voto: TipoVoto;
}

export interface AtracaoComPontuacao extends Atracao {
  pontuacao: number;
  votos: Record<Pessoa, TipoVoto | undefined>;
  status: 'todos_querem' | 'maioria_quer' | 'dividido' | 'evitar';
}

export interface AtracaoDia {
  atracao: Atracao;
  horarioSugerido: string;
}

export interface Dia {
  data: string;
  diaSemana: string;
  numeroData: string;
  atracoesManhaAlmoco: AtracaoDia[];
  atracoesTarde: AtracaoDia[];
  atracaoNoite: AtracaoDia | null;
  noiteEmCasa: boolean;
  custoEstimado: number;
  iconeClima: string;
}
