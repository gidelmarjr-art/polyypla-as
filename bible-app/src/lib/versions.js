/** As nove traduções disponíveis. O leitor mostra até seis colunas ao mesmo tempo. */
export const MAX_COLUMNS = 6;

export const VERSIONS = [
  {
    id: 'nvi',
    sigla: 'NVI',
    name: 'Nova Versão Internacional',
    note: 'Português contemporâneo, com foco no sentido de cada frase.',
  },
  {
    id: 'nvt',
    sigla: 'NVT',
    name: 'Nova Versão Transformadora',
    note: 'Linguagem atual e fluente, que prioriza transmitir o sentido.',
  },
  {
    id: 'ntlh',
    sigla: 'NTLH',
    name: 'Nova Tradução na Linguagem de Hoje',
    note: 'Português simples e direto, bom para leitura corrida.',
  },
  {
    id: 'naa',
    sigla: 'NAA',
    name: 'Nova Almeida Atualizada',
    note: 'A tradição de Almeida revista para o português de hoje.',
  },
  {
    id: 'ara',
    sigla: 'ARA',
    name: 'Almeida Revista e Atualizada',
    note: 'Tradução próxima da forma do original, em linguagem clássica.',
  },
  {
    id: 'arc',
    sigla: 'ARC',
    name: 'Almeida Revista e Corrigida',
    note: 'A Almeida mais tradicional, de vocabulário antigo e solene.',
  },
  {
    id: 'aa',
    sigla: 'AA',
    name: 'Almeida Revisada',
    note: 'Revisão da tradução de Almeida, fiel à estrutura do texto.',
  },
  {
    id: 'acf',
    sigla: 'ACF',
    name: 'Almeida Corrigida Fiel',
    note: 'Revisão de Almeida que segue o Texto Recebido.',
  },
  {
    id: 'kja',
    sigla: 'KJA',
    name: 'King James Atualizada',
    note: 'A tradição da King James de 1611 em português atual.',
  },
];

/** As seis versões do comparador do hero, da mais livre à mais formal. */
export const HERO_VERSIONS = ['ntlh', 'nvt', 'nvi', 'naa', 'ara', 'arc'];

export const VERSION_BY_ID = Object.fromEntries(VERSIONS.map((v) => [v.id, v]));
