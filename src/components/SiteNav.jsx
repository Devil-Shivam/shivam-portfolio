import React, { useEffect, useState } from 'react';
import './SiteNav.css';

/**
 * Lightweight navigation: static glass pill on desktop (no click animation),
 * hamburger + full-screen menu on phones.
 */
export default function SiteNav({ sections, activeIndex, onSelect }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 761px)');
    const close = () => mq.matches && setOpen(false);
    mq.addEventListener('change', close);
    return () => mq.removeEventListener('change', close);
  }, []);

  const select = (index) => (event) => {
    event.preventDefault();
    setOpen(false);
    onSelect(index);
  };

  return (
    <>
      <nav className="snav" aria-label="Primary">
        <ul className="snav__list">
          {sections.map((section, index) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`snav__link${index === activeIndex ? ' is-active' : ''}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                onClick={select(index)}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mnav-bar">
        <a href="#home" className="mnav-bar__brand" onClick={select(0)}>Shivam<span>.</span></a>
        <button
          type="button"
          className={`mnav-toggle${open ? ' is-open' : ''}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={`mnav${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <ul className="mnav__list">
          {sections.map((section, index) => (
            <li key={section.id} style={{ '--i': index }}>
              <a
                href={`#${section.id}`}
                tabIndex={open ? 0 : -1}
                className={`mnav__link${index === activeIndex ? ' is-active' : ''}`}
                onClick={select(index)}
              >
                <span className="mnav__num">{section.num}</span>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mnav__foot">Bhopal, India · Open for work</p>
      </div>
    </>
  );
}
