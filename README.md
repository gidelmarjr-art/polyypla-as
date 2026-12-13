# Polypla · A Bíblia em seis colunas

O Polypla é um site para comparar traduções da Bíblia lado a lado. Ele abre o mesmo capítulo em até
seis traduções ao mesmo tempo, e a rolagem das colunas acompanha versículo por versículo.

O nome vem das Bíblias poliglotas, como a Hexapla de Orígenes e a Poliglota Complutense, que já
punham vários textos em colunas na mesma página.

<div align="center">
  <img src="polypla.png" alt="O leitor do Polypla com várias traduções lado a lado" width="100%" />
</div>

## O que o site tem

### Página inicial (`/`)
- **Comparador:** o mesmo versículo em seis traduções, com as palavras que mudam de uma para
  outra marcadas em vermelho. Há cinco versículos para escolher (Gn 1:1, Sl 23:1, Pv 3:5,
  Jo 1:1, Jo 3:16) e abas para português, inglês e espanhol.
- **Seções:**
  - Como funciona.
  - A história das Bíblias poliglotas, com imagens históricas.
  - As nove traduções em português, cada uma com Salmos 23:1 e as equivalentes em inglês e espanhol.
  - Perguntas frequentes.
- **Animações:** entrada em cascata e título letra a letra. Todas respeitam a preferência do sistema
  por movimento reduzido.

### Leitor (`/biblia`)
- **Colunas:** de duas a seis colunas, cada uma com sua tradução, que pode ser trocada no topo da
  coluna.
- **Rolagem sincronizada:** a coluna que você rola puxa as outras para o mesmo versículo. Dá para
  desligar.
- **Seletores de livro e capítulo:**
  - Busca de livros, que ignora acentos.
  - Separação entre Antigo e Novo Testamento.
  - Grade de capítulos.
  - Os seletores funcionam pelo teclado.
- **Seletor de versão:** separado por língua (Português, English, Español).
- **Link direto:** a URL guarda o capítulo, como `/biblia?livro=jo&cap=3`, e o navegador lembra as
  colunas escolhidas.
- **Celular:**
  - Botão "Ler deitado", que entra em tela cheia e trava a tela na horizontal quando o aparelho
    permite.
  - Layout próprio para o celular deitado, com até três colunas.
  - O versículo que estava aberto continua no lugar quando o celular gira.
- **Tema:** claro ou escuro.
- **Créditos:** o crédito de cada tradução aparece no fim do capítulo.

## Traduções (27)

| Português | Inglês | Espanhol |
|---|---|---|
| NVI · Nova Versão Internacional | NIV · New International Version | NVI · Nueva Versión Internacional |
| NVT · Nova Versão Transformadora | NLT · New Living Translation | NTV · Nueva Traducción Viviente |
| NTLH · Nova Tradução na Linguagem de Hoje | GNT · Good News Translation | PDT · Palabra de Dios para Todos |
| NAA · Nova Almeida Atualizada | ESV · English Standard Version | LBLA · La Biblia de las Américas |
| ARA · Almeida Revista e Atualizada | NASB · New American Standard Bible (1995) | RVR1960 · Reina-Valera 1960 |
| ARC · Almeida Revista e Corrigida | ASV · American Standard Version | RV1909 · Reina-Valera 1909 |
| AA · Almeida Revisada | RSV · Revised Standard Version | BTX · La Biblia Textual |
| ACF · Almeida Corrigida Fiel | KJV · King James Version | RVG · Reina Valera Gómez |
| KJA · King James Atualizada | NKJV · New King James Version | NTBT · Nueva Traducción BibliaTodo |

Cada linha reúne traduções de estilo parecido, da mais livre à mais formal. A origem de cada
arquivo e os ajustes feitos na conversão estão em
[`bible-app/src/data/FONTES.md`](bible-app/src/data/FONTES.md).

### Direitos autorais

A maior parte dessas traduções tem **direitos reservados** pelas editoras. Só a KJV, a ASV e a
RV1909 são de domínio público. Por isso esta versão do site deve ficar com **acesso privado** até
haver autorização.

Para uma versão pública existem dois caminhos:
- **Traduções livres:** trocar as traduções por 17 traduções de domínio público ou com licença livre. Os
  arquivos e a configuração já estão prontos na pasta `_versoes-livres`, fora deste repositório.
- **Licença:** obter licença das editoras, por exemplo via [API.Bible](https://api.bible) (ARA, NAA,
  NTLH, NVT) ou acordo direto com a Biblica (NVI).

## Tecnologias

- **Base:** React 19, Vite 7 e Zustand 5.
- **Estilos:** CSS puro, com variáveis de tema e sem framework de UI.
- **Rotas:** um roteador próprio com `history.pushState`. O Vercel (`vercel.json`) e o Netlify
  (`public/_redirects`) mandam `/biblia` para o `index.html`.
- **Textos bíblicos:** arquivos JSON carregados sob demanda, um por tradução, para que o site só
  baixe as versões abertas.

## Como rodar

Requer Node 22.18 ou mais recente.

```bash
cd bible-app
npm install
npm run dev        # http://localhost:5173
```

Para testar a versão de produção:

```bash
npm run build
npm run preview    # http://localhost:4173
```

## Estrutura

```
bible-app/
├── index.html              meta tags e fontes
├── public/img/             imagens históricas da landing (créditos em image-credits/)
└── src/
    ├── App.jsx             escolhe entre a landing e o leitor pela rota
    ├── landing/            página inicial e comparador de versículos
    ├── reader/             leitor em colunas e modo "ler deitado"
    ├── components/         seletores de livro, capítulo e versão; marca
    ├── motion/             componentes e CSS das animações
    ├── store/bibleStore.js carrega as traduções e guarda as colunas escolhidas
    ├── lib/versions.js     lista das traduções, créditos e versões padrão
    ├── lib/router.jsx      roteador
    └── data/               os textos bíblicos (JSON), books.json e FONTES.md
```

Para adicionar uma tradução, coloque o JSON em `src/data/` no formato
`[{ abbrev, name, chapters: [[versículo, ...], ...] }]` e acrescente a entrada em
`src/lib/versions.js`.

## Créditos das imagens

As imagens da landing vêm do Wikimedia Commons e são de domínio público ou CC0. Os autores estão
listados no rodapé do site e em `image-credits/credits.json`.
