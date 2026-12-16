/*
 * Leitura deitada no celular.
 *   - useLandscape: sabe se é celular, se está em pé e se está em tela cheia;
 *     enter() abre a tela cheia e trava na horizontal onde o aparelho deixa
 *     (Android); onde não deixa (iPhone), pede para mostrar o aviso de girar.
 *   - LandscapeButton: botão da barra.
 *   - RotateHint: aviso discreto para girar o celular.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react';

const PHONE_QUERY = '(pointer: coarse) and (max-width: 940px), (pointer: coarse) and (max-height: 500px)';
const PORTRAIT_QUERY = '(orientation: portrait)';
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

const root = () => document.documentElement;
const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement;
const canLock = () =>
  !!(root().requestFullscreen || root().webkitRequestFullscreen) && typeof window.screen?.orientation?.lock === 'function';

const isLandscape = () => !window.matchMedia(PORTRAIT_QUERY).matches;
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
/** Espera a promessa por até `ms`, sem lançar: { ok }, { error } ou { timeout }. */
const settle = (promise, ms) =>
  Promise.race([
    Promise.resolve(promise).then(() => ({ ok: true }), (error) => ({ error })),
    wait(ms).then(() => ({ timeout: true })),
  ]);
// async: um erro síncrono de lock() também vira promessa rejeitada.
const lockLandscape = async () => window.screen.orientation.lock('landscape');

export function useLandscape() {
  const isPhone = useMedia(PHONE_QUERY);
  const isPortrait = useMedia(PORTRAIT_QUERY);
  const [fullscreen, setFullscreen] = useState(() => !!fsElement());
  const [askRotate, setAskRotate] = useState(false);

  useEffect(() => {
    const on = () => setFullscreen(!!fsElement());
    document.addEventListener('fullscreenchange', on);
    document.addEventListener('webkitfullscreenchange', on);
    return () => {
      document.removeEventListener('fullscreenchange', on);
      document.removeEventListener('webkitfullscreenchange', on);
    };
  }, []);

  // Já deitado: o pedido para girar perdeu o sentido.
  useEffect(() => {
    if (!isPortrait) setAskRotate(false);
  }, [isPortrait]);

  const exit = useCallback(async () => {
    try {
      window.screen?.orientation?.unlock?.();
    } catch {
      /* ignora */
    }
    if (fsElement()) await (document.exitFullscreen || document.webkitExitFullscreen).call(document).catch(() => {});
  }, []);

  const busy = useRef(false);
  const enter = useCallback(async () => {
    if (busy.current) return;
    if (!canLock()) {
      setAskRotate(true);
      return;
    }
    busy.current = true;
    try {
      const el = root();
      const full = (el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' });
      await settle(full, 2000);
      if (!fsElement()) {
        setAskRotate(true);
        return;
      }
      // A promessa de lock() pode atrasar, abortar ou nunca responder mesmo com a tela já virada.
      // Por isso quem decide é a posição real da tela, e só uma recusa do aparelho desfaz a tela cheia.
      let result = await settle(lockLandscape(), 3000);
      if (result.error?.name === 'AbortError' && fsElement() && !isLandscape()) {
        result = await settle(lockLandscape(), 3000);
      }
      if (isLandscape() || !fsElement()) return;
      if (result.error && result.error.name !== 'AbortError') await exit();
      // A virada pode terminar logo depois da resposta: confere de novo antes de pedir para girar.
      await wait(600);
      if (!isLandscape()) setAskRotate(true);
    } finally {
      busy.current = false;
    }
  }, [exit]);

  return { isPhone, isPortrait, fullscreen, askRotate, setAskRotate, enter, exit, lockable: canLock() };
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
  const { isPhone, isPortrait, fullscreen, lockable, enter, exit } = land;
  // Onde não há trava, o botão só serve para quem ainda está em pé.
  if (!isPhone || (!lockable && !isPortrait && !fullscreen)) return null;
  return fullscreen ? (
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
  const { isPhone, isPortrait, askRotate, setAskRotate, lockable, enter } = land;
  const [dismissed, setDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(HINT_KEY) === '1';
    } catch {
      return false;
    }
  });
  const show = isPhone && isPortrait && (askRotate || !dismissed);
  if (!show) return null;

  const close = () => {
    setAskRotate(false);
    setDismissed(true);
    try {
      sessionStorage.setItem(HINT_KEY, '1');
    } catch {
      /* ignora */
    }
  };

  return (
    <div className={`rd-rotate ${askRotate ? 'is-asked' : ''}`} role="status">
      <span className="rd-rotate-phone" aria-hidden="true">
        <i />
      </span>
      <p>
        {askRotate ? 'Gire o celular para ler deitado.' : 'Deitado, o celular mostra mais colunas lado a lado.'}
      </p>
      {!askRotate && lockable && (
        <button type="button" className="btn btn-accent btn-sm" onClick={enter}>
          Ler deitado
        </button>
      )}
      <button type="button" className="rd-rotate-close" onClick={close} aria-label="Fechar aviso">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
    </div>
  );
}
