import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import SiteNav from './components/SiteNav.jsx';
import Preloader from './components/Preloader.jsx';
import FlexCarousel from './components/FlexCarousel.jsx';
import PortfolioHero from './components/PortfolioHero.jsx';
import TargetCursor from './components/TargetCursor.jsx';
import FluxLines from './components/FluxLines.jsx';
import ProfileCard from './components/ProfileCard.jsx';
import PixelCard from './components/PixelCard.jsx';
import DragCat from './components/DragCat.jsx';
import CurvedInput from './components/CurvedInput.jsx';
import Oneko from 'react-cursor-cat';
import {
  ChapterRail,
  RevealLine,
  SectionStage,
  useAwwwardsScroll
} from './components/SectionTransitions.jsx';
import projects from './data/projects.js';
import './styles/awwwards.css';
import './styles/liquid-glass.css';
import './styles/refine.css';

const SECTIONS = [
  { id: 'home', label: 'Home', num: '00', dark: false },
  { id: 'about', label: 'About', num: '01', dark: false },
  { id: 'education', label: 'Education', num: '02', dark: false },
  { id: 'experience', label: 'Experience', num: '03', dark: false },
  { id: 'work', label: 'Work', num: '04', dark: false },
  { id: 'contact', label: 'Contact', num: '05', dark: false }
];

// Shader backgrounds are full-screen and noise-heavy. Keep their render scale
// conservative on constrained GPUs while retaining the original desktop look.
function getAdaptiveDpr() {
  if (typeof window === 'undefined') return 1;
  const memory = navigator.deviceMemory || 4;
  const cores = navigator.hardwareConcurrency || 4;
  const saveData = Boolean(navigator.connection?.saveData);
  if (saveData || memory <= 2 || cores <= 4) return 0.72;
  if (memory <= 4 || cores <= 6) return 0.85;
  return 1;
}
const FLUX_DPR = getAdaptiveDpr();

function useFinePointer() {
  const [fine, setFine] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  );
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return fine;
}

// Isolated so the per-second clock tick doesn't re-render the whole page.
function LocalTime() {
  const [time, setTime] = useState(formatISTTime);
  useEffect(() => {
    const id = window.setInterval(() => setTime(formatISTTime()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="ed-dir-value">{time}</span>;
}

const FOCUS_AREAS = [
  { num: '01', name: 'Interface Craft' },
  { num: '02', name: 'Full-Stack Systems' },
  { num: '03', name: 'Interactive Motion' }
];

const TOOLKIT = [
  { name: 'HTML', category: 'Frontend' },
  { name: 'CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },
  { name: 'Three.js', category: 'Motion' },
  { name: 'GSAP', category: 'Motion' },
  { name: 'Git', category: 'Backend' }
];

const TOOLKIT_FILTERS = ['All', 'Frontend', 'Backend', 'Motion'];

const EDUCATION = [
  {
    num: '01',
    level: 'Bachelor of Technology',
    course: 'B.Tech — Computer Science',
    institute: 'TIT College, Bhopal',
    marks: 'Appearing',
    session: '2026–2029',
    highlight: 'Core software engineering, algorithms, and full-stack web architecture.'
  },
  {
    num: '02',
    level: 'Diploma',
    course: 'Diploma — Computer Science & Engineering',
    institute: 'BTEUP, Uttar Pradesh',
    marks: '80%',
    session: 'Completed',
    highlight: 'Foundational programming, relational data systems, and hands-on web development.'
  },
  {
    num: '03',
    level: 'Class XII',
    course: 'Senior Secondary (Class 12)',
    institute: 'Add school name',
    marks: 'Add percentage',
    session: 'Add session years',
    highlight: 'Mathematics, physics, and analytical problem-solving groundwork.'
  },
  {
    num: '04',
    level: 'Class X',
    course: 'Secondary (Class 10)',
    institute: 'Add school name',
    marks: 'Add percentage',
    session: 'Add session years',
    highlight: 'Early academic foundation in computing and logic.'
  }
];

const DISCIPLINES = [
  {
    num: '01',
    title: 'Frontend Development',
    stack: 'React · HTML · CSS · JS',
    description:
      'Architecting responsive, component-driven interfaces with sharp visual hierarchy, clean state management, and fast rendering.'
  },
  {
    num: '02',
    title: 'MERN Stack',
    stack: 'Node.js · Express · MongoDB',
    description:
      'Building end-to-end web products from REST APIs and authentication flows to reliable database schemas and clean client integrations.'
  },
  {
    num: '03',
    title: 'Creative UI',
    stack: 'Three.js · GSAP · WebGL',
    description:
      'Pairing tactile motion choreography, custom shaders, and expressive typography so every interaction feels deliberate and alive.'
  },
  {
    num: '04',
    title: 'Problem Solving',
    stack: 'Architecture · Debugging · Git',
    description:
      'Turning ambiguous concepts into maintainable products by focusing on real edge cases, performance budgets, and clean code structure.'
  }
];

const CONTACT_EMAIL = 'your-email@example.com';

function formatISTTime() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    }).format(new Date());
  } catch {
    return 'IST (UTC+5:30)';
  }
}

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [toolkitFilter, setToolkitFilter] = useState('All');
  const [activeEdu, setActiveEdu] = useState(0);
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [mailStatus, setMailStatus] = useState({ type: '', text: '' });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const finePointer = useFinePointer();
  const handleLoaded = useCallback(() => setLoaded(true), []);
  const sectionIds = useMemo(() => SECTIONS.map((s) => s.id), []);

  const handleActiveChange = useCallback((nextIdx) => {
    setActiveIndex(nextIdx);
  }, []);

  const { lockTracking } = useAwwwardsScroll(sectionIds, handleActiveChange);

  // Direct smooth scroll — no curtain / click animation.
  const transitionToSection = useCallback(
    (index) => {
      const target = SECTIONS[index];
      if (!target) return;
      const el = document.getElementById(target.id);
      if (!el) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setActiveIndex(index);
      lockTracking(900);
      const top = index === 0 ? 0 : el.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    },
    [lockTracking]
  );

  // Intercept internal hash links (e.g. Hero's "SCROLL TO EXPLORE" link) for cohesive Awwwards transitions
  const handleMainClick = useCallback(
    (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const idx = SECTIONS.findIndex((s) => `#${s.id}` === hash);
      if (idx >= 0) {
        event.preventDefault();
        transitionToSection(idx);
      }
    },
    [transitionToSection]
  );

  const visibleToolkit = useMemo(
    () => (toolkitFilter === 'All' ? TOOLKIT : TOOLKIT.filter((item) => item.category === toolkitFilter)),
    [toolkitFilter]
  );

  const selectedEducation = EDUCATION[activeEdu] || EDUCATION[0];
  const isDarkSection = SECTIONS[activeIndex]?.dark ?? false;

  const handleMailSubmit = (email) => {
    const trimmed = String(email || '').trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setMailStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return false;
    }
    setMailStatus({
      type: 'ok',
      text: `Drafting an email reply for ${trimmed} — opening your mail app.`
    });
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=Portfolio%20enquiry&body=Please%20contact%20me%20at%20${encodeURIComponent(trimmed)}`;
    return true;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setMailStatus({ type: 'ok', text: `Direct email: ${CONTACT_EMAIL}` });
    }
  };

  return (
    <main onClick={handleMainClick} className={loaded ? 'is-loaded' : 'is-booting'}>
      <Preloader onDone={handleLoaded} />
      {loaded && finePointer && (
        <Oneko catColor="#eb412a" catSize={48} catShadow={0.4} catSpeed={0.25} catIdleAnimation="idle" catIdleDelay={5000} />
      )}
      {loaded && finePointer && (
      <TargetCursor
        targetSelector="a, button, input, [role='button'], .cursor-target"
        cursorColor="#eb412a"
        cursorColorOnTarget={isDarkSection ? '#f4f5f7' : '#181b22'}
        spinDuration={2.4}
        hideDefaultCursor
        parallaxOn
        blendMode="normal"
      />
      )}

      <SiteNav sections={SECTIONS} activeIndex={activeIndex} onSelect={transitionToSection} />

      <ChapterRail
        sections={SECTIONS}
        activeIndex={activeIndex}
        isDark={isDarkSection}
        onSelect={transitionToSection}
      />

      {/* 00 — HERO (Animation & Layout Preserved Untouched) */}
      <SectionStage surfaceColor="#dfe2e7" bridge={false} preserveCanvas zIndex={1} tone="light">
        <PortfolioHero />
      </SectionStage>

      {/* 01 — ABOUT */}
      <SectionStage
        surfaceColor="#ffffff"
        bridge
        zIndex={2}
        tone="light"
        ribbonText="01 · About · Full-Stack Craft · India"
      >
        <section className="ed-about" id="about" aria-label="About Shivam">
          <div className="ed-about__flux" aria-hidden="true">
            <FluxLines
              colors={['#343a46', '#eb412a', '#7f8eab']}
              glow={1.3}
              rimWidth={0.18}
              lineWidth={0.8}
              speed={0.32}
              scale={1.8}
              turbulence={0.75}
              dpr={FLUX_DPR}
              mouseInteraction={finePointer}
              mouseStrength={0.65}
              clickSwirl={finePointer}
              opacity={0.58}
              lightMode
              transparent
            />
          </div>

          <div className="ed-shell">
            <div className="ed-header-bar">
              <div className="ed-chapter">
                <span className="ed-chapter__num">01</span>
                <span>About</span>
              </div>
              <span className="ed-meta-note">India · Available for work</span>
            </div>
            <div className="ed-header-rule" data-reveal="rule" />

            <div className="ed-about__thesis">
              <h2 className="ed-display ed-about__headline">
                <RevealLine delay={40}>Building digital </RevealLine>
                <RevealLine delay={120}>
                  <em>experiences</em>
                </RevealLine>
                <br />
                <RevealLine delay={200}>with purpose and craft.</RevealLine>
              </h2>
            </div>

            <div className="ed-header-rule" data-reveal="rule" />

            <div className="ed-about__columns">
              <div data-reveal="fade" style={{ '--reveal-delay': '60ms' }}>
                <p className="ed-about__col-label">Core Focus</p>
                <ul className="ed-focus-list">
                  {FOCUS_AREAS.map((area) => (
                    <li key={area.num} className="ed-focus-item">
                      <span className="ed-focus-item__name">{area.name}</span>
                      <span className="ed-focus-item__idx">{area.num}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div data-reveal="fade" style={{ '--reveal-delay': '140ms' }}>
                <p className="ed-about__col-label">Perspective</p>
                <p className="ed-about__lead">
                  I’m Shivam, a full-stack developer focused on creating thoughtful, interactive, and useful web
                  experiences.
                </p>
                <p className="ed-about__body">
                  I enjoy turning ideas into working products — from clean interfaces and smooth animations to APIs,
                  authentication, and database-backed applications. I care about the details, the performance, and how
                  everything feels to use.
                </p>
                <button type="button" className="ed-cta-link" onClick={() => transitionToSection(5)}>
                  <span>Let’s build something</span>
                  <span className="ed-cta-link__arrow" aria-hidden="true">
                    ↗
                  </span>
                </button>
              </div>

              <div className="ed-about__col--toolkit" data-reveal="fade" style={{ '--reveal-delay': '220ms' }}>
                <div className="ed-toolkit__top">
                  <p className="ed-about__col-label" style={{ margin: 0 }}>
                    Toolkit
                  </p>
                  <div className="ed-toolkit__filters" role="tablist" aria-label="Filter skills by category">
                    {TOOLKIT_FILTERS.map((category) => (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={toolkitFilter === category}
                        className={`ed-filter-btn${toolkitFilter === category ? ' is-active' : ''}`}
                        onClick={() => setToolkitFilter(category)}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ed-toolkit__grid">
                  {visibleToolkit.map((skill) => (
                    <div key={skill.name} className="ed-toolkit__cell">
                      <span className="ed-toolkit__name">{skill.name}</span>
                      <span className="ed-toolkit__cat">{skill.category}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionStage>

      {/* 02 — EDUCATION */}
      <SectionStage
        surfaceColor="#ffffff"
        bridge
        zIndex={3}
        tone="light"
        ribbonText="02 · Education · Academic Ledger · Computer Science"
      >
        <section className="ed-education" id="education" aria-label="Education">
          <div className="ed-education__bg" aria-hidden="true">
            <FluxLines
              colors={['#343a46', '#eb412a', '#7f8eab']}
              glow={1.2}
              rimWidth={0.18}
              lineWidth={0.8}
              speed={0.3}
              scale={1.8}
              turbulence={0.75}
              dpr={FLUX_DPR}
              mouseInteraction={finePointer}
              mouseStrength={0.65}
              clickSwirl={finePointer}
              opacity={0.5}
              lightMode
              transparent
            />
          </div>

          <div className="ed-shell">
            <div className="ed-header-bar">
              <div className="ed-chapter">
                <span className="ed-chapter__num">02</span>
                <span>Education</span>
              </div>
              <span className="ed-meta-note">Learning · Building · Growing</span>
            </div>
            <div className="ed-header-rule ed-header-rule--light" data-reveal="rule" />

            <div className="ed-edu-split">
              <div className="ed-edu-sticky">
                <h2 className="ed-display ed-edu-headline">
                  <RevealLine delay={40}>My academic </RevealLine>
                  <br />
                  <RevealLine delay={130}>
                    <em>journey.</em>
                  </RevealLine>
                </h2>
                <p className="ed-edu-intro" data-reveal="fade" style={{ '--reveal-delay': '180ms' }}>
                  Four milestones that shape my engineering foundation. Select any entry to inspect its focus and
                  academic timeline.
                </p>

                <div data-reveal="fade" style={{ '--reveal-delay': '240ms' }}>
                  <PixelCard
                    key={selectedEducation.num}
                    variant={activeEdu % 2 ? 'blue' : 'default'}
                    theme="light"
                    className="ed-edu-spotlight"
                    radius={18}
                    gap={6}
                    speed={26}
                    opacity={0.26}
                    glow={0.35}
                    trigger="hover"
                  >
                    <div className="ed-edu-spotlight__body">
                      <span className="ed-edu-spotlight__tag">
                        Milestone {selectedEducation.num} / 04 · {selectedEducation.session}
                      </span>
                      <div>
                        <h3 className="ed-edu-spotlight__title">{selectedEducation.course}</h3>
                        <p className="ed-edu-spotlight__meta" style={{ margin: 0 }}>
                          {selectedEducation.institute} · {selectedEducation.marks}
                        </p>
                      </div>
                    </div>
                  </PixelCard>
                </div>
              </div>

              <div className="ed-ledger" data-reveal="fade" style={{ '--reveal-delay': '120ms' }}>
                {EDUCATION.map((item, index) => {
                  const isActive = activeEdu === index;
                  return (
                    <article key={item.num} className={`ed-ledger-row${isActive ? ' is-active' : ''}`}>
                      <button
                        type="button"
                        className="ed-ledger-trigger"
                        aria-expanded={isActive}
                        onClick={() => setActiveEdu(index)}
                        onMouseEnter={() => setActiveEdu(index)}
                      >
                        <span className="ed-ledger-num">{item.num}</span>
                        <span className="ed-ledger-main">
                          <span className="ed-ledger-level">{item.level}</span>
                          <h3 className="ed-ledger-course">{item.course}</h3>
                        </span>
                        <span className="ed-ledger-session">{item.session}</span>
                      </button>

                      <div className="ed-ledger-drawer">
                        <div className="ed-ledger-drawer__inner">
                          <div className="ed-ledger-details">
                            <strong>{item.institute}</strong>
                            <span className="ed-sep" aria-hidden="true">
                              ·
                            </span>
                            <span>Result: {item.marks}</span>
                            <span className="ed-sep" aria-hidden="true">
                              ·
                            </span>
                            <span>{item.highlight}</span>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </SectionStage>

      {/* 03 — EXPERIENCE */}
      <SectionStage
        surfaceColor="#ffffff"
        bridge
        zIndex={4}
        tone="light"
        ribbonText="03 · Experience · Engineering Practice · Capabilities"
      >
        <section className="ed-experience" id="experience" aria-label="Experience">
          <div className="ed-experience__flux" aria-hidden="true">
            <FluxLines
              colors={['#343a46', '#eb412a', '#7f8eab']}
              glow={1.3}
              rimWidth={0.18}
              lineWidth={0.8}
              flowDirection="down"
              speed={0.32}
              scale={1.8}
              turbulence={0.75}
              dpr={FLUX_DPR}
              mouseInteraction={finePointer}
              mouseStrength={0.65}
              clickSwirl={finePointer}
              opacity={0.6}
              lightMode
              transparent
            />
          </div>

          <div className="ed-shell">
            <div className="ed-header-bar">
              <div className="ed-chapter">
                <span className="ed-chapter__num">03</span>
                <span>Experience</span>
              </div>
              <span className="ed-meta-note">Profile · Development Practice</span>
            </div>
            <div className="ed-header-rule" data-reveal="rule" />

            <div className="ed-exp-head">
              <h2 className="ed-display ed-exp-headline">
                <RevealLine delay={40}>Curious by nature.</RevealLine>
                <br />
                <RevealLine delay={140}>
                  <em>Builder by practice.</em>
                </RevealLine>
              </h2>
              <p className="ed-exp-summary" data-reveal="fade" style={{ '--reveal-delay': '180ms' }}>
                I’m building hands-on experience through frontend development, full-stack projects, and continuous
                learning — experimenting with modern web technologies and turning concepts into polished interfaces.
              </p>
            </div>

            <div className="ed-exp-stage">
              <div className="ed-exp-pedestal" data-reveal="fade" style={{ '--reveal-delay': '80ms' }}>
                <ProfileCard
                  name="Shivam Kumar Pandey"
                  title="Full-Stack Developer"
                  handle="shivam"
                  status="Open to opportunities"
                  contactText="Contact"
                  avatarUrl="/shivam-photo.jpg"
                  holo={0.78}
                  glare={0.52}
                  tiltStrength={12}
                  parallax={8}
                  radius={18}
                  enableTilt
                  intro
                  showUserInfo
                  theme="light"
                  onContactClick={() => transitionToSection(5)}
                />
              </div>

              <div className="ed-exp-dossier" data-reveal="fade" style={{ '--reveal-delay': '160ms' }}>
                <div className="ed-discipline-list">
                  {DISCIPLINES.map((discipline, idx) => (
                    <button
                      key={discipline.num}
                      type="button"
                      className={`ed-discipline${activeDiscipline === idx ? ' is-active' : ''}`}
                      onClick={() => setActiveDiscipline(idx)}
                      onMouseEnter={() => setActiveDiscipline(idx)}
                    >
                      <span className="ed-discipline__num">{discipline.num}</span>
                      <div>
                        <h3 className="ed-discipline__title">{discipline.title}</h3>
                        <p className="ed-discipline__desc">{discipline.description}</p>
                      </div>
                      <span className="ed-discipline__stack">{discipline.stack}</span>
                    </button>
                  ))}
                </div>

                <div className="ed-exp-footnote">
                  <span>Hands-on projects across UI systems, APIs, and interactive WebGL.</span>
                  <button type="button" className="ed-cta-link" onClick={() => transitionToSection(4)}>
                    <span>Explore selected work</span>
                    <span className="ed-cta-link__arrow" aria-hidden="true">
                      ↓
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </SectionStage>

      {/* 04 — WORK */}
      <SectionStage
        surfaceColor="#ffffff"
        bridge
        preserveCanvas
        zIndex={5}
        tone="light"
        ribbonText="04 · Selected Work · Interactive Showcase"
      >
        <section className="work section-pad" id="work">
          <div className="work-flux" aria-hidden="true">
            <FluxLines
              colors={['#343a46', '#eb412a', '#7f8eab']}
              glow={1.2}
              rimWidth={0.18}
              lineWidth={0.8}
              speed={0.3}
              scale={1.8}
              turbulence={0.75}
              dpr={FLUX_DPR}
              mouseInteraction={finePointer}
              mouseStrength={0.55}
              clickSwirl={finePointer}
              opacity={0.5}
              lightMode
              transparent
            />
          </div>
          <div className="section-kicker">
            <span>04 / SELECTED WORK</span>
            <span>IDEAS MADE INTERACTIVE</span>
          </div>
          <div className="work-heading">
            <h2>
              Things I’ve
              <br />
              <em>worked on.</em>
            </h2>
            <p>A selection of projects, experiments and interfaces. Drag the gallery or use your trackpad to explore.</p>
          </div>
          <div className="carousel-wrap">
            <FlexCarousel
              items={projects}
              preset="liquid"
              intro="rise"
              cardHeight={0.58}
              gap={18}
              radius={5}
              squeeze={0.16}
              focusOnClick
              captions
              autoplay={false}
            />
          </div>
          <div className="project-notes">
            <div>
              <span>01</span>
              <strong>Duo Studio</strong>
              <small>Company portfolio platform</small>
            </div>
            <div>
              <span>02</span>
              <strong>Moodify</strong>
              <small>AI-powered mood music app</small>
            </div>
            <div>
              <span>03</span>
              <strong>Experiments</strong>
              <small>Creative frontend explorations</small>
            </div>
          </div>
        </section>
      </SectionStage>

      {/* 05 — CONTACT */}
      <SectionStage surfaceColor="#ffffff" bridge zIndex={6} tone="light">
        <section className="ed-contact" id="contact" aria-label="Contact">
          <div className="ed-contact__flux" aria-hidden="true">
            <FluxLines
              colors={['#343a46', '#eb412a', '#7f8eab']}
              glow={1.35}
              rimWidth={0.18}
              lineWidth={0.8}
              flowDirection="down"
              speed={0.34}
              scale={1.8}
              turbulence={0.8}
              dpr={FLUX_DPR}
              mouseInteraction={finePointer}
              mouseStrength={0.7}
              clickSwirl={finePointer}
              opacity={0.62}
              lightMode
              transparent
            />
          </div>

          <DragCat anchorSelector=".ed-contact__hero" />

          <div className="ed-shell">
            <div className="ed-header-bar">
              <div className="ed-chapter">
                <span className="ed-chapter__num">05</span>
                <span>Contact</span>
              </div>
              <span className="ed-meta-note">Have a project in mind?</span>
            </div>
            <div className="ed-header-rule" data-reveal="rule" />

            <div className="ed-contact__hero">
              <h2 className="ed-display ed-contact__headline">
                <RevealLine delay={40}>Let’s make</RevealLine>
                <br />
                <RevealLine delay={140}>
                  <em>it happen.</em>
                </RevealLine>
              </h2>
            </div>

            <div className="ed-contact__grid">
              <div data-reveal="fade" style={{ '--reveal-delay': '100ms' }}>
                <p className="ed-contact__prompt">
                  Drop your email below and I’ll reach out — whether it’s a full-stack product, creative frontend build,
                  or engineering opportunity.
                </p>

                <div className="ed-contact__input-wrap">
                  <CurvedInput
                    placeholder="Your email address"
                    buttonText="Send"
                    bend={12}
                    height={62}
                    width="100%"
                    backgroundColor="#ffffff"
                    textColor="#14171f"
                    placeholderColor="#737b89"
                    borderColor="rgba(20,23,31,0.2)"
                    buttonColor="#eb412a"
                    buttonTextColor="#ffffff"
                    onSubmit={handleMailSubmit}
                  />
                </div>

                {mailStatus.text && (
                  <p
                    className={`ed-contact__status${mailStatus.type === 'error' ? ' ed-contact__status--error' : ''}`}
                    role="status"
                  >
                    {mailStatus.text}
                  </p>
                )}

                <div className="ed-contact__quick">
                  <button type="button" className="ed-copy-btn" onClick={handleCopyEmail}>
                    <span>{copiedEmail ? 'Email copied to clipboard' : `Copy ${CONTACT_EMAIL}`}</span>
                  </button>
                </div>
              </div>

              <div className="ed-contact__dir" data-reveal="fade" style={{ '--reveal-delay': '180ms' }}>
                <div className="ed-dir-row">
                  <span className="ed-dir-label">Location</span>
                  <span className="ed-dir-value">Bhopal, India</span>
                </div>
                <div className="ed-dir-row">
                  <span className="ed-dir-label">Local Time</span>
                  <LocalTime />
                </div>
                <div className="ed-dir-row">
                  <span className="ed-dir-label">Availability</span>
                  <span className="ed-dir-value">Open for roles &amp; freelance</span>
                </div>
                <div className="ed-dir-row">
                  <span className="ed-dir-label">GitHub</span>
                  <a className="ed-dir-value" href="#contact" onClick={(e) => { e.preventDefault(); handleCopyEmail(); }}>
                    Add GitHub URL ↗
                  </a>
                </div>
                <div className="ed-dir-row">
                  <span className="ed-dir-label">LinkedIn</span>
                  <a className="ed-dir-value" href="#contact" onClick={(e) => { e.preventDefault(); handleCopyEmail(); }}>
                    Add LinkedIn URL ↗
                  </a>
                </div>
              </div>
            </div>

            <footer className="ed-colophon">
              <span>Shivam Kumar Pandey · © {new Date().getFullYear()}</span>
              <button type="button" className="ed-top-btn" onClick={() => transitionToSection(0)}>
                <span>Back to top</span>
                <span aria-hidden="true">↑</span>
              </button>
            </footer>
          </div>
        </section>
      </SectionStage>
    </main>
  );
}
