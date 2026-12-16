/*
 * Seletores do leitor: menus flutuantes arredondados no lugar dos <select> nativos.
 *   - Popover: painel em portal (não é cortado pelas colunas), fecha com Esc/clique fora.
 *   - BookPicker: busca + abas Antigo / Novo Testamento.
 *   - ChapterPicker: grade de números.
 *   - VersionPicker: lista das traduções, com as que já estão em uso bloqueadas.
 */
import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './Pickers.css';

const CHECK = (
  <svg className="pk-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="M5 12l5 5L20 7" />
  </svg>
);
const CARET = (
  <svg className="pk-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
);

const norm = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

/* ---------------- Popover ---------------- */
/** Na leitura deitada por CSS o <body> está girado 90° (ver reader/landscape.jsx). */
const isLying = () => document.documentElement.classList.contains('is-lying');

/** Retângulo do gatilho e tamanho da tela nas coordenadas do <body>, girado ou não. */
function measure(el) {
  const r = el.getBoundingClientRect();
  const { innerWidth: w, innerHeight: h } = window;
  if (!isLying()) return { a: r, vw: w, vh: h };
  return { a: { left: r.top, right: r.bottom, top: w - r.right, bottom: w - r.left }, vw: h, vh: w };
}

function Popover({ open, anchorRef, onClose, width = 320, align = 'start', className = '', label, children }) {
  const panelRef = useRef(null);
  const [pos, setPos] = useState(null);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      if (!anchorRef.current) return;
      const { a, vw, vh } = measure(anchorRef.current);
      const w = Math.min(width, vw - 24);
      let left = align === 'end' ? a.right - w : a.left;
      left = Math.max(12, Math.min(left, vw - w - 12));
      const below = vh - a.bottom - 16;
      const above = a.top - 16;
      const up = below < 280 && above > below;
      setPos({
        left,
        width: w,
        top: up ? undefined : a.bottom + 8,
        bottom: up ? vh - a.top + 8 : undefined,
        maxHeight: Math.max(220, Math.min(up ? above : below, 520)),
        up,
      });
    };
    place();
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
    };
  }, [open, anchorRef, width, align]);

  useEffect(() => {
    if (!open) return;
    const down = (e) => {
      if (panelRef.current?.contains(e.target) || anchorRef.current?.contains(e.target)) return;
      onClose(false);
    };
    const key = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose(true);
      }
    };
    document.addEventListener('pointerdown', down);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('keydown', key);
    };
  }, [open, onClose, anchorRef]);

  // Foca o primeiro alvo marcado assim que o painel existe.
  const mounted = !!(open && pos);
  useEffect(() => {
    if (!mounted) return;
    // Girado por CSS, o teclado do celular abriria de lado sobre a lista: só abre se tocar na busca.
    const first = panelRef.current?.querySelector('[data-autofocus]');
    if (!(isLying() && first?.matches('input'))) first?.focus({ preventScroll: true });
    // Mostra a opção atual no meio da lista (ex.: Salmos, capítulo 119).
    const sel = panelRef.current?.querySelector('[aria-selected="true"][data-i]');
    const box = sel?.closest('.pk-list, .pk-grid');
    if (sel && box) box.scrollTop = sel.offsetTop - box.offsetTop - box.clientHeight / 2 + sel.offsetHeight / 2;
  }, [mounted]);

  if (!open || !pos) return null;
  return createPortal(
    <div
      ref={panelRef}
      className={`pk-panel ${pos.up ? 'is-up' : ''} ${className}`}
      role="dialog"
      aria-label={label}
      style={{ left: pos.left, top: pos.top, bottom: pos.bottom, width: pos.width, maxHeight: pos.maxHeight }}
    >
      {children}
    </div>,
    document.body
  );
}

/** Estado de abrir/fechar devolvendo o foco ao gatilho. */
function useDisclosure() {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef(null);
  const close = useRef((refocus) => {
    setOpen(false);
    if (refocus) anchorRef.current?.focus();
  }).current;
  return { open, setOpen, anchorRef, close };
}

/** Navegação por setas numa lista; devolve índice ativo e handler de teclado. */
function useListNav(count, initial, onPick, cols = 1) {
  const [active, setActive] = useState(initial);
  useEffect(() => setActive(initial), [initial, count]);
  const onKeyDown = (e) => {
    const step = { ArrowDown: cols, ArrowUp: -cols, ArrowRight: cols > 1 ? 1 : 0, ArrowLeft: cols > 1 ? -1 : 0 }[e.key];
    if (step) {
      e.preventDefault();
      setActive((i) => Math.max(0, Math.min(count - 1, (i < 0 ? 0 : i) + step)));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setActive(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setActive(count - 1);
    } else if (e.key === 'Enter' && active >= 0) {
      e.preventDefault();
      onPick(active);
    }
  };
  return [active, setActive, onKeyDown];
}

function useScrollActive(listRef, active) {
  useEffect(() => {
    listRef.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, listRef]);
}

/* ---------------- Livros ---------------- */
export function BookPicker({ books, value, onChange, ntStart = 39 }) {
  const { open, setOpen, anchorRef, close } = useDisclosure();
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState(value >= ntStart ? 'nt' : 'at');
  const listRef = useRef(null);
  const listId = useId();

  useEffect(() => {
    if (open) {
      setQuery('');
      setTab(value >= ntStart ? 'nt' : 'at');
    }
  }, [open, value, ntStart]);

  const all = useMemo(() => books.map((b, i) => ({ ...b, i, key: norm(`${b.name} ${b.abbrev}`) })), [books]);
  const q = norm(query);
  const items = useMemo(() => {
    if (q) {
      const starts = all.filter((b) => b.key.startsWith(q) || norm(b.name).split(' ').some((w) => w.startsWith(q)));
      const rest = all.filter((b) => !starts.includes(b) && b.key.includes(q));
      return [...starts, ...rest];
    }
    return tab === 'nt' ? all.slice(ntStart) : all.slice(0, ntStart);
  }, [all, q, tab, ntStart]);

  const pick = (k) => {
    const b = items[k];
    if (!b) return;
    onChange(b.i);
    close(true);
  };
  const initial = Math.max(0, items.findIndex((b) => b.i === value));
  const [active, setActive, onKeyDown] = useListNav(items.length, q ? 0 : initial, pick);
  useScrollActive(listRef, active);

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        className="pk-trigger pk-trigger-book"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">Livro: </span>
        <span className="pk-trigger-label">{books[value].name}</span>
        {CARET}
      </button>
      <Popover open={open} anchorRef={anchorRef} onClose={close} width={340} label="Escolher livro">
        <div className="pk-search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            data-autofocus
            type="search"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-activedescendant={items[active] ? `${listId}-${active}` : undefined}
            aria-label="Buscar livro"
            placeholder="Buscar livro…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
          />
        </div>

        {!q && (
          <div className="pk-tabs" role="tablist" aria-label="Testamento">
            {[
              ['at', 'Antigo Testamento'],
              ['nt', 'Novo Testamento'],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                className="pk-tab"
                onClick={() => setTab(id)}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        <ul ref={listRef} id={listId} className="pk-list" role="listbox" aria-label="Livros">
          {items.length === 0 && <li className="pk-empty">Nenhum livro encontrado.</li>}
          {items.map((b, k) => {
            const showGroup = q && (k === 0 || (items[k - 1].i < ntStart) !== (b.i < ntStart));
            return (
              <React.Fragment key={b.abbrev}>
                {showGroup && (
                  <li className="pk-group" role="presentation">
                    {b.i < ntStart ? 'Antigo Testamento' : 'Novo Testamento'}
                  </li>
                )}
                <li
                  id={`${listId}-${k}`}
                  data-i={k}
                  role="option"
                  aria-selected={b.i === value}
                  className={`pk-option ${k === active ? 'is-active' : ''}`}
                  onPointerMove={() => setActive(k)}
                  onClick={() => pick(k)}
                >
                  <span className="pk-option-main">{b.name}</span>
                  <span className="pk-option-meta">{b.chapters} cap.</span>
                  {b.i === value && CHECK}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </Popover>
    </>
  );
}

/* ---------------- Capítulos ---------------- */
export function ChapterPicker({ count, value, onChange, bookName }) {
  const { open, setOpen, anchorRef, close } = useDisclosure();
  const gridRef = useRef(null);
  const COLS = 6;
  const pick = (i) => {
    onChange(i);
    close(true);
  };
  const [active, setActive, onKeyDown] = useListNav(count, value, pick, COLS);
  useScrollActive(gridRef, active);

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        className="pk-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sr-only">Capítulo: </span>Cap. {value + 1}
        {CARET}
      </button>
      <Popover open={open} anchorRef={anchorRef} onClose={close} width={320} label={`Capítulos de ${bookName}`}>
        <p className="pk-title">
          {bookName} <span>{count} capítulos</span>
        </p>
        <div
          ref={gridRef}
          data-autofocus
          className="pk-grid"
          role="listbox"
          tabIndex={0}
          aria-label="Capítulos"
          aria-activedescendant={`pk-cap-${active}`}
          onKeyDown={onKeyDown}
          style={{ '--cols': COLS }}
        >
          {Array.from({ length: count }, (_, i) => (
            <div
              key={i}
              id={`pk-cap-${i}`}
              data-i={i}
              role="option"
              aria-selected={i === value}
              className={`pk-cell ${i === active ? 'is-active' : ''}`}
              onPointerMove={() => setActive(i)}
              onClick={() => pick(i)}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </Popover>
    </>
  );
}

/* ---------------- Versões ---------------- */
export function VersionPicker({ versions, languages = [], value, used, onChange, columnIndex }) {
  const { open, setOpen, anchorRef, close } = useDisclosure();
  const listRef = useRef(null);
  const current = versions.find((v) => v.id === value);
  const [lang, setLang] = useState(current.lang);
  useEffect(() => {
    if (open) setLang(current.lang);
  }, [open, current.lang]);

  const list = languages.length ? versions.filter((v) => v.lang === lang) : versions;
  const isUsed = (v) => v.id !== value && used.includes(v.id);
  const langOf = (id) => languages.find((l) => l.id === id);

  const pick = (k) => {
    const v = list[k];
    if (!v || isUsed(v)) return;
    onChange(v.id);
    close(true);
  };
  const [active, setActive, onKeyDown] = useListNav(list.length, Math.max(0, list.indexOf(current)), pick);
  useScrollActive(listRef, active);

  // Setas ←/→ trocam de língua sem sair da lista.
  const onListKey = (e) => {
    if (languages.length && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      e.preventDefault();
      const i = languages.findIndex((l) => l.id === lang);
      const n = languages[(i + (e.key === 'ArrowRight' ? 1 : languages.length - 1)) % languages.length];
      setLang(n.id);
      return;
    }
    onKeyDown(e);
  };

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        className="pk-version-trigger"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Tradução da coluna ${columnIndex + 1}: ${current.name}. Trocar`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="pk-version-sigla">{current.sigla}</span>
        {current.lang !== 'pt' && <span className="pk-lang">{langOf(current.lang)?.short}</span>}
        <span className="pk-version-name">{current.name}</span>
        {CARET}
      </button>
      <Popover open={open} anchorRef={anchorRef} onClose={close} width={380} label="Escolher tradução">
        {languages.length > 0 && (
          <div className="pk-tabs" role="tablist" aria-label="Língua" style={{ gridTemplateColumns: `repeat(${languages.length}, 1fr)` }}>
            {languages.map((l) => (
              <button
                key={l.id}
                type="button"
                role="tab"
                aria-selected={lang === l.id}
                className="pk-tab"
                onClick={() => setLang(l.id)}
              >
                {l.label}
              </button>
            ))}
          </div>
        )}
        <ul
          ref={listRef}
          data-autofocus
          className="pk-list"
          role="listbox"
          tabIndex={0}
          aria-label="Traduções"
          aria-activedescendant={`pk-ver-${columnIndex}-${active}`}
          onKeyDown={onListKey}
        >
          {list.map((v, k) => (
            <li
              key={v.id}
              id={`pk-ver-${columnIndex}-${k}`}
              data-i={k}
              role="option"
              aria-selected={v.id === value}
              aria-disabled={isUsed(v) || undefined}
              className={`pk-option pk-option-version ${k === active ? 'is-active' : ''}`}
              onPointerMove={() => setActive(k)}
              onClick={() => pick(k)}
            >
              <span className="pk-version-sigla">{v.sigla}</span>
              <span className="pk-option-main">{v.name}</span>
              {isUsed(v) && <span className="pk-option-meta">em uso</span>}
              {v.id === value && CHECK}
            </li>
          ))}
        </ul>
      </Popover>
    </>
  );
}
