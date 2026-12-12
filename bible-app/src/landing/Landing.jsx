import React, { useRef, useState } from 'react';
import './Landing.css';
import BOOKS from '../data/books.json';
import VERSES from './verses.json';
import { HERO_VERSIONS, VERSIONS, VERSION_BY_ID } from '../lib/versions';

const PT_VERSIONS = VERSIONS.filter((v) => v.lang === 'pt');
const EN_VERSIONS = VERSIONS.filter((v) => v.lang === 'en');
const ES_VERSIONS = VERSIONS.filter((v) => v.lang === 'es');
import { Link } from '../lib/router';
import { Scope, M, TextReveal, NavPill, Marquee, Tilt, useScrollSpring } from '../motion/motion';
import VerseCompare from './VerseCompare';
import { ThemeButton, Wordmark } from '../components/Brand';

const NAV = [
  { href: '#comparar', label: 'Comparar' },
  { href: '#historia', label: 'História' },
  { href: '#versoes', label: 'Versões' },
  { href: '#perguntas', label: 'Perguntas' },
];

const ARROW = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

/* ------------------------------------------------------------------ */

function Header({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="lp-header">
      <div className="lp-header-in">
        <Wordmark />
        <NavPill links={NAV} className="lp-nav" />
        <div className="lp-header-actions">
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
          <Link to="/biblia" className="btn btn-sm lp-header-cta">
            Abrir a Bíblia
          </Link>
          <button
            type="button"
            className="icon-btn lp-menu-btn"
            aria-expanded={open}
            aria-controls="lp-mobile-nav"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      <nav id="lp-mobile-nav" className={`lp-mobile-nav ${open ? 'is-open' : ''}`} aria-label="Seções">
        {NAV.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
        <Link to="/biblia" className="btn btn-accent" onClick={() => setOpen(false)}>
          Abrir a Bíblia {ARROW}
        </Link>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="lp-hero" aria-label="Início">
      <div className="lp-wrap lp-hero-grid">
        <div className="lp-hero-copy">
          <p className="lp-hero-note load-up" style={{ '--y': '10px', '--dur': '.5s' }}>
            Gratuito, sem cadastro e sem anúncios
          </p>
          <TextReveal as="h1" text="A Bíblia em seis colunas" className="lp-hero-title" />
          <p className="lp-hero-lead load-up" style={{ '--d': '.45s' }}>
            Polypla abre até seis de 27 traduções, em português, inglês e espanhol, lado a lado no mesmo capítulo. Role uma
            coluna e todas acompanham.
          </p>
          <div className="lp-hero-actions load-up" style={{ '--d': '.6s' }}>
            <Link to="/biblia" className="btn btn-accent">
              Abrir a Bíblia {ARROW}
            </Link>
            <a href="#comparar" className="btn btn-ghost">
              Ver como funciona
            </a>
          </div>
          <p className="lp-hero-facts load-up" style={{ '--d': '.7s' }}>
            <span><strong>66</strong> livros</span>
            <span><strong>1.189</strong> capítulos</span>
            <span><strong>27</strong> traduções</span>
          </p>
        </div>

        <div className="lp-hero-panel load-up" style={{ '--d': '.75s', '--y': '30px', '--dur': '.8s' }}>
          <Tilt factor={30}>
            <VerseCompare />
          </Tilt>
        </div>
      </div>
    </section>
  );
}

function BooksBand() {
  const at = BOOKS.slice(0, 39);
  const nt = BOOKS.slice(39);
  const chip = (b) => (
    <span className="lp-book">{b.name}</span>
  );
  return (
    <section className="lp-books" aria-labelledby="books-title">
      <h2 id="books-title" className="sr-only">
        Os 66 livros da Bíblia
      </h2>
      <Marquee items={at} duration={60} renderItem={chip} label="Antigo Testamento" />
      <Marquee items={nt} duration={45} reverse renderItem={chip} label="Novo Testamento" />
    </section>
  );
}

const FEATURES = [
  ['Rolagem sincronizada', 'Role qualquer coluna e as outras param no mesmo versículo.'],
  ['Você escolhe as versões', 'Escolha entre 27 traduções em três línguas e mostre de duas a seis por vez.'],
  ['Navegação de capítulo', 'Livro, capítulo e as setas de anterior e próximo sempre à mão.'],
  ['Claro ou escuro', 'Papel claro de dia, tinta escura à noite. A escolha fica salva.'],
  ['Feito para o celular', 'No telefone, as colunas deslizam para o lado, uma por vez.'],
  ['Endereço do capítulo', 'O link guarda o livro e o capítulo para você compartilhar.'],
];

function Compare() {
  const stage = useRef(null);
  useScrollSpring(stage);
  const jo = VERSES.find((v) => v.ref === 'João 1:1');

  return (
    <Scope as="section" id="comparar" className="lp-section lp-compare" aria-labelledby="compare-title">
      <div className="lp-wrap">
        <div className="lp-compare-head">
          <M as="h2" id="compare-title" d={0.1} className="lp-h2">
            Veja onde as traduções divergem
          </M>
          <M as="p" d={0.2} className="lp-lead">
            Uma leitura só esconde as escolhas de quem traduziu. Duas colunas, lado a lado, mostram
            cada uma delas.
          </M>
        </div>

        <div className="lp-converge" ref={stage}>
          <figure className="lp-converge-col lp-converge-l">
            <figcaption>ARA · João 1:1</figcaption>
            <blockquote>{jo.texts.ara}</blockquote>
          </figure>
          <figure className="lp-converge-col lp-converge-r">
            <figcaption>NVI · João 1:1</figcaption>
            <blockquote>{jo.texts.nvi}</blockquote>
          </figure>
        </div>

        <ul className="lp-features">
          {FEATURES.map(([t, d], i) => (
            <M as="li" key={t} d={0.1 + i * 0.1}>
              <h3>{t}</h3>
              <p>{d}</p>
            </M>
          ))}
        </ul>
      </div>
    </Scope>
  );
}

const HISTORY = [
  {
    year: 'c. 245',
    title: 'Hexapla de Orígenes',
    text: 'Seis colunas lado a lado: o texto hebraico, sua transliteração em letras gregas e quatro traduções gregas. Sobreviveu só em fragmentos.',
  },
  {
    year: 'Século IV',
    title: 'Códice Sinaítico',
    text: 'Um dos manuscritos mais antigos da Bíblia em grego, escrito à mão em quatro colunas por página.',
    img: '/img/codice-sinaitico.jpg',
    w: 1400,
    h: 1050,
    alt: 'O Códice Sinaítico aberto numa vitrine, com quatro colunas de texto grego em cada página',
  },
  {
    year: 'c. 1455',
    title: 'Bíblia de Gutenberg',
    text: 'O primeiro grande livro impresso com tipos móveis na Europa, em duas colunas de 42 linhas.',
    img: '/img/gutenberg-genesis.jpg',
    w: 996,
    h: 1400,
    alt: 'Página de abertura do Gênesis na Bíblia de Gutenberg, em duas colunas com iluminuras',
  },
  {
    year: '1514–1517',
    title: 'Poliglota Complutense',
    text: 'Hebraico, latim e grego lado a lado, com o aramaico ao pé da página. A imagem mostra Gênesis 1.',
    img: '/img/complutense-genesis.jpg',
    w: 977,
    h: 1400,
    alt: 'Gênesis 1 na Poliglota Complutense: colunas em grego, latim e hebraico, e o aramaico embaixo',
  },
  {
    year: '1569–1572',
    title: 'Bíblia Régia de Antuérpia',
    text: 'Impressa por Christophe Plantin, ampliou a Complutense e acrescentou o siríaco às colunas.',
    img: '/img/biblia-regia.jpg',
    w: 1400,
    h: 1140,
    alt: 'Frontispício gravado da Bíblia Régia, com o título Biblia Sacra entre colunas',
  },
  {
    year: '1628–1645',
    title: 'Poliglota de Paris',
    text: 'Dez volumes enormes, com o samaritano e o árabe entre as línguas comparadas.',
    img: '/img/poliglota-paris.jpg',
    w: 1400,
    h: 947,
    alt: 'Volume aberto da Poliglota de Paris no livro de Gênesis, com colunas em latim, grego e hebraico',
  },
];

const HEXAPLA = ['Hebraico', 'Transliteração', 'Áquila', 'Símaco', 'Septuaginta', 'Teodócio'];

function HexaplaDrawing({ cols = HEXAPLA, now = false, label = 'As seis colunas da Hexapla, desenhadas lado a lado' }) {
  // Desenho das seis colunas (não existe foto da Hexapla).
  return (
    <div className={`lp-hexapla ${now ? 'is-now' : ''}`} role="img" aria-label={label}>
      {cols.map((c, i) => (
        <div key={c} className="lp-hexapla-col" style={{ '--i': i }}>
          <span>{c}</span>
          {Array.from({ length: 11 }, (_, k) => (
            <i key={k} style={{ width: `${62 + ((k * 37 + i * 13) % 38)}%` }} />
          ))}
        </div>
      ))}
    </div>
  );
}

function History() {
  return (
    <section id="historia" className="lp-section lp-history" aria-labelledby="history-title">
      <div className="lp-wrap">
        <Scope as="div" className="lp-history-head">
          <M as="h2" id="history-title" d={0.1} className="lp-h2">
            Uma ideia com quase dois mil anos
          </M>
          <M as="p" d={0.2} className="lp-lead">
            Comparar traduções em colunas não nasceu na tela. Estudiosos fazem isso há séculos, à
            mão e depois em tipos móveis. O nome Polypla vem daí: muitas colunas, como a Hexapla.
          </M>
        </Scope>

        <ol className="lp-timeline">
          {HISTORY.map((h, i) => (
            <Scope as="li" key={h.title} amount={0.25} className={`lp-era ${i % 2 ? 'is-flip' : ''}`}>
              <M v={i % 2 ? 'right' : 'left'} className="lp-era-media">
                {h.img ? (
                  <div className="lp-era-frame">
                    <img src={h.img} width={h.w} height={h.h} alt={h.alt} loading="lazy" decoding="async" />
                  </div>
                ) : (
                  <HexaplaDrawing />
                )}
              </M>
              <div className="lp-era-copy">
                <M as="p" d={0.1} className="lp-era-year">
                  {h.year}
                </M>
                <M as="h3" d={0.15} className="lp-era-title">
                  {h.title}
                </M>
                <M as="p" d={0.25} className="lp-era-text">
                  {h.text}
                </M>
              </div>
            </Scope>
          ))}
          <Scope as="li" amount={0.3} className="lp-era lp-era-now is-flip">
            <M v="right" className="lp-era-media">
              <HexaplaDrawing
                now
                cols={HERO_VERSIONS.map((id) => VERSION_BY_ID[id].sigla)}
                label={`Seis colunas do Polypla: ${HERO_VERSIONS.map((id) => VERSION_BY_ID[id].sigla).join(', ')}`}
              />
            </M>
            <div className="lp-era-copy">
              <M as="p" d={0} className="lp-era-year">
                Hoje
              </M>
              <M as="h3" d={0.1} className="lp-era-title">
                Polypla
              </M>
              <M as="p" d={0.2} className="lp-era-text">
                27 traduções em três línguas, até seis na mesma tela, de graça, no computador ou no celular.
              </M>
              <M d={0.3}>
                <Link to="/biblia" className="btn btn-accent">
                  Abrir a Bíblia {ARROW}
                </Link>
              </M>
            </div>
          </Scope>
        </ol>
      </div>
    </section>
  );
}

function Versions() {
  const sl = VERSES.find((v) => v.ref === 'Salmos 23:1');
  return (
    <Scope as="section" id="versoes" className="lp-section lp-versions" aria-labelledby="versions-title">
      <div className="lp-wrap lp-versions-grid">
        <div className="lp-versions-aside">
          <M as="h2" id="versions-title" d={0.1} className="lp-h2">
            Nove traduções, três línguas
          </M>
          <M as="p" d={0.2} className="lp-lead">
            Da Almeida clássica e da King James ao português de hoje. Ao lado de cada uma, Salmos
            23:1 como ela o traduz e as equivalentes em inglês e espanhol, para comparar também
            entre línguas.
          </M>
          <M d={0.1} className="lp-versions-photo">
            <img
              src="/img/complutense-aberta.jpg"
              width="1400"
              height="1162"
              alt="A Poliglota Complutense aberta no livro de Ester, com colunas em hebraico, latim e grego"
              loading="lazy"
              decoding="async"
            />
          </M>
        </div>
        <ul className="lp-versions-list">
          {PT_VERSIONS.map((v, i) => (
            <M as="li" key={v.id} d={0.1 + i * 0.1} className="lp-version">
              <span className="lp-version-sigla">{v.sigla}</span>
              <div>
                <h3>{v.name}</h3>
                <p className="lp-version-note">{v.note}</p>
                <blockquote className="lp-version-verse">{sl.texts[v.id]}</blockquote>
                <p className="lp-version-langs">
                  <span>
                    Inglês <strong>{EN_VERSIONS[i].sigla}</strong>
                  </span>
                  <span>
                    Espanhol <strong>{ES_VERSIONS[i].sigla}</strong>
                  </span>
                </p>
              </div>
            </M>
          ))}
        </ul>
      </div>
    </Scope>
  );
}

function HowItWorks() {
  const steps = [
    ['Escolha o livro e o capítulo', 'Os 66 livros numa lista só, de Gênesis a Apocalipse.'],
    ['Monte as colunas', 'Mostre de duas a seis das 27 traduções e troque qualquer uma no topo da coluna.'],
    ['Leia em paralelo', 'Role uma coluna e as outras seguem no mesmo versículo.'],
  ];
  return (
    <Scope as="section" className="lp-section lp-how" aria-labelledby="how-title">
      <div className="lp-wrap">
        <M as="h2" id="how-title" d={0.1} className="lp-h2">
          Do Gênesis ao Apocalipse em três passos
        </M>
        <ol className="lp-steps">
          {steps.map(([t, d], i) => (
            <M as="li" key={t} d={0.2 + i * 0.1} className="lp-step">
              <h3>{t}</h3>
              <p>{d}</p>
              {i < steps.length - 1 && (
                <svg className="lp-step-line" viewBox="0 0 160 20" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 10 H160" stroke="var(--line)" strokeWidth="2" fill="none" />
                  <path
                    className="loop-dash"
                    style={{ '--atraso': `${i * 1.3}s` }}
                    d="M0 10 H160"
                    stroke="var(--accent)"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              )}
            </M>
          ))}
        </ol>
      </div>
    </Scope>
  );
}

const FAQ = [
  [
    'O Polypla é gratuito?',
    'Sim. Não há assinatura, cadastro nem anúncios. É um projeto de estudo pessoal e acadêmico, sem fins lucrativos.',
  ],
  [
    'Preciso instalar alguma coisa?',
    'Não. Funciona direto no navegador do computador, do tablet e do celular.',
  ],
  [
    'Quais traduções estão disponíveis?',
    'Em português: NVI, NVT, NTLH, NAA, ARA, ARC, AA (Almeida Revisada), ACF e KJA (King James Atualizada). Em inglês: NIV, NLT, GNT, ESV, NASB, ASV, RSV, KJV e NKJV. Em espanhol: NVI, NTV, PDT, LBLA, Reina-Valera 1960 e 1909, La Biblia Textual, Reina Valera Gómez e NTBT. Todas cobrem os 66 livros.',
  ],
  [
    'Posso escolher quais versões aparecem?',
    'Sim. No leitor você define quantas colunas quer ver, de duas a seis, e escolhe a tradução de cada uma pelo seletor no topo da coluna, que separa as versões por língua.',
  ],
  [
    'Como funciona a rolagem sincronizada?',
    'Ao rolar uma coluna, as outras se posicionam no mesmo versículo, mesmo quando os textos têm tamanhos diferentes. Dá para desligar no topo do leitor.',
  ],
  [
    'A quem pertencem os textos bíblicos?',
    'Os direitos de cada tradução pertencem às suas editoras, e o crédito de cada uma aparece no fim de cada capítulo no leitor. Para pedir a remoção de algum conteúdo, escreva para danielfealmeida@gmail.com.',
  ],
];

function Faq() {
  return (
    <Scope as="section" id="perguntas" amount={0.15} className="lp-section lp-faq" aria-labelledby="faq-title">
      <div className="lp-wrap lp-faq-grid">
        <div>
          <M as="h2" id="faq-title" d={0.1} className="lp-h2">
            Perguntas frequentes
          </M>
          <M as="p" d={0.2} className="lp-lead">
            Não achou sua dúvida? Escreva para{' '}
            <a href="mailto:danielfealmeida@gmail.com?subject=Polypla">danielfealmeida@gmail.com</a>.
          </M>
        </div>
        <div className="lp-faq-list">
          {FAQ.map(([q, a], i) => (
            <M key={q} v={i % 2 ? 'spring-right' : 'spring-left'} d={i * 0.12}>
              <details className="lp-faq-item">
                <summary>
                  {q}
                  <span className="lp-faq-plus" aria-hidden="true" />
                </summary>
                <p>{a}</p>
              </details>
            </M>
          ))}
        </div>
      </div>
    </Scope>
  );
}

function Cta() {
  return (
    <Scope as="section" className="lp-cta" aria-labelledby="cta-title">
      <div className="lp-wrap lp-cta-in">
        <M v="scale" className="lp-cta-logo" aria-hidden="true">
          <span className="loop-ring" />
          <span className="lp-cta-mark loop-pulse">
            <i />
            <i />
            <i />
          </span>
        </M>
        <M as="h2" id="cta-title" d={0.1} className="lp-cta-title">
          Comece em Gênesis 1
        </M>
        <M as="p" d={0.2} className="lp-cta-lead">
          Seis colunas abertas na primeira página. Nenhum cadastro antes.
        </M>
        <M d={0.3}>
          <Link to="/biblia?livro=gn&cap=1" className="btn btn-accent">
            Abrir a Bíblia {ARROW}
          </Link>
        </M>
      </div>
    </Scope>
  );
}

function Footer() {
  return (
    <footer className="lp-footer">
      <div className="lp-wrap">
        <p className="lp-footer-name" aria-hidden="true">
          Polypla
        </p>
        <div className="lp-footer-grid">
          <p>
            Projeto de código aberto para estudo pessoal e acadêmico, sem comercialização nem
            anúncios. Os direitos das traduções bíblicas pertencem às suas editoras. Remoção de
            conteúdo: <a href="mailto:danielfealmeida@gmail.com">danielfealmeida@gmail.com</a>.
          </p>
          <p className="lp-footer-credits">
            Imagens via Wikimedia Commons: Códice Sinaítico, foto de PotatoCow25 (CC0); Poliglota
            Complutense e Bíblia Régia na Biblioteca Lázaro Galdiano, fotos de Laci3 (CC0); Bíblia
            de Gutenberg, digitalização de Jossi; Gênesis 1 da Complutense; Poliglota de Paris
            (domínio público).
          </p>
          <nav className="lp-footer-nav" aria-label="Rodapé">
            <Link to="/biblia">Abrir a Bíblia</Link>
            {NAV.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default function Landing({ theme, onToggleTheme }) {
  return (
    <div className="lp">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header theme={theme} onToggleTheme={onToggleTheme} />
      <main id="conteudo">
        <Hero />
        <BooksBand />
        <Compare />
        <History />
        <Versions />
        <HowItWorks />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
