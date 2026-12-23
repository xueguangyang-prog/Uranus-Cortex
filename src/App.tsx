import { useState, type ReactNode } from 'react';
import { Button, Column, Grid } from '@carbon/react';

const media = {
  hero: 'https://images.unsplash.com/photo-1777959276997-ce00ccdf9d5f?auto=format&fit=crop&fm=jpg&q=90&w=2400',
  monoblock: 'https://images.unsplash.com/photo-1760018247832-7b0a8f615353?auto=format&fit=crop&fm=jpg&q=90&w=1600',
  twoPiece: 'https://images.unsplash.com/photo-1770275215437-a0f36921bae3?auto=format&fit=crop&fm=jpg&q=90&w=1600',
  threePiece: 'https://images.unsplash.com/photo-1757197046314-8b31cc82ebea?auto=format&fit=crop&fm=jpg&q=90&w=1600',
  machining: 'https://images.unsplash.com/photo-1755377205193-a0ade6879525?auto=format&fit=crop&fm=jpg&q=90&w=1800',
  factory: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&fm=jpg&q=90&w=1800',
};

const wheelPrograms = [
  { id: '01', name: 'Monoblock', descriptor: 'Single-piece architecture', image: media.monoblock, note: 'ONE-PIECE FORGING' },
  { id: '02', name: 'Two-piece', descriptor: 'Face and barrel configuration', image: media.twoPiece, note: 'MODULAR CONSTRUCTION' },
  { id: '03', name: 'Three-piece', descriptor: 'Component-level specification', image: media.threePiece, note: 'ASSEMBLED ARCHITECTURE' },
];

const stages = [
  ['01', 'Define the application', 'Vehicle platform, brake package, load target and intended use.'],
  ['02', 'Develop the geometry', 'Face design, spoke form, offset, width and clearance.'],
  ['03', 'Machine & finish', 'CNC operations and surface treatment to the approved specification.'],
  ['04', 'Verify the result', 'Dimensional checks and final review against the agreed brief.'],
];

const parameters = [
  ['01', 'Vehicle interface', 'PCD / Centre bore / Brake clearance'],
  ['02', 'Wheel dimensions', 'Diameter / Width / Offset'],
  ['03', 'Wheel architecture', 'Monoblock / Two-piece / Three-piece'],
  ['04', 'Surface character', 'Machined / Brushed / Painted / Custom'],
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow"><span className="eyebrow-mark" />{children}</div>;
}

function Arrow() { return <span className="arrow-mark" aria-hidden="true">↗</span>; }

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="factory-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-lockup" href="#top" aria-label="Forged Wheelworks home" onClick={closeMenu}>
            <span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-name">FORGED<span>WHEELWORKS</span></span>
          </a>
          <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span><span className="menu-glyph" aria-hidden="true">{menuOpen ? '×' : '+'}</span>
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
            <a href="#programs" onClick={closeMenu}>Wheel programs</a>
            <a href="#engineering" onClick={closeMenu}>Engineering</a>
            <a href="#fitment" onClick={closeMenu}>Fitment</a>
            <a href="#factory" onClick={closeMenu}>Manufacturing</a>
          </nav>
          <Button className="header-cta" href="#contact" kind="primary" size="md">Start a project <Arrow /></Button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-visual">
            <img src={media.hero} alt="Performance vehicle detail" fetchPriority="high" />
            <div className="hero-visual-index"><span>FW / 01</span><span>FORM · MATERIAL · MOTION</span></div>
          </div>
          <div className="hero-copy">
            <div className="hero-overline"><span>PRECISION FORGED WHEEL PROGRAMS</span><span>EST. / ENGINEERED TO SPEC</span></div>
            <h1 id="hero-title">Made to fit.<br /><em>Built to matter.</em></h1>
            <p className="hero-description">Bespoke forged wheel solutions shaped around the vehicle, the specification and the details that define it.</p>
            <div className="hero-actions">
              <Button href="#programs" kind="primary" size="lg">Explore wheel programs <Arrow /></Button>
              <a className="editorial-link" href="#engineering">Our engineering approach <span>→</span></a>
            </div>
            <div className="hero-foot"><span>01 — DESIGN INTENT</span><span>02 — ENGINEERING DISCIPLINE</span><span>03 — MANUFACTURING DETAIL</span></div>
          </div>
        </section>

        <section className="manifesto section-shell">
          <div className="manifesto-index"><Eyebrow>THE PRINCIPLE</Eyebrow><span className="mono-note">FW / 001</span></div>
          <div className="manifesto-main">
            <h2>Every wheel begins<br />with <em>the right questions.</em></h2>
            <p>What does the vehicle demand? How should the wheel sit, clear and perform? We bring those decisions into the design brief before a tool meets the material.</p>
            <a className="editorial-link" href="#fitment">Start with your application <span>→</span></a>
          </div>
        </section>

        <section className="programs-section" id="programs">
          <div className="section-shell">
            <div className="section-heading">
              <div><Eyebrow>01 / WHEEL ARCHITECTURE</Eyebrow><h2>Three constructions.<br /><em>One clear brief.</em></h2></div>
              <p>Choose the architecture that supports the design direction and application. Each program is developed around an approved vehicle specification.</p>
            </div>
            <div className="program-grid">
              {wheelPrograms.map((item) => (
                <a className="program-card" href="#contact" key={item.id}>
                  <div className="program-image"><img src={item.image} alt={item.name + ' forged wheel detail'} loading="lazy" /><span className="program-id">{item.id} / 03</span><span className="program-open"><Arrow /></span></div>
                  <div className="program-info"><div><span className="program-note">{item.note}</span><h3>{item.name}</h3><p>{item.descriptor}</p></div><span className="program-arrow">Explore <Arrow /></span></div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="engineering-section" id="engineering">
          <div className="engineering-photo"><img src={media.machining} alt="Precision machining equipment and metal workpiece" loading="lazy" /><span className="photo-stamp">ENGINEERING / PROCESS</span></div>
          <div className="engineering-panel">
            <div className="engineering-top"><Eyebrow>02 / FROM BRIEF TO COMPONENT</Eyebrow><span className="mono-note">PROCESS 04 STAGES</span></div>
            <h2>Precision is a<br /><em>sequence of decisions.</em></h2>
            <p className="engineering-intro">A disciplined development process keeps design intent, fitment requirements and manufacturing detail connected.</p>
            <div className="stage-list">
              {stages.map(([n, title, detail]) => <div className="stage-row" key={n}><span className="stage-number">{n}</span><div><h3>{title}</h3><p>{detail}</p></div><span className="stage-rule" /></div>)}
            </div>
            <a className="editorial-link editorial-link--light" href="#factory">Explore manufacturing <span>→</span></a>
          </div>
        </section>

        <section className="fitment-section section-shell" id="fitment">
          <div className="fitment-heading">
            <Eyebrow>03 / VEHICLE-SPECIFIC DEVELOPMENT</Eyebrow>
            <h2>Fitment is not<br /><em>an afterthought.</em></h2>
            <p>Vehicle data is the foundation of a wheel specification. Geometry, clearance and dimensions are considered together—not treated as isolated options.</p>
            <Button href="#contact" kind="primary" size="lg">Discuss your fitment <Arrow /></Button>
          </div>
          <div className="parameter-panel">
            <div className="parameter-header"><span>SPECIFICATION FRAMEWORK</span><span>FW / TECHNICAL</span></div>
            {parameters.map(([n, title, detail]) => <div className="parameter-row" key={n}><span className="parameter-number">{n}</span><div><h3>{title}</h3><p>{detail}</p></div><span className="parameter-plus">+</span></div>)}
            <p className="parameter-footnote">Final dimensions and compatibility are confirmed against the selected vehicle and application.</p>
          </div>
        </section>

        <section className="factory-section" id="factory">
          <div className="factory-image"><img src={media.factory} alt="Industrial manufacturing equipment" loading="lazy" /><div className="factory-image-caption"><span>MANUFACTURING ENVIRONMENT</span><span>04 / PRODUCTION</span></div></div>
          <div className="factory-copy">
            <Eyebrow>04 / MANUFACTURING DISCIPLINE</Eyebrow>
            <h2>Respect the<br /><em>process.</em></h2>
            <p>Good engineering is visible in the details: preparation, machining strategy, surface quality and inspection. We make those details part of the conversation from the beginning.</p>
            <div className="factory-values"><span>DESIGN CONTROL</span><span>PROCESS DISCIPLINE</span><span>FINISH QUALITY</span></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-shell">
            <div className="contact-top"><Eyebrow>BEGIN A PROJECT</Eyebrow><span className="mono-note">GLOBAL / CUSTOM / PARTNERSHIPS</span></div>
            <div className="contact-main"><h2>Bring us<br /><em>the brief.</em></h2><div><p>Share your vehicle, design direction or manufacturing requirements. We can start with the details that matter.</p><Button href="mailto:info@example.com" kind="primary" size="lg">Start an inquiry <Arrow /></Button><small>Business contact details to be confirmed.</small></div></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand-lockup" href="#top"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /></span><span className="brand-name">FORGED<span>WHEELWORKS</span></span></a>
        <span className="footer-center">PRECISION FORGED WHEEL PROGRAMS</span>
        <span className="footer-copy">© {new Date().getFullYear()} FORGED WHEELWORKS</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
