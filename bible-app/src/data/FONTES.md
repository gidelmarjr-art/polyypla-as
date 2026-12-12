# Fontes dos textos bíblicos

## Traduções livres preparadas (guardadas em `Polypla/_versoes-livres/`)

**Situação em 12/12/2026:** o site voltou a usar as 27 traduções originais (português, inglês e espanhol,
descritas mais abaixo, em "Arquivo"), com link privado. A maioria delas tem direitos reservados.
Antes de abrir o site ao público, troque pelas traduções livres abaixo (a configuração pronta está em
`_versoes-livres/versions-livres.js`) ou obtenha autorização das editoras (ex.: API.Bible para ARA,
NAA, NTLH e NVT; acordo direto com a Biblica para a NVI).

| Arquivo | Tradução | Licença | Origem |
|---|---|---|---|
| `pt_nbv` | Biblica® Open Nova Bíblia Viva (2007) | CC BY-SA 4.0 | eBible.org `poronbv` |
| `pt_bpm` | Bíblia Portuguesa Mundial | Domínio público | eBible.org `porbrbsl` |
| `pt_blivre` | Bíblia Livre (2018) | CC BY 3.0 BR | eBible.org `porbr2018` |
| `en_bbe` | Bible in Basic English | Domínio público | eBible.org `engBBE` |
| `en_web` | World English Bible | Domínio público | eBible.org `engwebp` |
| `en_bsb` | Berean Standard Bible | Domínio público | eBible.org `engbsb` |
| `en_lsv` | Literal Standard Version | CC BY-SA 4.0 | eBible.org `englsv` |
| `en_kjv` | King James Version (1769) | Domínio público | eBible.org `eng-kjv2006` |
| `en_asv` | American Standard Version (1901) | Domínio público | eBible.org `eng-asv` |
| `en_ylt` | Young's Literal Translation | Domínio público | eBible.org `engylt` |
| `en_darby` | Darby Translation | Domínio público | eBible.org `engDBY` |
| `es_pddpt` | Palabra de Dios para ti | CC BY 4.0 | eBible.org `spapddpt` |
| `es_bes` | La Biblia en Español Sencillo | Domínio público | eBible.org `spabes` |
| `es_vbl` | Versión Biblia Libre | CC BY-SA 4.0 | eBible.org `spavbl` |
| `es_blm` | Santa Biblia libre para el mundo | Domínio público | eBible.org `spablm` |
| `es_rvg` | Reina Valera Gómez | Distribuição gratuita autorizada, sem alterar o texto e sem fins lucrativos | eBible.org `sparvg` |
| `es_rv1909` | Reina-Valera 1909 | Domínio público | github.com/maatheusgois/bible |

- Arquivos baixados de `https://ebible.org/Scriptures/<id>_vpl.zip` (um versículo por linha) e convertidos
  para o formato do projeto. Só foram removidos os sinais de parágrafo (¶) da KJV; o texto não foi alterado.
- Livros deuterocanônicos ficam de fora. A Bíblia de Genebra (1599) e a RV1909 do eBible foram
  descartadas por terem numeração de versículos muito diferente.
- **Atribuição:** as licenças CC exigem crédito. Ele aparece no fim de cada capítulo no leitor
  (`credit`/`license` em `src/lib/versions.js`) e no rodapé da landing.
- Divergências restantes são de numeração normal entre traduções (1 Sm 20, 1 Rs 22, 2 Co 13, 3 Jo, Ap 12;
  Rm 14 e 16 na WEB/BPM/BLM, que seguem outra divisão).

---

# Em uso no site: as 27 traduções (direitos reservados, exceto KJV, ASV e RV1909)

## Origem dos textos bíblicos

Formato de todos os arquivos: lista com os 66 livros `{ abbrev, name, chapters }`, em que
`chapters` é uma lista de capítulos e cada capítulo é uma lista de versículos (texto).

| Arquivo | Versão | Origem |
|---|---|---|
| ARA, ARC, NVI, NAA, aa, acf | — | já existiam no projeto |
| NVT.json | Nova Versão Transformadora | github.com/damarals/biblias (release `NVT.json`) |
| NTLH.json | Nova Tradução na Linguagem de Hoje | github.com/damarals/biblias (release `NTLH.json`) |
| KJA.json | King James Atualizada | github.com/damarals/biblias (release `KJA.json`) |

Baixados em 12/12/2026. Os direitos de cada tradução pertencem às suas editoras.

## Ajustes feitos na NTLH

- A NTLH agrupa versículos (ex.: `[9-10] Esta é a história de Noé…`). A fonte repetia o
  bloco em cada posição; mantivemos o texto só na primeira e deixamos as seguintes vazias
  (`""`). O leitor mostra o número como "9–10" e usa as posições vazias só para a sincronia.
- 2 Samuel vinha com 38 capítulos: o bloco `[24-39]` do capítulo 23 vazou para o 24 e para
  14 capítulos falsos. Corrigido para 24 capítulos (23 com 39 versículos, 24 com 25).

Diferenças restantes de numeração (ex.: 1 Sm 20:42, Ap 12:18, Jo 7:53 ausente na NTLH) são
normais entre traduções e também aparecem nas outras versões.

## Inglês e espanhol (dezembro de 2026)

Uma equivalente de cada versão em português, na mesma ordem (`src/lib/versions.js`).
Os arquivos se chamam `en_<id>.json` e `es_<id>.json` e têm o mesmo formato dos demais.

| Português | Inglês | Espanhol |
|---|---|---|
| NVI | NIV (`en_niv`) | NVI (`es_nvi`) |
| NVT | NLT (`en_nlt`) | NTV (`es_ntv`) |
| NTLH | GNT, edição US 2001 (`en_gntd`) | PDT (`es_pdt`) |
| NAA | ESV (`en_esv`) | LBLA (`es_lbla`) |
| ARA | NASB 1995 (`en_nasb`) | Reina-Valera 1960 (`es_rv1960`) |
| ARC | ASV 1901 (`en_asv`) | Reina-Valera 1909 (`es_rv1909`) |
| AA | RSV 1952 (`en_rsv`) | La Biblia Textual 3ª ed. (`es_btx3`) |
| ACF | KJV 1769 (`en_kjv`) | Reina Valera Gómez 2004 (`es_rv2004`) |
| KJA | NKJV (`en_nkjv`) | Nueva Traducción BibliaTodo (`es_ntbt`) |

### Origem

- bolls.life (`https://bolls.life/static/translations/<SIGLA>.zip`): NLT, GNTD, ESV, NASB, ASV, RSV,
  KJV, NKJV, NTV, PDT, LBLA, RV1960, BTX3, RV2004, NTBT.
- NIV: github.com/aruljohn/Bible-niv (um arquivo por livro). No bolls.life a NIV e a NVI em espanhol
  foram substituídas por um aviso de que a Biblica proibiu a publicação.
- NVI em espanhol: github.com/DavidGarrido/bibliaNBVOffline (`bible-nvi.json`).
- Reina-Valera 1909: github.com/maatheusgois/bible (`versions/es/rvr.json`).

### Limpeza feita na conversão

- Removidos números Strong (`<S>`), notas (`<sup>`), quebras e demais tags HTML.
- Títulos de seção embutidos no texto removidos: PDT (`<p align=center>`), NLT e ESV (`<b>`).
- Aspas que embrulhavam versículos inteiros (PDT, NASB, RSV) e a marca `'` no início dos versículos
  da NASB removidas. Crases usadas como apóstrofo na NIV viraram `’`.
- KJV: retirados os acréscimos gregos de Ester 10:4-13 e os livros apócrifos.
- Versículos juntados (NLT, GNT, NTV, PDT) seguem a regra da NTLH: o texto fica no primeiro com o
  prefixo `[a-b]` e os seguintes ficam vazios. Na GNT isso vale também para o fim do capítulo
  (ex.: 2 Sm 23:24-39).
- Versículos omitidos por crítica textual (ex.: Mt 17:21 na ESV, NIV e RSV) ficam vazios, sem prefixo.
- A La Biblia Textual não traz Marcos 16:9-20.

Todas têm 66 livros e 1.189 capítulos. As divergências restantes são de numeração
(1 Sm 20, 1 Rs 22, 2 Co 13, 3 Jo, Ap 12), como nas versões em português.

### Direitos

Domínio público: KJV, ASV e Reina-Valera 1909 (a Reina Valera Gómez provavelmente também é de uso livre).
As demais pertencem às editoras (Biblica, Tyndale, Crossway, Lockman, Thomas Nelson, American Bible
Society, National Council of Churches, Sociedades Bíblicas Unidas, Centro Mundial de Traducción
de la Biblia, entre outras).
