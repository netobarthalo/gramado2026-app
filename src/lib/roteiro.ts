import type { Atracao, AtracaoComPontuacao, AtracaoDia, Dia, Pessoa, TipoVoto } from '../types';
import { atracoes } from '../data/atracoes';

const PESO: Record<TipoVoto, number> = {
  quero_muito: 3,
  gostei: 1,
  passo: 0,
};

export function calcularPontuacao(votos: Record<string, Record<Pessoa, TipoVoto | undefined>>): AtracaoComPontuacao[] {
  const pessoas: Pessoa[] = ['Vivi', 'Amanda', 'Cristian', 'Neto'];

  return atracoes.map((atracao) => {
    const votosAtracao = votos[atracao.id] ?? {} as Record<Pessoa, TipoVoto | undefined>;
    let pontuacao = 0;

    for (const pessoa of pessoas) {
      const voto = votosAtracao[pessoa];
      if (voto) pontuacao += PESO[voto];
    }

    let status: AtracaoComPontuacao['status'];
    if (pontuacao >= 10) status = 'todos_querem';
    else if (pontuacao >= 7) status = 'maioria_quer';
    else if (pontuacao >= 4) status = 'dividido';
    else status = 'evitar';

    return { ...atracao, pontuacao, votos: votosAtracao, status };
  }).sort((a, b) => b.pontuacao - a.pontuacao);
}

const DIAS_VIAGEM = [
  { data: '02/07', diaSemana: 'Qui', numeroData: '02' },
  { data: '03/07', diaSemana: 'Sex', numeroData: '03' },
  { data: '04/07', diaSemana: 'Sáb', numeroData: '04' },
  { data: '05/07', diaSemana: 'Dom', numeroData: '05' },
  { data: '06/07', diaSemana: 'Seg', numeroData: '06' },
  { data: '07/07', diaSemana: 'Ter', numeroData: '07' },
  { data: '08/07', diaSemana: 'Qua', numeroData: '08' },
  { data: '09/07', diaSemana: 'Qui', numeroData: '09' },
];

function toAtracaoDia(a: Atracao, horario: string): AtracaoDia {
  return { atracao: a, horarioSugerido: horario };
}

export function gerarRoteiro(votos: Record<string, Record<Pessoa, TipoVoto | undefined>>): Dia[] {
  const ranking = calcularPontuacao(votos);
  const incluidas = ranking.filter(a => a.status !== 'evitar');

  const canela = incluidas.filter(a => a.localizacao === 'canela');
  const snowland = incluidas.find(a => a.id === 'snowland');
  const lumni = incluidas.find(a => a.id === 'lumni-experience');
  const noiteEmCasaAtracao = atracoes.find(a => a.id === 'noite-casa-airbnb')!;
  const paoLinguica = incluidas.find(a => a.id === 'pao-linguica');
  const chocQuente = incluidas.find(a => a.id === 'chocolate-quente-velha-bruxa');
  const galeto = incluidas.find(a => a.id === 'galeto-gauchao');

  const usadas = new Set<string>();
  const dias: Dia[] = DIAS_VIAGEM.map(d => ({
    ...d,
    atracoesManhaAlmoco: [],
    atracoesTarde: [],
    atracaoNoite: null,
    noiteEmCasa: false,
    custoEstimado: 0,
    iconeClima: '☁️',
  }));

  const markUsed = (id: string) => usadas.add(id);
  const isUsed = (id: string) => usadas.has(id);

  // DIA 1 (02/07) — chegada, passeio leve
  if (paoLinguica && !isUsed(paoLinguica.id)) {
    dias[0].atracoesManhaAlmoco.push(toAtracaoDia(paoLinguica, '12h'));
    markUsed(paoLinguica.id);
  }
  const noiteD1 = incluidas.find(a => a.periodoIdeal === 'noite' && !isUsed(a.id) && a.id !== 'noite-casa-airbnb');
  if (noiteD1) {
    dias[0].atracaoNoite = toAtracaoDia(noiteD1, '19h');
    markUsed(noiteD1.id);
  }

  // DIA 2 (03/07) — Snowland + Lumni
  if (snowland && !isUsed(snowland.id)) {
    dias[1].atracoesManhaAlmoco.push(toAtracaoDia(snowland, '9h'));
    markUsed(snowland.id);
  }
  if (lumni && !isUsed(lumni.id)) {
    dias[1].atracaoNoite = toAtracaoDia(lumni, '18h');
    markUsed(lumni.id);
  }

  // DIA 3 (04/07) — DIA EM CANELA
  let canelaManhaCount = 0;
  for (const a of canela) {
    if (isUsed(a.id)) continue;
    if (a.periodoIdeal === 'manha' && canelaManhaCount < 2) {
      dias[2].atracoesManhaAlmoco.push(toAtracaoDia(a, canelaManhaCount === 0 ? '9h' : '11h'));
      markUsed(a.id);
      canelaManhaCount++;
    }
  }
  let canelaTardeCount = 0;
  for (const a of canela) {
    if (isUsed(a.id) || canelaTardeCount >= 2) continue;
    if (a.periodoIdeal === 'tarde' || a.periodoIdeal === 'qualquer') {
      dias[2].atracoesTarde.push(toAtracaoDia(a, canelaTardeCount === 0 ? '14h' : '16h'));
      markUsed(a.id);
      canelaTardeCount++;
    }
  }
  // restante de canela
  for (const a of canela) {
    if (isUsed(a.id)) continue;
    if (dias[2].atracoesTarde.length < 3) {
      dias[2].atracoesTarde.push(toAtracaoDia(a, '15h'));
      markUsed(a.id);
    }
  }

  // DIA 4 (05/07) — Galeto + 2 atrações + jantar temático
  if (galeto && !isUsed(galeto.id)) {
    dias[3].atracoesManhaAlmoco.push(toAtracaoDia(galeto, '12h'));
    markUsed(galeto.id);
  }
  let d4Count = 0;
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite' || d4Count >= 1) continue;
    dias[3].atracoesTarde.push(toAtracaoDia(a, '15h'));
    markUsed(a.id);
    d4Count++;
  }
  const noiteD4 = incluidas.find(a => a.periodoIdeal === 'noite' && !isUsed(a.id) && a.id !== 'noite-casa-airbnb');
  if (noiteD4) {
    dias[3].atracaoNoite = toAtracaoDia(noiteD4, '19h');
    markUsed(noiteD4.id);
  }

  // DIA 5 (06/07) — Noite em casa
  let d5Count = 0;
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite' || d5Count >= 2) continue;
    if (a.periodoIdeal === 'manha' && dias[4].atracoesManhaAlmoco.length < 1) {
      dias[4].atracoesManhaAlmoco.push(toAtracaoDia(a, '10h'));
      markUsed(a.id);
      d5Count++;
    } else if (dias[4].atracoesTarde.length < 1) {
      dias[4].atracoesTarde.push(toAtracaoDia(a, '15h'));
      markUsed(a.id);
      d5Count++;
    }
  }
  dias[4].noiteEmCasa = true;
  dias[4].atracaoNoite = toAtracaoDia(noiteEmCasaAtracao, '20h');

  // DIA 6 (07/07) — Atrações restantes + café colonial
  if (chocQuente && !isUsed(chocQuente.id)) {
    dias[5].atracoesTarde.push(toAtracaoDia(chocQuente, '16h'));
    markUsed(chocQuente.id);
  }
  let d6MCount = 0;
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite' || d6MCount >= 2) continue;
    if (a.periodoIdeal === 'manha' || a.periodoIdeal === 'qualquer') {
      dias[5].atracoesManhaAlmoco.push(toAtracaoDia(a, d6MCount === 0 ? '9h' : '11h'));
      markUsed(a.id);
      d6MCount++;
    }
  }
  let d6TCount = dias[5].atracoesTarde.length;
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite' || d6TCount >= 2) continue;
    dias[5].atracoesTarde.push(toAtracaoDia(a, '14h'));
    markUsed(a.id);
    d6TCount++;
  }
  const noiteD6 = incluidas.find(a => a.periodoIdeal === 'noite' && !isUsed(a.id) && a.id !== 'noite-casa-airbnb');
  if (noiteD6) {
    dias[5].atracaoNoite = toAtracaoDia(noiteD6, '19h');
    markUsed(noiteD6.id);
  }

  // DIA 7 (08/07) — Lumni (se não foi) + Noite em casa
  const lumniRestante = !isUsed('lumni-experience') ? atracoes.find(a => a.id === 'lumni-experience') : null;
  if (lumniRestante) {
    dias[6].atracaoNoite = toAtracaoDia(lumniRestante, '18h');
    markUsed('lumni-experience');
  } else {
    dias[6].noiteEmCasa = true;
    dias[6].atracaoNoite = toAtracaoDia(noiteEmCasaAtracao, '20h');
  }
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite') continue;
    if (dias[6].atracoesManhaAlmoco.length < 1) {
      dias[6].atracoesManhaAlmoco.push(toAtracaoDia(a, '10h'));
      markUsed(a.id);
    } else if (dias[6].atracoesTarde.length < 1) {
      dias[6].atracoesTarde.push(toAtracaoDia(a, '15h'));
      markUsed(a.id);
    }
  }

  // DIA 8 (09/07) — Manhã leve + saída às 15h
  for (const a of incluidas) {
    if (isUsed(a.id) || a.periodoIdeal === 'noite') continue;
    if (dias[7].atracoesManhaAlmoco.length < 2) {
      dias[7].atracoesManhaAlmoco.push(toAtracaoDia(a, dias[7].atracoesManhaAlmoco.length === 0 ? '9h' : '11h'));
      markUsed(a.id);
    }
  }
  if (galeto && !isUsed(galeto.id)) {
    dias[7].atracoesManhaAlmoco.push(toAtracaoDia(galeto, '12h30'));
    markUsed(galeto.id);
  }

  // Calcular custos
  for (const dia of dias) {
    let custo = 0;
    [...dia.atracoesManhaAlmoco, ...dia.atracoesTarde].forEach(ad => {
      custo += ad.atracao.precoAdulto * 4;
    });
    if (dia.atracaoNoite) custo += dia.atracaoNoite.atracao.precoAdulto * 4;
    dia.custoEstimado = custo;
  }

  return dias;
}

export function gerarTextoWhatsApp(dias: Dia[]): string {
  let texto = '🏔️ *ROTEIRO GRAMADO 2026* 🏔️\n02 a 09 de Julho · Serra Gaúcha\n\n';

  for (const dia of dias) {
    texto += `📅 *${dia.diaSemana}, ${dia.data}*\n`;
    for (const ad of dia.atracoesManhaAlmoco) {
      texto += `  🕙 ${ad.horarioSugerido} — ${ad.atracao.emoji} ${ad.atracao.nome}\n`;
    }
    for (const ad of dia.atracoesTarde) {
      texto += `  🕒 ${ad.horarioSugerido} — ${ad.atracao.emoji} ${ad.atracao.nome}\n`;
    }
    if (dia.atracaoNoite) {
      const icone = dia.noiteEmCasa ? '🏠' : '🌙';
      texto += `  ${icone} ${dia.atracaoNoite.horarioSugerido} — ${dia.atracaoNoite.atracao.emoji} ${dia.atracaoNoite.atracao.nome}\n`;
    }
    if (dia.custoEstimado > 0) {
      texto += `  💰 ~R$ ${dia.custoEstimado.toLocaleString('pt-BR')} (grupo)\n`;
    }
    texto += '\n';
  }

  texto += '_Gerado pelo app Gramado 2026_ ⛰️';
  return texto;
}
