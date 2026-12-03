import React, { useEffect, useRef, useState } from 'react';
import './Preloader.css';

const MIN_DURATION = 1900;
const MAX_WAIT = 4500;

/**
 * Awwwards-style intro: counter ticks to 100 while the name unmasks,
 * then stacked panels wipe upward to reveal the page.
 */
export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState('loading'); // loading -> leaving -> done
  const countRef = useRef(null);

  useEffect(() => {
    document.getElementById('boot-veil')?.remove();
    document.documentElement.classList.add('is-loading');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let loaded = document.readyState === 'complete';
    let raf = 0;
    let finished = false;
    let lastCount = 0;
    const onLoad = () => { loaded = true; };
    window.addEventListener('load', onLoad, { once: true });
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    let fontsDone = false;
    fontsReady.then(() => { fontsDone = true; });

    const finish = () => {
      if (finished) return;
      finished = true;
      if (lastCount !== 100) { lastCount = 100; setCount(100); }
      setPhase('leaving');
      window.setTimeout(() => {
        document.documentElement.classList.remove('is-loading');
        setPhase('done');
        onDone?.();
      }, reduced ? 200 : 1150);
    };

    const tick = (now) => {
      const elapsed = now - start;
      const ready = (loaded && fontsDone) || elapsed > MAX_WAIT;
      const duration = reduced ? 300 : MIN_DURATION;
      // Ease toward 90 while waiting, sprint to 100 once assets are ready
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const target = ready ? Math.round(eased * 100) : Math.min(90, Math.round(eased * 100));
      if (target > lastCount) {
        lastCount = target;
        setCount(target);
      }
      if (ready && t >= 1) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      document.documentElement.classList.remove('is-loading');
    };
  }, [onDone]);

  if (phase === 'done') return null;

  const padded = String(count).padStart(3, '0');

  return (
    <div className={`preloader preloader--${phase}`} role="status" aria-live="polite" aria-label="Loading portfolio">
      <div className="preloader__panel preloader__panel--accent" aria-hidden="true" />
      <div className="preloader__panel preloader__panel--main">
        <div className="preloader__top">
          <span className="preloader__mask"><span>Shivam Kumar Pandey</span></span>
          <span className="preloader__mask"><span>Portfolio © {new Date().getFullYear()}</span></span>
        </div>

        <div className="preloader__center">
          <h1 className="preloader__title" aria-hidden="true">
            {'SHIVAM'.split('').map((ch, i) => (
              <span key={i} className="preloader__char" style={{ '--i': i }}>{ch}</span>
            ))}
          </h1>
          <span className="preloader__mask preloader__role">
            <span>Full-Stack Developer — <em>crafting interactive web</em></span>
          </span>
        </div>

        <div className="preloader__bottom">
          <div className="preloader__bar" aria-hidden="true">
            <span style={{ transform: `scaleX(${count / 100})` }} />
          </div>
          <span className="preloader__count" ref={countRef}>
            {padded}<sup>%</sup>
          </span>
        </div>
      </div>
    </div>
  );
}
