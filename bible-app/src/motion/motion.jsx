/*
 * Motor de animação da Polypla — sem bibliotecas.
 * Segue o "Manual de Movimento da Landing":
 *   - uma curva (easeOut), entradas de 20 px em 500 ms, uma vez só;
 *   - cascata de 100 ms por elemento (prop `d` em segundos);
 *   - título letra a letra com desfoque (20 ms por letra);
 *   - mola convertida em `linear()` para o CSS animar sozinho;
 *   - progresso ligado à rolagem suavizado por mola (--p de 0 a 1).
 */
import React, { createElement, useEffect, useRef, useState } from 'react';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- mola → linear() ---------- */
export function spring({ stiffness, damping, mass }) {
  const w0 = Math.sqrt(stiffness / mass);
  const z = damping / (2 * Math.sqrt(stiffness * mass));
  const wd = w0 * Math.sqrt(1 - z * z);
  const pos = (t) =>
    1 - Math.exp(-z * w0 * t) * (Math.cos(wd * t) + ((z * w0) / wd) * Math.sin(wd * t));
  let end = 0;
  for (let t = 0; t < 10; t += 0.004) if (Math.abs(1 - pos(t)) > 0.005) end = t;
  const pts = Array.from({ length: 49 }, (_, i) => +pos((end * i) / 48).toFixed(4));
  pts[48] = 1;
  return { easing: `linear(${pts.join(', ')})`, duration: +end.toFixed(3) };
}

export const SPRING_FAQ = spring({ stiffness: 80, damping: 12, mass: 0.8 });
export const SPRING_PILL = spring({ stiffness: 250, damping: 30, mass: 1 });

/** Liga o motor: grava as molas como variáveis e marca o <html>. */
export function installMotion() {
  const root = document.documentElement;
  root.style.setProperty('--spring', SPRING_FAQ.easing);
  root.style.setProperty('--spring-dur', `${SPRING_FAQ.duration}s`);
  if (!prefersReducedMotion()) root.classList.add('motion-ok');
}

/* ---------- Scope: observa a seção e liga .is-in uma vez ---------- */
export function Scope({ as = 'section', amount = 0.2, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: amount }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [amount]);

  return createElement(
    as,
    { ref, className: `${className} ${inView ? 'is-in' : ''}`.trim(), ...rest },
    children
  );
}

/* ---------- M: um elemento animado dentro de um Scope ----------
 * v: "up" (padrão) | "fade" | "left" | "right" | "spring-left" | "spring-right" | "scale"
 * d: atraso em segundos
 */
export function M({ as = 'div', v = 'up', d = 0, y, className = '', style, children, ...rest }) {
  const s = { ...style, '--d': `${d}s` };
  if (y != null) s['--y'] = `${y}px`;
  return createElement(as, { className: `m m-${v} ${className}`.trim(), style: s, ...rest }, children);
}

/* ---------- Título letra a letra ---------- */
export function TextReveal({ as = 'h1', text, start = 0.1, step = 0.02, className = '' }) {
  let i = 0;
  const words = text.split(' ');
  return createElement(
    as,
    { className: `text-reveal ${className}`.trim(), 'aria-label': text },
    words.map((w, wi) => (
      <React.Fragment key={wi}>
        <span className="tr-word" aria-hidden="true">
          {w.split('').map((ch, ci) => (
            <span key={ci} className="tr-letter" style={{ '--d': `${(start + i++ * step).toFixed(2)}s` }}>
              {ch}
            </span>
          ))}
        </span>
        {wi < words.length - 1 ? ' ' : null}
      </React.Fragment>
    ))
  );
}

/* ---------- Progresso ligado à rolagem, com mola ----------
 * Escreve --p (0 → 1) no elemento: 0 quando o topo está a 90% da tela,
 * 1 quando chega a 50%. Só roda enquanto o elemento está visível.
 */
export function useScrollSpring(ref, { from = 0.9, to = 0.5 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      return Math.min(1, Math.max(0, (from * vh - r.top) / ((from - to) * vh)));
    };
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', 1);
      return;
    }
    let x = target();
    let v = 0;
    let last = 0;
    let raf = 0;
    let running = false;

    const step = (t) => {
      const dt = Math.min(0.05, last ? (t - last) / 1000 : 0.016);
      last = t;
      const goal = target();
      for (let k = 0; k < 8; k++) {
        const h = dt / 8;
        const a = (-100 * (x - goal) - 15 * v) / 0.1;
        v += a * h;
        x += v * h;
      }
      el.style.setProperty('--p', x.toFixed(4));
      if (running) raf = requestAnimationFrame(step);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = 0;
        raf = requestAnimationFrame(step);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    el.style.setProperty('--p', x.toFixed(4));
    io.observe(el);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [ref, from, to]);
}

/* ---------- Pílula que segue o mouse no menu ---------- */
export function NavPill({ links, className = '', onNavigate }) {
  const [pill, setPill] = useState(null);
  const reduce = prefersReducedMotion();

  const enter = (e) => {
    const el = e.currentTarget;
    setPill((p) => ({
      left: el.offsetLeft,
      width: el.offsetWidth,
      top: el.offsetTop,
      height: el.offsetHeight,
      anim: p !== null && !reduce, // só desliza se já estava visível
    }));
  };

  const t = `${SPRING_PILL.duration}s ${SPRING_PILL.easing}`;
  return (
    <nav className={`nav-pill ${className}`} aria-label="Seções da página" onMouseLeave={() => setPill(null)}>
      {pill && (
        <span
          className="nav-pill-hl"
          aria-hidden="true"
          style={{
            left: pill.left,
            width: pill.width,
            top: pill.top,
            height: pill.height,
            transition: pill.anim ? `left ${t}, width ${t}` : 'none',
          }}
        />
      )}
      {links.map((l) => (
        <a key={l.href} href={l.href} onMouseEnter={enter} onFocus={enter} onClick={onNavigate}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}

/* ---------- Faixa infinita ---------- */
export function Marquee({ items, duration = 20, reverse = false, gap = 16, renderItem, label }) {
  const copy = (hidden, k) => (
    <div className="mq-track" aria-hidden={hidden || undefined} key={k}>
      {items.map((it, i) => (
        <React.Fragment key={i}>{renderItem(it, i)}</React.Fragment>
      ))}
    </div>
  );
  return (
    <div
      className={`mq ${reverse ? 'mq-rev' : ''}`}
      style={{ '--mq-dur': `${duration}s`, '--mq-gap': `${gap}px` }}
      aria-label={label}
      role={label ? 'region' : undefined}
    >
      {copy(false, 0)}
      {copy(true, 1)}
      {copy(true, 2)}
    </div>
  );
}

/* ---------- Painel que inclina com o mouse ---------- */
export function Tilt({ children, className = '', factor = 25 }) {
  const ref = useRef(null);
  const move = (e) => {
    if (prefersReducedMotion() || e.pointerType === 'touch') return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) / factor;
    const y = (e.clientY - r.top - r.height / 2) / factor;
    el.style.transform = `rotateY(${x / 4}deg) rotateX(${-y / 4}deg)`;
  };
  const leave = () => {
    if (ref.current) ref.current.style.transform = '';
  };
  return (
    <div className="tilt-wrap">
      <div ref={ref} className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}>
        {children}
      </div>
    </div>
  );
}
