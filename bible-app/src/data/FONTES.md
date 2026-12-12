# Origem dos textos bíblicos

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
