import React, { useMemo, useState } from 'react';
import VERSES from './verses.json';
import { HERO_SETS, LANGUAGES, VERSION_BY_ID } from '../lib/versions';
import { Link } from '../lib/router';

const norm = (w) =>
  w
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^\p{L}\p{N}]/gu, '');

/**
 * Marca as palavras que a maioria das outras versões não usa.
 * Devolve, por versão, uma lista de { text, diff }.
 */
function diffWords(texts) {
  const ids = Object.keys(texts);
  const sets = Object.fromEntries(
    ids.map((id) => [id, new Set(texts[id].split(/\s+/).map(norm).filter(Boolean))])
  );
  return Object.fromEntries(
    ids.map((id) => {
      const others = ids.filter((o) => o !== id);
      const parts = texts[id]
        .replace(/\s+([,.;:!?])/g, '$1')
        .split(/(\s+)/)
        .map((tok) => {
          const n = norm(tok);
          if (!n) return { text: tok, diff: false };
          const shared = others.filter((o) => sets[o].has(n)).length;
          // marca o que no máximo uma outra versão também usa
          return { text: tok, diff: shared < Math.floor(others.length / 2) };
        });
      return [id, parts];
    })
  );
}

/** O "momento vivo" do hero: um versículo em várias traduções, com as diferenças em vermelho. */
export default function VerseCompare() {
  const [idx, setIdx] = useState(4); // João 3:16
  const [lang, setLang] = useState('pt');
  const verse = VERSES[idx];
  const ids = HERO_SETS[lang];
  const marked = useMemo(
    () => diffWords(Object.fromEntries(ids.map((id) => [id, verse.texts[id]]))),
    [verse, ids]
  );

  return (
    <div className="vc" data-ui>
      <div className="vc-tabs" role="tablist" aria-label="Escolha um versículo">
        {VERSES.map((v, i) => (
          <button
            key={v.ref}
            role="tab"
            type="button"
            aria-selected={i === idx}
            className="vc-tab"
            onClick={() => setIdx(i)}
          >
            {v.ref}
          </button>
        ))}
      </div>

      <div className="vc-langs" role="tablist" aria-label="Língua">
        {LANGUAGES.map((l) => (
          <button
            key={l.id}
            role="tab"
            type="button"
            aria-selected={l.id === lang}
            className="vc-lang"
            onClick={() => setLang(l.id)}
          >
            {l.label}
          </button>
        ))}
      </div>

      <ol className="vc-list" key={`${verse.ref}-${lang}`} aria-live="polite">
        {ids.map((id) => VERSION_BY_ID[id]).map((ver, i) => (
          <li key={ver.id} className="vc-row" style={{ '--i': i }}>
            <span className="vc-sigla">{ver.sigla}</span>
            <p className="vc-text">
              {marked[ver.id].map((p, k) =>
                p.diff ? (
                  <mark key={k} className="vc-diff">
                    {p.text}
                  </mark>
                ) : (
                  <React.Fragment key={k}>{p.text}</React.Fragment>
                )
              )}
            </p>
          </li>
        ))}
      </ol>

      <div className="vc-foot">
        <span>
          <mark className="vc-diff">Em vermelho</mark>, o que muda de uma tradução para outra.
        </span>
        <Link className="vc-open" to={`/biblia?livro=${verse.abbrev}&cap=${verse.chapter}`}>
          Ler {verse.ref.replace(/:\d+$/, '')} inteiro
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </Link>
      </div>
    </div>
  );
}
