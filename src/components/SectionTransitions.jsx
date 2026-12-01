import React, { useEffect, useRef } from 'react';

const clamp01 = (v) => Math.min(1, Math.max(0, v));

/**
 * 60fps scroll-driven Awwwards transition coordinator.
 * Mutates CSS custom properties and SVG arch paths directly without triggering React re-renders.
 */
export function useAwwwardsScroll(sectionIds, onActiveChange) {
  const activeRef = useRef(0);
  const lockedRef = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stages = Array.from(document.querySelectorAll('[data-aww-stage]'));
    const bridges = Array.from(document.querySelectorAll('[data-aww-bridge-path]'));
    const ribbons = Array.from(document.querySelectorAll('[data-aww-ribbon]'));
    const progressEl = document.querySelector('[data-aww-progress-fill]');

    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const totalProgress = clamp01(scrollY / maxScroll);

      if (progressEl) {
        progressEl.style.transform = `scaleY(${totalProgress.toFixed(4)})`;
      }

      if (!reduced) {
        stages.forEach((stage) => {
          const rect = stage.getBoundingClientRect();
          const preserveCanvas = stage.dataset.awwPreserve === 'true';

          // Exit starts only once the section's bottom enters the viewport and the next section sweeps up
          const exitRaw = rect.bottom < vh ? (vh - rect.bottom) / (vh * 0.92) : 0;
          const exit = clamp01(exitRaw);

          // Enter progress: 0 when section top is at bottom of viewport, 1 when it reaches upper viewport
          const enterRaw = (vh - rect.top) / (vh * 0.82);
          const enter = clamp01(enterRaw);

          stage.style.setProperty('--aww-enter', enter.toFixed(4));
          stage.style.setProperty('--aww-exit', preserveCanvas ? (exit * 0.6).toFixed(4) : exit.toFixed(4));

          if (exit > 0.003) {
            stage.setAttribute('data-exiting', 'true');
          } else {
            stage.removeAttribute('data-exiting');
          }
        });

        // Dynamically flatten each curved section bridge from an expressive arch into a sharp horizon
        bridges.forEach((pathEl) => {
          const host = pathEl.closest('[data-aww-stage]');
          if (!host) return;
          const rect = host.getBoundingClientRect();
          // Progress 0 when approaching bottom -> 1 when top passes upper-mid viewport
          const p = clamp01((vh - rect.top) / (vh * 0.88));
          // Ease out cubic for tactile flattening
          const eased = 1 - Math.pow(1 - p, 3);
          const archPeak = Math.max(0, (1 - eased) * 96);
          const d = `M 0 100 Q 500 ${100 - archPeak.toFixed(2)} 1000 100 L 1000 104 L 0 104 Z`;
          pathEl.setAttribute('d', d);
        });

        // Subtle kinetic parallax shift on interlude ribbons
        ribbons.forEach((ribbon, idx) => {
          const rect = ribbon.getBoundingClientRect();
          if (rect.bottom < -120 || rect.top > vh + 120) return;
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const dir = idx % 2 === 0 ? 1 : -1;
          const shift = centerOffset * 72 * dir;
          ribbon.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0)`;
        });
      }

      // Active section tracking for GooeyNav, theme polarity, and ChapterRail
      if (!lockedRef.current) {
        const marker = Math.min(vh * 0.36, 260);
        let nextActive = activeRef.current;

        sectionIds.forEach((id, index) => {
          const el = document.getElementById(id);
          if (!el) return;
          const rect = el.getBoundingClientRect();
          if (rect.top <= marker && rect.bottom > marker) {
            nextActive = index;
          }
        });

        if (scrollY + vh >= document.documentElement.scrollHeight - 4) {
          nextActive = sectionIds.length - 1;
        }

        if (nextActive !== activeRef.current) {
          activeRef.current = nextActive;
          onActiveChange(nextActive);
        }
      }
    };

    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    // IntersectionObserver for crisp masked typography & hairline reveal choreography
    const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
    if (reduced) {
      revealEls.forEach((el) => el.setAttribute('data-revealed', 'true'));
    } else if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.setAttribute('data-revealed', 'true');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));

      return () => {
        if (raf) window.cancelAnimationFrame(raf);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
        observer.disconnect();
      };
    } else {
      revealEls.forEach((el) => el.setAttribute('data-revealed', 'true'));
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionIds, onActiveChange]);

  return {
    lockTracking: (ms = 850) => {
      lockedRef.current = true;
      window.setTimeout(() => {
        lockedRef.current = false;
      }, ms);
    }
  };
}

/**
 * Wraps each section with an Awwwards scroll-driven depth recession + curved liquid arch seam.
 */
export function SectionStage({
  children,
  surfaceColor,
  bridge = true,
  preserveCanvas = false,
  zIndex = 1,
  ribbonText,
  tone = 'light'
}) {
  return (
    <div
      className={`aww-stage aww-stage--${tone}${preserveCanvas ? ' aww-stage--preserve' : ''}`}
      data-aww-stage="true"
      data-aww-preserve={preserveCanvas ? 'true' : 'false'}
      style={{ '--aww-surface': surfaceColor, zIndex }}
    >
      {bridge && (
        <div className="aww-bridge" aria-hidden="true">
          <svg
            className="aww-bridge__svg"
            viewBox="0 0 1000 104"
            preserveAspectRatio="none"
            focusable="false"
          >
            <path
              data-aww-bridge-path="true"
              d="M 0 100 Q 500 8 1000 100 L 1000 104 L 0 104 Z"
              fill={surfaceColor}
            />
          </svg>
        </div>
      )}
      {ribbonText && (
        <div className={`aww-interlude aww-interlude--${tone}`} aria-hidden="true">
          <div className="aww-interlude__track" data-aww-ribbon="true">
            {Array.from({ length: 6 }).map((_, idx) => (
              <span key={idx} className="aww-interlude__chunk">
                {ribbonText}
                <span className="aww-interlude__dot" />
              </span>
            ))}
          </div>
        </div>
      )}
      <div className="aww-stage__inner">
        {children}
        <div className="aww-stage__veil" aria-hidden="true" />
      </div>
    </div>
  );
}

/**
 * Masked typography line wrapper for Awwwards-style vertical baseline unmasking.
 */
export function RevealLine({ children, delay = 0, className = '' }) {
  return (
    <span className={`aww-mask ${className}`.trim()} data-reveal="line" style={{ '--reveal-delay': `${delay}ms` }}>
      <span className="aww-mask__inner">{children}</span>
    </span>
  );
}

/**
 * Full-viewport Awwwards dual-layer shutter curtain triggered on section navigation jumps.
 */
export function PageTransitionCurtain({ state }) {
  const { phase, chapterNumber, chapterLabel } = state;
  const active = phase !== 'idle';

  return (
    <div
      className={`aww-curtain aww-curtain--${phase}`}
      aria-hidden={!active}
      data-active={active ? 'true' : 'false'}
    >
      <div className="aww-curtain__accent" />
      <div className="aww-curtain__panel">
        <div className="aww-curtain__content">
          <span className="aww-curtain__num">{chapterNumber}</span>
          <span className="aww-curtain__rule" />
          <span className="aww-curtain__label">{chapterLabel}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Minimal architectural right-edge chapter & scroll progress rail (desktop only).
 */
export function ChapterRail({ sections, activeIndex, isDark, onSelect }) {
  return (
    <aside
      className={`aww-rail${isDark ? ' aww-rail--dark' : ''}`}
      aria-label="Section progress navigation"
    >
      <span className="aww-rail__counter">
        {String(activeIndex + 1).padStart(2, '0')}
        <span className="aww-rail__slash">/</span>
        {String(sections.length).padStart(2, '0')}
      </span>
      <div className="aww-rail__track" aria-hidden="true">
        <div className="aww-rail__fill" data-aww-progress-fill="true" />
      </div>
      <div className="aww-rail__markers">
        {sections.map((section, idx) => (
          <button
            key={section.id}
            type="button"
            className={`aww-rail__btn${idx === activeIndex ? ' is-active' : ''}`}
            onClick={() => onSelect(idx)}
            aria-label={`Jump to ${section.label}`}
            aria-current={idx === activeIndex ? 'location' : undefined}
          >
            <span className="aww-rail__pip" />
            <span className="aww-rail__tip">{section.label}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
