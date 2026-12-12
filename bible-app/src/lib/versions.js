/**
 * As traduções disponíveis: nove em português e as equivalentes em inglês e espanhol.
 * O leitor mostra até seis colunas ao mesmo tempo.
 */
export const MAX_COLUMNS = 6;

export const LANGUAGES = [
  { id: 'pt', label: 'Português', short: 'PT' },
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'es', label: 'Español', short: 'ES' },
];

const PT = [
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

// Na mesma ordem das portuguesas: a n-ésima de cada idioma é a equivalente da n-ésima em português.
const EN = [
  { id: 'en_niv', sigla: 'NIV', name: 'New International Version', note: 'Inglês contemporâneo, equivalente da NVI.' },
  { id: 'en_nlt', sigla: 'NLT', name: 'New Living Translation', note: 'Inglês fluente que prioriza o sentido, equivalente da NVT.' },
  { id: 'en_gntd', sigla: 'GNT', name: 'Good News Translation', note: 'Inglês simples, equivalente da NTLH.' },
  { id: 'en_esv', sigla: 'ESV', name: 'English Standard Version', note: 'Tradução formal moderna, próxima da NAA.' },
  { id: 'en_nasb', sigla: 'NASB', name: 'New American Standard Bible', note: 'Muito literal, próxima da ARA. Edição de 1995.' },
  { id: 'en_asv', sigla: 'ASV', name: 'American Standard Version', note: 'Revisão clássica de 1901, contemporânea da ARC.' },
  { id: 'en_rsv', sigla: 'RSV', name: 'Revised Standard Version', note: 'Revisão de 1952 que segue os melhores manuscritos, como a AA.' },
  { id: 'en_kjv', sigla: 'KJV', name: 'King James Version', note: 'A King James de 1611 (edição de 1769), base do Texto Recebido como a ACF.' },
  { id: 'en_nkjv', sigla: 'NKJV', name: 'New King James Version', note: 'A King James em inglês atual, como a KJA.' },
].map((v) => ({ ...v, lang: 'en' }));

const ES = [
  { id: 'es_nvi', sigla: 'NVI', name: 'Nueva Versión Internacional', note: 'Espanhol contemporâneo, a NVI em espanhol.' },
  { id: 'es_ntv', sigla: 'NTV', name: 'Nueva Traducción Viviente', note: 'Espanhol fluente que prioriza o sentido, equivalente da NVT.' },
  { id: 'es_pdt', sigla: 'PDT', name: 'Palabra de Dios para Todos', note: 'Espanhol simples, no lugar da NTLH.' },
  { id: 'es_lbla', sigla: 'LBLA', name: 'La Biblia de las Américas', note: 'Tradução formal moderna, próxima da NAA.' },
  { id: 'es_rv1960', sigla: 'RVR1960', name: 'Reina-Valera 1960', note: 'A Reina-Valera mais lida, próxima da ARA.' },
  { id: 'es_rv1909', sigla: 'RV1909', name: 'Reina-Valera 1909', note: 'Revisão antiga e solene, contemporânea da ARC.' },
  { id: 'es_btx3', sigla: 'BTX', name: 'La Biblia Textual', note: 'Tradução que segue de perto o texto crítico, como a AA.' },
  { id: 'es_rv2004', sigla: 'RVG', name: 'Reina Valera Gómez', note: 'Revisão fiel ao Texto Recebido, como a ACF.' },
  { id: 'es_ntbt', sigla: 'NTBT', name: 'Nueva Traducción BibliaTodo', note: 'Tradução recente em espanhol atual.' },
].map((v) => ({ ...v, lang: 'es' }));

export const VERSIONS = [...PT.map((v) => ({ ...v, lang: 'pt' })), ...EN, ...ES];

/** As seis versões do comparador do hero, da mais livre à mais formal. */
export const HERO_VERSIONS = ['ntlh', 'nvt', 'nvi', 'naa', 'ara', 'arc'];

export const VERSION_BY_ID = Object.fromEntries(VERSIONS.map((v) => [v.id, v]));
