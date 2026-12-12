/*
 * Leitura deitada no celular.
 *   - useLandscape: sabe se é celular, se está em pé e se está em tela cheia;
 *     enter() abre a tela cheia e trava na horizontal onde o aparelho deixa
 *     (Android); onde não deixa (iPhone), pede para mostrar o aviso de girar.
 *   - LandscapeButton: botão da barra.
 *   - RotateHint: aviso discreto para girar o celular.
 */
import React, { useCallback, useEffect, useState } from 'react';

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

  const enter = useCallback(async () => {
    if (canLock()) {
      try {
        const el = root();
        // Alguns navegadores (e webviews) nunca respondem: desiste depois de 2 s.
        const timeout = () => new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 2000));
        await Promise.race([(el.requestFullscreen || el.webkitRequestFullscreen).call(el, { navigationUI: 'hide' }), timeout()]);
        await Promise.race([window.screen.orientation.lock('landscape'), timeout()]);
        return;
      } catch {
        await exit(); // tela cheia sem trava não ajuda; volta e pede para girar
      }
    }
    setAskRotate(true);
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
