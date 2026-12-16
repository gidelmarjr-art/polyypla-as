import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import './Reader.css';
import BOOKS from '../data/books.json';
import { DEFAULT_COLUMNS, LANGUAGES, MAX_COLUMNS, VERSIONS, VERSION_BY_ID } from '../lib/versions';
import { useBibleStore } from '../store/bibleStore';
import { ThemeButton, Wordmark } from '../components/Brand';
import { BookPicker, ChapterPicker, VersionPicker } from '../components/Pickers';
import { LandscapeButton, RotateHint, useLandscape } from './landscape';

const PREFS_KEY = 'polypla-reader';

function readPrefs() {
  try {
    return JSON.parse(localStorage.getItem(PREFS_KEY)) || {};
  } catch {
    return {};
  }
}

/** Livro e capítulo: primeiro da URL, depois da última leitura, senão Gênesis 1. */
function initialPosition(prefs) {
  const q = new URLSearchParams(window.location.search);
  const abbrev = (q.get('livro') || '').toLowerCase();
  const byUrl = BOOKS.findIndex((b) => b.abbrev === abbrev);
  if (byUrl >= 0) {
    const cap = Math.min(Math.max(1, parseInt(q.get('cap'), 10) || 1), BOOKS[byUrl].chapters);
    return { book: byUrl, chapter: cap - 1 };
  }
  if (Number.isInteger(prefs.book) && BOOKS[prefs.book]) {
    return { book: prefs.book, chapter: Math.min(prefs.chapter || 0, BOOKS[prefs.book].chapters - 1) };
  }
  return { book: 0, chapter: 0 };
}

const Chevron = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
  </svg>
);

/* ------------------------------------------------------------------ */

function Column({ index, versionId, book, chapter, used, canRemove, onChange, onRemove, bodyRef, onScroll, onActivate, highlight, onHighlight }) {
  const status = useBibleStore((s) => s.status[versionId]);
  const data = useBibleStore((s) => s.data[versionId]);
  const load = useBibleStore((s) => s.load);

  useEffect(() => {
    load(versionId);
  }, [versionId, load]);

  const verses = data?.[book]?.chapters?.[chapter] || [];
  const meta = VERSION_BY_ID[versionId];

  return (
    <section className="rd-col" aria-label={`${meta.sigla}, ${meta.name}`}>
      <header className="rd-col-head">
        <VersionPicker
          versions={VERSIONS}
          languages={LANGUAGES}
          value={versionId}
          used={used}
          columnIndex={index}
          onChange={(id) => onChange(index, id)}
        />
        {canRemove && (
          <button type="button" className="rd-col-remove" onClick={() => onRemove(index)} aria-label={`Remover a coluna ${meta.sigla}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        )}
      </header>

      <div
        ref={bodyRef}
        className="rd-col-body"
        tabIndex={0}
        onScroll={onScroll}
        onPointerEnter={onActivate}
        onTouchStart={onActivate}
        onWheel={onActivate}
        onFocus={onActivate}
      >
        {status === 'error' ? (
          <p className="rd-col-msg">
            Não foi possível carregar a {meta.sigla}.{' '}
            <button type="button" onClick={() => load(versionId)}>
              Tentar de novo
            </button>
          </p>
        ) : status !== 'ready' ? (
          <div className="rd-skeleton" aria-label={`Carregando ${meta.sigla}`} role="status">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} style={{ width: `${70 + ((i * 29) % 30)}%` }} />
            ))}
          </div>
        ) : (
          <ol className="rd-verses">
            {verses.map((text, i) => {
              // Versículos agrupados (ex.: NTLH "[9-10] …"): o texto fica no primeiro,
              // os seguintes vêm vazios e só marcam a posição para a sincronia.
              if (!text) return <li key={i} data-v={i} className="rd-verse is-merged" aria-hidden="true" />;
              const range = text.match(/^\[(\d+)[-–](\d+)\]\s*/);
              const hl = range ? highlight >= +range[1] - 1 && highlight <= +range[2] - 1 : highlight === i;
              return (
                <li
                  key={i}
                  data-v={i}
                  className={`rd-verse ${hl ? 'is-hl' : ''}`}
                  onMouseEnter={() => onHighlight(i)}
                  onMouseLeave={() => onHighlight(null)}
                  onClick={() => onHighlight(i)}
                >
                  <span className="rd-num">{range ? `${range[1]}–${range[2]}` : i + 1}</span>
                  {range ? text.slice(range[0].length) : text}
                </li>
              );
            })}
          </ol>
        )}
        {status === 'ready' && (
          <p className="rd-credit">
            {meta.sigla} · {meta.credit}
            {meta.license && (
              <>
                {' '}
                Licença{' '}
                <a href={meta.license.url} target="_blank" rel="noopener noreferrer license">
                  {meta.license.label}
                </a>
                .
              </>
            )}
          </p>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

export default function Reader({ theme, onToggleTheme }) {
  const prefs = useMemo(readPrefs, []);
  const [{ book, chapter }, setPos] = useState(() => initialPosition(prefs));
  const [columns, setColumns] = useState(() =>
    Array.isArray(prefs.columns) && prefs.columns.length >= 2 && prefs.columns.every((c) => VERSION_BY_ID[c])
      ? prefs.columns
      : DEFAULT_COLUMNS
  );
  const [sync, setSync] = useState(prefs.sync !== false);
  const [highlight, setHighlight] = useState(null);

  const bodies = useRef([]);
  const active = useRef(0);
  const anchor = useRef({ idx: 0, frac: 0 }); // versículo no topo da coluna ativa
  const columnsRef = useRef(null);
  const turning = useRef(false); // virando a tela: a rolagem causada pelo novo layout não move a âncora
  const land = useLandscape();

  // Guarda preferências e mantém a URL apontando para o capítulo atual.
  useEffect(() => {
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify({ book, chapter, columns, sync }));
    } catch {
      /* ignora */
    }
  }, [book, chapter, columns, sync]);

  useEffect(() => {
    const url = `/biblia?livro=${BOOKS[book].abbrev}&cap=${chapter + 1}`;
    window.history.replaceState({}, '', url);
    document.title = `${BOOKS[book].name} ${chapter + 1} · Polypla`;
    bodies.current.forEach((b) => b && (b.scrollTop = 0));
    anchor.current = { idx: 0, frac: 0 };
    setHighlight(null);
  }, [book, chapter]);

  useEffect(() => () => (document.title = 'Polypla · A Bíblia em seis colunas'), []);

  const go = useCallback((delta) => {
    setPos(({ book: b, chapter: c }) => {
      let nb = b;
      let nc = c + delta;
      if (nc < 0) {
        if (b === 0) return { book: b, chapter: c };
        nb = b - 1;
        nc = BOOKS[nb].chapters - 1;
      } else if (nc >= BOOKS[b].chapters) {
        if (b === BOOKS.length - 1) return { book: b, chapter: c };
        nb = b + 1;
        nc = 0;
      }
      return { book: nb, chapter: nc };
    });
  }, []);

  /* Sincronia por versículo: a coluna ativa manda; as outras param no mesmo versículo. */
  const handleScroll = (i) => () => {
    if (turning.current || active.current !== i) return;
    const src = bodies.current[i];
    if (!src) return;
    const verses = src.querySelectorAll('[data-v]');
    if (!verses.length) return;
    const top = src.scrollTop;
    let idx = 0;
    for (let k = 0; k < verses.length; k++) {
      if (verses[k].offsetTop + verses[k].offsetHeight > top) {
        idx = k;
        break;
      }
    }
    const v = verses[idx];
    const frac = Math.min(1, Math.max(0, (top - v.offsetTop) / (v.offsetHeight || 1)));
    anchor.current = { idx, frac };
    if (!sync) return;
    const atEnd = top + src.clientHeight >= src.scrollHeight - 2;

    bodies.current.forEach((el, j) => {
      if (!el || j === i) return;
      if (atEnd) {
        el.scrollTop = el.scrollHeight;
        return;
      }
      const t = el.querySelector(`[data-v="${idx}"]`);
      if (t) el.scrollTop = t.offsetTop + frac * t.offsetHeight;
    });
  };

  /* Ao girar o celular (mudou a largura), as linhas quebram diferente: volta todas
     as colunas ao versículo que estava no topo e mantém a coluna ativa à vista. */
  useLayoutEffect(() => {
    let lastW = window.innerWidth;
    let raf = 0;
    const nextFrame = (fn) => (raf = requestAnimationFrame(fn));
    const restore = () => {
      const { idx, frac } = anchor.current;
      bodies.current.forEach((el, j) => {
        if (!el || (!sync && j !== active.current)) return;
        const t = el.querySelector(`[data-v="${idx}"]`);
        if (t) el.scrollTop = t.offsetTop + frac * t.offsetHeight;
      });
      const col = bodies.current[active.current]?.closest('.rd-col');
      const strip = columnsRef.current;
      if (col && strip) strip.scrollLeft = col.offsetLeft - strip.offsetLeft - parseFloat(getComputedStyle(strip).scrollPaddingInlineStart || 0);
    };
    const turn = () => {
      turning.current = true;
      cancelAnimationFrame(raf);
      // dois quadros para o novo layout assentar, mais dois para a rolagem de restore() passar
      nextFrame(() =>
        nextFrame(() => {
          restore();
          nextFrame(() => nextFrame(() => (turning.current = false)));
        })
      );
    };
    const onResize = () => {
      if (window.innerWidth === lastW) return; // barra do navegador sumindo não conta
      lastW = window.innerWidth;
      turn();
    };
    window.addEventListener('resize', onResize);
    // Deitar por CSS não dispara resize: restaura também quando `rotated` muda.
    turn();
    return () => {
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      turning.current = false;
    };
  }, [sync, land.rotated]);

  const changeColumn = (i, id) => setColumns((cols) => cols.map((c, k) => (k === i ? id : c)));
  const removeColumn = (i) => setColumns((cols) => cols.filter((_, k) => k !== i));
  const addColumn = () =>
    setColumns((cols) => {
      // Nova coluna: a próxima livre na língua da última coluna.
      const lang = VERSION_BY_ID[cols[cols.length - 1]]?.lang;
      const next = VERSIONS.find((v) => v.lang === lang && !cols.includes(v.id)) || VERSIONS.find((v) => !cols.includes(v.id));
      return next && cols.length < MAX_COLUMNS ? [...cols, next.id] : cols;
    });

  const bookData = BOOKS[book];
  const isFirst = book === 0 && chapter === 0;
  const isLast = book === BOOKS.length - 1 && chapter === bookData.chapters - 1;

  return (
    <div className="rd" style={{ '--cols': columns.length }}>
      <header className="rd-bar">
        <div className="rd-bar-in">
          <Wordmark />

          <div className="rd-nav" role="group" aria-label="Livro e capítulo">
            <button type="button" className="icon-btn" onClick={() => go(-1)} disabled={isFirst} aria-label="Capítulo anterior">
              <Chevron dir="left" />
            </button>
            <BookPicker books={BOOKS} value={book} onChange={(b) => setPos({ book: b, chapter: 0 })} />
            <ChapterPicker
              count={bookData.chapters}
              value={chapter}
              bookName={bookData.name}
              onChange={(c) => setPos({ book, chapter: c })}
            />
            <button type="button" className="icon-btn" onClick={() => go(1)} disabled={isLast} aria-label="Próximo capítulo">
              <Chevron dir="right" />
            </button>
          </div>

          <div className="rd-tools">
            <div className="rd-count" role="group" aria-label="Número de colunas">
              <button type="button" onClick={() => removeColumn(columns.length - 1)} disabled={columns.length <= 2} aria-label="Menos uma coluna">
                −
              </button>
              <span aria-live="polite">
                {columns.length} <span className="rd-count-label">colunas</span>
              </span>
              <button type="button" onClick={addColumn} disabled={columns.length >= MAX_COLUMNS} aria-label="Mais uma coluna">
                +
              </button>
            </div>
            <label className="rd-switch">
              <input type="checkbox" checked={sync} onChange={(e) => setSync(e.target.checked)} />
              <span className="rd-switch-track" aria-hidden="true" />
              Sincronizar
            </label>
            <LandscapeButton land={land} />
            <ThemeButton theme={theme} onToggle={onToggleTheme} />
          </div>
        </div>
      </header>

      <main className="rd-main">
        <div className="rd-title">
          <h1 key={`${book}-${chapter}`}>
            {bookData.name} {chapter + 1}
          </h1>
          <p>
            {columns
              .map((c) => VERSION_BY_ID[c])
              .map((v) => (v.lang === 'pt' ? v.sigla : `${v.sigla} (${v.lang.toUpperCase()})`))
              .join(' · ')}
            {sync ? ' · rolagem sincronizada' : ''}
          </p>
        </div>

        <div className="rd-columns" ref={columnsRef}>
          {columns.map((id, i) => (
            <Column
              key={`${i}-${id}`}
              index={i}
              versionId={id}
              book={book}
              chapter={chapter}
              used={columns}
              canRemove={columns.length > 2}
              onChange={changeColumn}
              onRemove={removeColumn}
              bodyRef={(el) => (bodies.current[i] = el)}
              onScroll={handleScroll(i)}
              onActivate={() => (active.current = i)}
              highlight={highlight}
              onHighlight={setHighlight}
            />
          ))}
        </div>

        <nav className="rd-pager" aria-label="Capítulos">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => go(-1)} disabled={isFirst}>
            <Chevron dir="left" /> Anterior
          </button>
          <button type="button" className="btn btn-sm" onClick={() => go(1)} disabled={isLast}>
            Próximo <Chevron dir="right" />
          </button>
        </nav>
      </main>
      <RotateHint land={land} />
    </div>
  );
}
