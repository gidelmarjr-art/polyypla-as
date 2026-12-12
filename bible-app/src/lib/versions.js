/**
 * As traduções disponíveis: nove em português e as equivalentes em inglês e espanhol.
 * O leitor mostra até seis colunas ao mesmo tempo.
 *
 * Atenção: a maioria tem direitos reservados (veja src/data/FONTES.md). O site está com
 * link privado; antes de abri-lo ao público, use as traduções de _versoes-livres ou obtenha
 * autorização. `credit` aparece no fim de cada coluna do leitor.
 */
export const MAX_COLUMNS = 6;

export const LANGUAGES = [
  { id: 'pt', label: 'Português', short: 'PT' },
  { id: 'en', label: 'English', short: 'EN' },
  { id: 'es', label: 'Español', short: 'ES' },
];

const PD = 'Domínio público.';
const rights = (holder) => `© ${holder}${holder.endsWith(".") ? "" : "."} Todos os direitos reservados. Uso para estudo, sem fins lucrativos.`;

const PT = [
  { id: 'nvi', sigla: 'NVI', name: 'Nova Versão Internacional', note: 'Português contemporâneo, com foco no sentido de cada frase.', credit: rights('Biblica, Inc.') },
  { id: 'nvt', sigla: 'NVT', name: 'Nova Versão Transformadora', note: 'Linguagem atual e fluente, que prioriza transmitir o sentido.', credit: rights('Tyndale House Foundation / Editora Mundo Cristão') },
  { id: 'ntlh', sigla: 'NTLH', name: 'Nova Tradução na Linguagem de Hoje', note: 'Português simples e direto, bom para leitura corrida.', credit: rights('Sociedade Bíblica do Brasil') },
  { id: 'naa', sigla: 'NAA', name: 'Nova Almeida Atualizada', note: 'A tradição de Almeida revista para o português de hoje.', credit: rights('Sociedade Bíblica do Brasil') },
  { id: 'ara', sigla: 'ARA', name: 'Almeida Revista e Atualizada', note: 'Tradução próxima da forma do original, em linguagem clássica.', credit: rights('Sociedade Bíblica do Brasil') },
  { id: 'arc', sigla: 'ARC', name: 'Almeida Revista e Corrigida', note: 'A Almeida mais tradicional, de vocabulário antigo e solene.', credit: rights('Sociedade Bíblica do Brasil') },
  { id: 'aa', sigla: 'AA', name: 'Almeida Revisada', note: 'Revisão da tradução de Almeida, fiel à estrutura do texto.', credit: rights('Imprensa Bíblica Brasileira') },
  { id: 'acf', sigla: 'ACF', name: 'Almeida Corrigida Fiel', note: 'Revisão de Almeida que segue o Texto Recebido.', credit: rights('Sociedade Bíblica Trinitariana do Brasil') },
  { id: 'kja', sigla: 'KJA', name: 'King James Atualizada', note: 'A tradição da King James de 1611 em português atual.', credit: rights('Abba Press') },
].map((v) => ({ ...v, lang: 'pt' }));

// Na mesma ordem das portuguesas: a n-ésima de cada idioma é a equivalente da n-ésima em português.
const EN = [
  { id: 'en_niv', sigla: 'NIV', name: 'New International Version', note: 'Inglês contemporâneo, equivalente da NVI.', credit: rights('Biblica, Inc.') },
  { id: 'en_nlt', sigla: 'NLT', name: 'New Living Translation', note: 'Inglês fluente que prioriza o sentido, equivalente da NVT.', credit: rights('Tyndale House Foundation') },
  { id: 'en_gntd', sigla: 'GNT', name: 'Good News Translation', note: 'Inglês simples, equivalente da NTLH.', credit: rights('American Bible Society') },
  { id: 'en_esv', sigla: 'ESV', name: 'English Standard Version', note: 'Tradução formal moderna, próxima da NAA.', credit: rights('Crossway') },
  { id: 'en_nasb', sigla: 'NASB', name: 'New American Standard Bible', note: 'Muito literal, próxima da ARA. Edição de 1995.', credit: rights('The Lockman Foundation') },
  { id: 'en_asv', sigla: 'ASV', name: 'American Standard Version', note: 'Revisão clássica de 1901, contemporânea da ARC.', credit: PD },
  { id: 'en_rsv', sigla: 'RSV', name: 'Revised Standard Version', note: 'Revisão de 1952 que segue os melhores manuscritos, como a AA.', credit: rights('National Council of the Churches of Christ in the USA') },
  { id: 'en_kjv', sigla: 'KJV', name: 'King James Version', note: 'A King James de 1611 (edição de 1769), base do Texto Recebido como a ACF.', credit: PD },
  { id: 'en_nkjv', sigla: 'NKJV', name: 'New King James Version', note: 'A King James em inglês atual, como a KJA.', credit: rights('Thomas Nelson') },
].map((v) => ({ ...v, lang: 'en' }));

const ES = [
  { id: 'es_nvi', sigla: 'NVI', name: 'Nueva Versión Internacional', note: 'Espanhol contemporâneo, a NVI em espanhol.', credit: rights('Biblica, Inc.') },
  { id: 'es_ntv', sigla: 'NTV', name: 'Nueva Traducción Viviente', note: 'Espanhol fluente que prioriza o sentido, equivalente da NVT.', credit: rights('Tyndale House Foundation') },
  { id: 'es_pdt', sigla: 'PDT', name: 'Palabra de Dios para Todos', note: 'Espanhol simples, no lugar da NTLH.', credit: rights('Centro Mundial de Traducción de la Biblia') },
  { id: 'es_lbla', sigla: 'LBLA', name: 'La Biblia de las Américas', note: 'Tradução formal moderna, próxima da NAA.', credit: rights('The Lockman Foundation') },
  { id: 'es_rv1960', sigla: 'RVR1960', name: 'Reina-Valera 1960', note: 'A Reina-Valera mais lida, próxima da ARA.', credit: rights('Sociedades Bíblicas Unidas') },
  { id: 'es_rv1909', sigla: 'RV1909', name: 'Reina-Valera 1909', note: 'Revisão antiga e solene, contemporânea da ARC.', credit: PD },
  { id: 'es_btx3', sigla: 'BTX', name: 'La Biblia Textual', note: 'Tradução que segue de perto o texto crítico, como a AA.', credit: rights('Sociedad Bíblica Iberoamericana') },
  { id: 'es_rv2004', sigla: 'RVG', name: 'Reina Valera Gómez', note: 'Revisão fiel ao Texto Recebido, como a ACF.', credit: '© Dr. Humberto Gómez Caballero. Distribuição gratuita autorizada, sem alterações.' },
  { id: 'es_ntbt', sigla: 'NTBT', name: 'Nueva Traducción BibliaTodo', note: 'Tradução recente em espanhol atual.', credit: rights('BibliaTodo') },
].map((v) => ({ ...v, lang: 'es' }));

export const VERSIONS = [...PT, ...EN, ...ES];

/** Versões do comparador do hero, por língua, da mais livre à mais formal. */
export const HERO_SETS = {
  pt: ['ntlh', 'nvt', 'nvi', 'naa', 'ara', 'arc'],
  en: ['en_gntd', 'en_nlt', 'en_niv', 'en_esv', 'en_nasb', 'en_kjv'],
  es: ['es_pdt', 'es_ntv', 'es_nvi', 'es_lbla', 'es_rv1960', 'es_rv1909'],
};
/** As seis colunas do desenho "Hoje · Polypla". */
export const HERO_VERSIONS = HERO_SETS.pt;

/** Colunas com que o leitor abre na primeira visita. */
export const DEFAULT_COLUMNS = ['nvi', 'naa', 'ara', 'arc'];

export const VERSION_BY_ID = Object.fromEntries(VERSIONS.map((v) => [v.id, v]));
