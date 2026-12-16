/*
 * Leitura deitada no celular.
 *
 * Não usa screen.orientation.lock(): em alguns aparelhos a tela vira e volta em seguida, e no
 * iPhone a trava não existe. Quem deita é o próprio site: com o aparelho em pé, a classe
 * `is-lying` gira o <body> 90° por CSS. Se o aparelho virar sozinho (rotação automática), o giro
 * por CSS sai e fica o layout horizontal normal, com a mesma aparência.
 *
 * Classes no <html> (estilos em Reader.css):
 *   is-land         layout horizontal (aparelho deitado ou giro por CSS)
 *   is-land-narrow  idem, com pouco comprimento: duas colunas por vez
 *   is-lying        o <body> está girado por CSS
 */
import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';

const PHONE_QUERY = '(pointer: coarse) and (max-width: 940px), (pointer: coarse) and (max-height: 500px)';
const PORTRAIT_QUERY = '(orientation: portrait)';
const SHORT_LANDSCAPE_QUERY = '(orientation: landscape) and (max-height: 500px)';
const HINT_KEY = 'polypla-rotate-hint';

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;

/** Tela cheia é só um extra (ganha espaço): se o navegador recusar, a leitura deitada continua. */
function requestFull() {
  const el = document.documentElement;
  const request = el.requestFullscreen || el.webkitRequestFullscreen;
  try {
    request?.call(el, { navigationUI: 'hide' })?.catch?.(() => {});
  } catch {
    /* ignora */
  }
}
function leaveFull() {
  if (!fsElement()) return;
  try {
    (document.exitFullscreen || document.webkitExitFullscreen).call(document)?.catch?.(() => {});
  } catch {
    /* ignora */
  }
}

export function useLandscape() {
  const isPhone = useMedia(PHONE_QUERY);
  const isPortrait = useMedia(PORTRAIT_QUERY);
  const shortLandscape = useMedia(SHORT_LANDSCAPE_QUERY);
  const shortScreen = useMedia('(max-height: 720px)');
  const narrowScreen = useMedia('(max-width: 720px)');
  const [lying, setLying] = useState(false); // só o botão liga e desliga

  const rotated = lying && isPortrait;
  const wide = rotated || shortLandscape;
  const narrow = wide && (rotated ? shortScreen : narrowScreen);

  useLayoutEffect(() => {
    const { classList } = document.documentElement;
    classList.toggle('is-lying', rotated);
    classList.toggle('is-land', wide);
    classList.toggle('is-land-narrow', narrow);
    if (rotated) window.scrollTo({ top: 0, behavior: 'instant' });
    return () => classList.remove('is-lying', 'is-land', 'is-land-narrow');
  }, [rotated, wide, narrow]);

  const enter = useCallback(() => {
    setLying(true);
    requestFull();
  }, []);
  const exit = useCallback(() => {
    setLying(false);
    leaveFull();
  }, []);
  useEffect(() => leaveFull, []); // saiu do leitor

  return { isPhone, isPortrait, lying, rotated, enter, exit };
}

const RotateIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="8" width="18" height="11" rx="2.5" />
    <path d="M9 4.5A6 6 0 0 1 17.5 5" />
    <path d="M17.5 2.2V5h-2.8" />
  </svg>
);
const ExitIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
  </svg>
);

export function LandscapeButton({ land }) {
  const { isPhone, isPortrait, lying, enter, exit } = land;
  // Aparelho já deitado por conta própria: não há o que ligar.
  if (!lying && (!isPhone || !isPortrait)) return null;
  return lying ? (
    <button type="button" className="icon-btn rd-land-btn is-on" onClick={exit} aria-label="Sair da leitura deitada">
      <ExitIcon />
    </button>
  ) : (
    <button type="button" className="icon-btn rd-land-btn" onClick={enter} aria-label="Ler deitado">
      <RotateIcon />
      <span className="rd-land-label">Ler deitado</span>
    </button>
  );
}

export function RotateHint({ land }) {
  const { isPhone, isPortrait, lying, enter } = land;
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(HINT_KEY) === '1';
    } catch {
      return false;
    }
  });
  if (!isPhone || !isPortrait || lying || dismissed) return null;

  const close = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(HINT_KEY, '1');
    } catch {
      /* ignora */
    }
  };

  return (
    <div className="rd-rotate" role="status">
      <span className="rd-rotate-phone" aria-hidden="true">
        <i />
      </span>
      <p>Deitado, o celular mostra mais colunas lado a lado.</p>
      <button type="button" className="btn btn-accent btn-sm" onClick={enter}>
        Ler deitado
      </button>
      <button type="button" className="rd-rotate-close" onClick={close} aria-label="Fechar aviso">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
