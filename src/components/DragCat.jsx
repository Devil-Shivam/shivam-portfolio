import React, { useEffect, useRef, useState } from 'react';
import './DragCat.css';

/**
 * Draggable tuxedo cat. Grab it, move it anywhere inside the parent section
 * (the parent must be position: relative). Release while moving to throw it —
 * it glides, bounces off the walls and settles. Eyes follow the pointer.
 *
 * props.anchorSelector : element (inside parent) used to pick the start spot
 */
export default function DragCat({ anchorSelector = '.ed-contact__hero' }) {
  const rootRef = useRef(null);
  const eyeLRef = useRef(null);
  const eyeRRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [moved, setMoved] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(false);
  const mouthTimer = useRef(null);
  const meowAudio = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    const parent = el?.parentElement;
    if (!el || !parent) return undefined;

    const st = { x: 0, y: 0, vx: 0, vy: 0, tilt: 0, drag: false, ox: 0, oy: 0, last: 0, raf: 0, placed: false };
    const samples = [];

    const bounds = () => ({
      w: Math.max(0, parent.clientWidth - el.offsetWidth),
      h: Math.max(0, parent.clientHeight - el.offsetHeight)
    });
    const clamp = () => {
      const b = bounds();
      st.x = Math.min(Math.max(0, st.x), b.w);
      st.y = Math.min(Math.max(0, st.y), b.h);
    };
    const paint = () => {
      el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
      const tiltEl = el.querySelector('.dragcat__tilt');
      if (tiltEl) tiltEl.style.transform = `rotate(${st.tilt.toFixed(2)}deg)`;
    };
    const place = () => {
      const pr = parent.getBoundingClientRect();
      const anchor = parent.querySelector(anchorSelector);
      const ar = anchor ? anchor.getBoundingClientRect() : pr;
      st.x = ar.right - pr.left - el.offsetWidth - Math.min(48, pr.width * 0.03);
      st.y = ar.bottom - pr.top - el.offsetHeight + 6;
      clamp();
      st.placed = true;
      paint();
    };

    const loop = (now) => {
      st.raf = 0;
      const dt = Math.min(0.04, (now - (st.last || now)) / 1000) || 0.016;
      st.last = now;
      if (!st.drag) {
        const b = bounds();
        st.x += st.vx * dt;
        st.y += st.vy * dt;
        if (st.x < 0) { st.x = 0; st.vx = Math.abs(st.vx) * 0.55; }
        if (st.x > b.w) { st.x = b.w; st.vx = -Math.abs(st.vx) * 0.55; }
        if (st.y < 0) { st.y = 0; st.vy = Math.abs(st.vy) * 0.55; }
        if (st.y > b.h) { st.y = b.h; st.vy = -Math.abs(st.vy) * 0.55; }
        const f = Math.exp(-dt * 3.2);
        st.vx *= f;
        st.vy *= f;
        st.tilt += ((st.vx / 90) - st.tilt) * Math.min(1, dt * 10);
        paint();
        if (Math.hypot(st.vx, st.vy) > 4 || Math.abs(st.tilt) > 0.05) st.raf = requestAnimationFrame(loop);
        else { st.tilt = 0; paint(); st.last = 0; }
      } else {
        st.tilt += ((st.vx / 70) - st.tilt) * Math.min(1, dt * 12);
        st.vx *= 0.9;
        paint();
        st.raf = requestAnimationFrame(loop);
      }
    };
    const kick = () => { if (!st.raf) st.raf = requestAnimationFrame(loop); };

    const onDown = (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture?.(e.pointerId);
      const pr = parent.getBoundingClientRect();
      st.drag = true;
      st.ox = e.clientX - pr.left - st.x;
      st.oy = e.clientY - pr.top - st.y;
      st.vx = 0; st.vy = 0;
      samples.length = 0;
      setDragging(true);
      setMoved(true);
      kick();
    };
    const onMove = (e) => {
      if (!st.drag) return;
      const pr = parent.getBoundingClientRect();
      const nx = e.clientX - pr.left - st.ox;
      const ny = e.clientY - pr.top - st.oy;
      st.vx = (nx - st.x) * 40; // feeds tilt while dragging
      st.x = nx; st.y = ny;
      clamp();
      samples.push({ t: performance.now(), x: st.x, y: st.y });
      if (samples.length > 6) samples.shift();
    };
    const onUp = (e) => {
      if (!st.drag) return;
      st.drag = false;
      el.releasePointerCapture?.(e.pointerId);
      setDragging(false);
      const now = performance.now();
      const recent = samples.filter((s) => now - s.t < 90);
      if (recent.length >= 2) {
        const a = recent[0];
        const z = recent[recent.length - 1];
        const dt = Math.max(0.016, (z.t - a.t) / 1000);
        st.vx = Math.max(-2200, Math.min(2200, (z.x - a.x) / dt));
        st.vy = Math.max(-2200, Math.min(2200, (z.y - a.y) / dt));
      } else { st.vx = 0; st.vy = 0; }
      st.last = 0;
      kick();
    };

    const onPointer = (e) => {
      const r = el.getBoundingClientRect();
      const dx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 420));
      const dy = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height * 0.4)) / 320));
      const t = `translate(${(dx * 4.5).toFixed(2)}px, ${(dy * 3.5).toFixed(2)}px)`;
      if (eyeLRef.current) eyeLRef.current.style.transform = t;
      if (eyeRRef.current) eyeRRef.current.style.transform = t;
    };
    const onResize = () => { clamp(); paint(); };

    place();
    const settle = window.setTimeout(place, 350); // after reveal animations / fonts
    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.clearTimeout(settle);
      window.clearTimeout(mouthTimer.current);
      meowAudio.current?.pause();
      cancelAnimationFrame(st.raf);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
    };
  }, [anchorSelector]);

  return (
    <div
      ref={rootRef}
      className={`dragcat cursor-target${dragging ? ' is-dragging' : ''}${moved ? ' has-moved' : ''}${mouthOpen ? ' is-mouth-open' : ''}`}
      data-cursor-label="Pet me"
      onPointerDown={() => {
        if (!meowAudio.current) meowAudio.current = new Audio('/cat-meow.mp3');
        meowAudio.current.pause();
        meowAudio.current.currentTime = 0;
        meowAudio.current.play().catch(() => {});
      }}
      onClick={() => { setMouthOpen(true); window.clearTimeout(mouthTimer.current); mouthTimer.current = window.setTimeout(() => setMouthOpen(false), 900); }}
      role="img"
      aria-label="A cat you can drag around"
    >
      <span className="dragcat__hint">DRAG ME</span>
      <div className="dragcat__art"><svg viewBox="0 0 200 230">
        <defs>
          <linearGradient id="dc-fur" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3b3f4d" />
            <stop offset="1" stopColor="#1d2029" />
          </linearGradient>
        </defs>
        <g className="dragcat__tilt">
          {/* tail */}
          <g className="dragcat__tail">
            <path d="M150 204 C206 206 214 150 190 122 C184 114 192 106 200 114 C232 150 222 226 150 224 Z" fill="url(#dc-fur)" stroke="#0e1016" strokeWidth="3" strokeLinejoin="round" />
            <path d="M198 116 C204 122 208 128 212 136 C204 134 198 128 194 122Z" fill="#f6f1ea" />
          </g>
          {/* body */}
          <g className="dragcat__breathe">
            <path d="M56 226 C38 226 34 190 44 160 C54 132 78 120 100 120 C122 120 146 132 156 160 C166 190 162 226 144 226 Z" fill="url(#dc-fur)" stroke="#0e1016" strokeWidth="3" strokeLinejoin="round" />
            <path d="M78 226 C70 200 76 166 100 156 C124 166 130 200 122 226 Z" fill="#f6f1ea" stroke="#0e1016" strokeWidth="2.2" strokeLinejoin="round" />
            {/* paws */}
            <path d="M62 226 C58 208 66 196 80 196 C94 196 96 208 94 226 Z" fill="#f6f1ea" stroke="#0e1016" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M106 226 C104 208 106 196 120 196 C134 196 142 208 138 226 Z" fill="#f6f1ea" stroke="#0e1016" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M76 214 v8 M86 214 v8 M114 214 v8 M124 214 v8" stroke="#0e1016" strokeWidth="2" strokeLinecap="round" />
          </g>
          {/* head */}
          <g>
            <g className="dragcat__ear-l">
              <path d="M44 74 L40 18 L88 46 Z" fill="url(#dc-fur)" stroke="#0e1016" strokeWidth="3" strokeLinejoin="round" />
              <path d="M50 64 L48 34 L72 49 Z" fill="#ff9bb0" />
            </g>
            <path d="M156 74 L160 18 L112 46 Z" fill="url(#dc-fur)" stroke="#0e1016" strokeWidth="3" strokeLinejoin="round" />
            <path d="M150 64 L152 34 L128 49 Z" fill="#ff9bb0" />
            <ellipse cx="100" cy="86" rx="64" ry="52" fill="url(#dc-fur)" stroke="#0e1016" strokeWidth="3" />
            {/* white blaze + muzzle */}
            <path d="M100 38 C92 56 90 70 96 84 L104 84 C110 70 108 56 100 38Z" fill="#f6f1ea" />
            <ellipse cx="100" cy="108" rx="28" ry="19" fill="#f6f1ea" />
            {/* eyes */}
            <g className="dragcat__eye">
              <ellipse cx="72" cy="82" rx="14" ry="16" fill="#e9f7b8" stroke="#0e1016" strokeWidth="2.6" />
              <g ref={eyeLRef}><ellipse cx="72" cy="84" rx="6.5" ry="10.5" fill="#0e1016" /><circle cx="69.5" cy="79" r="2.6" fill="#fff" /></g>
            </g>
            <g className="dragcat__eye">
              <ellipse cx="128" cy="82" rx="14" ry="16" fill="#e9f7b8" stroke="#0e1016" strokeWidth="2.6" />
              <g ref={eyeRRef}><ellipse cx="128" cy="84" rx="6.5" ry="10.5" fill="#0e1016" /><circle cx="125.5" cy="79" r="2.6" fill="#fff" /></g>
            </g>
            {/* nose + mouth */}
            <path d="M93 101 h14 l-7 8 Z" fill="#ff7d95" stroke="#0e1016" strokeWidth="2.2" strokeLinejoin="round" />
            <g className="dragcat__mouth-closed" fill="none" stroke="#0e1016" strokeWidth="2.4" strokeLinecap="round">
              <path d="M100 109 v5 M100 114 q-7 8 -16 3 M100 114 q7 8 16 3" />
            </g>
            <g className={`dragcat__mouth-open${mouthOpen ? ' is-open' : ''}`}>
              <path d="M88 116 Q100 134 112 116 Q100 120 88 116Z" fill="#7a1d33" stroke="#0e1016" strokeWidth="2.2" strokeLinejoin="round" />
              <ellipse cx="100" cy="125" rx="5" ry="3" fill="#ff7d95" />
            </g>
            {/* whiskers */}
            <g stroke="#f6f1ea" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.9">
              <path d="M70 108 L26 100 M70 114 L24 120 M72 120 L32 138" />
              <path d="M130 108 L174 100 M130 114 L176 120 M128 120 L168 138" />
            </g>
          </g>
        </g>
      </svg></div>
    </div>
  );
}
