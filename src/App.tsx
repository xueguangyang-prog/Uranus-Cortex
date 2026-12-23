import { useState, type ReactNode } from 'react';
import { Button, Column, Grid } from '@carbon/react';

const media = {
  wheel: 'https://images.unsplash.com/photo-1760018247832-7b0a8f615353?auto=format&fit=crop&fm=jpg&q=85&w=1400',
  wheelTwo: 'https://images.unsplash.com/photo-1770275215437-a0f36921bae3?auto=format&fit=crop&fm=jpg&q=85&w=1400',
  wheelThree: 'https://images.unsplash.com/photo-1757197046314-8b31cc82ebea?auto=format&fit=crop&fm=jpg&q=85&w=1400',
  car: 'https://images.unsplash.com/photo-1777959276997-ce00ccdf9d5f?auto=format&fit=crop&fm=jpg&q=85&w=1800',
  factory: 'https://images.unsplash.com/photo-1647427060118-4911c9821b82?auto=format&fit=crop&fm=jpg&q=85&w=1800',
  industrial: 'https://images.unsplash.com/photo-1755377205193-a0ade6879525?auto=format&fit=crop&fm=jpg&q=85&w=1400',
};

const platforms = [
  { number: '01', name: 'Monoblock', detail: 'One-piece forged construction', image: media.wheel },
  { number: '02', name: 'Two-piece', detail: 'A tailored balance of form and function', image: media.wheelTwo },
  { number: '03', name: 'Three-piece', detail: 'Modular architecture. Individual character.', image: media.wheelThree },
];

const process = [
  ['01', 'Material selection', 'Begin with a specification-led material and blank selection.'],
  ['02', 'Forging & forming', 'Shape the foundation around strength, structure and intent.'],
  ['03', 'CNC machining', 'Translate the design into precise geometry and finish.'],
  ['04', 'Inspection', 'Verify critical dimensions and workmanship before release.'],
];

const specifications = [
  ['Fitment geometry', 'PCD · Offset · Centre bore'],
  ['Wheel architecture', 'Diameter · Width · Profile'],
  ['Surface treatment', 'Machined · Painted · Brushed'],
  ['Construction', 'Monoblock · 2-piece · 3-piece'],
];

function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="section-eyebrow"><span />{children}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="factory-site">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="header-inner">
          <a className="wordmark" href="#top" aria-label="Forged Wheelworks home" onClick={closeMenu}>
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="wordmark-type">FORGED<span>WHEELWORKS</span></span>
          </a>
          <button className="mobile-menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>
            <span>{menuOpen ? 'Close' : 'Menu'}</span><span className="menu-glyph" aria-hidden="true">{menuOpen ? '×' : '＋'}</span>
          </button>
          <nav id="primary-navigation" className={menuOpen ? 'primary-nav is-open' : 'primary-nav'} aria-label="Primary navigation">
            <a href="#wheels" onClick={closeMenu}>Wheels</a>
            <a href="#engineering" onClick={closeMenu}>Engineering</a>
            <a href="#custom" onClick={closeMenu}>Customization</a>
            <a href="#factory" onClick={closeMenu}>Factory</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
          <Button className="header-cta" href="#contact" kind="primary" size="md">Start a project <span aria-hidden="true">↗</span></Button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-image" role="img" aria-label="Close-up of a car wheel and tire" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="hero-kicker"><span className="kicker-line" /> PRECISION FORGED COMPONENTS <span className="kicker-index">01 / 04</span></div>
            <h1 id="hero-title">Forged to<br /><em>move beyond.</em></h1>
            <p>Precision-engineered wheels. Purpose-built for performance, defined by detail.</p>
            <div className="hero-actions">
              <Button href="#wheels" kind="primary" size="lg">Explore wheel programs <span aria-hidden="true">↗</span></Button>
              <a className="text-link text-link--light" href="#engineering">Discover our process <span aria-hidden="true">→</span></a>
            </div>
          </div>
          <div className="hero-caption"><span>FORM FOLLOWS FUNCTION</span><span>ENGINEERED FOR THE ROAD AHEAD</span></div>
          <div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
        </section>

        <section className="intro-section section-pad">
          <Grid fullWidth>
            <Column sm={4} md={3} lg={4}><Eyebrow>01 — OUR APPROACH</Eyebrow></Column>
            <Column sm={4} md={5} lg={8}>
              <div className="intro-copy">
                <h2>Engineering is not a feature.<br /><span>It is the starting point.</span></h2>
                <p>We bring design intent and manufacturing discipline together to create forged wheel solutions for automotive brands, distributors and performance specialists.</p>
                <a className="text-link" href="#factory">Inside the factory <span aria-hidden="true">→</span></a>
              </div>
            </Column>
          </Grid>
          <div className="intro-rule"><span>DESIGN</span><span>ENGINEERING</span><span>MANUFACTURING</span><span>QUALITY</span></div>
        </section>

        <section className="wheels-section section-pad" id="wheels">
          <Grid fullWidth><Column sm={4} md={8} lg={12}>
            <div className="section-heading">
              <div><Eyebrow>02 — WHEEL PROGRAMS</Eyebrow><h2>Built around<br /><em>your ambition.</em></h2></div>
              <p>From a clean monoblock profile to a configurable multi-piece assembly, explore the construction platforms behind a distinctive wheel.</p>
            </div>
          </Column></Grid>
          <div className="product-grid">
            {platforms.map((item) => (
              <a className="product-card" href="#contact" key={item.number}>
                <div className="product-image"><img src={item.image} alt="" loading="lazy" /><span className="product-number">{item.number}</span><span className="product-arrow" aria-hidden="true">↗</span></div>
                <div className="product-meta"><div><h3>{item.name}</h3><p>{item.detail}</p></div><span className="product-index">WHEEL PLATFORM</span></div>
              </a>
            ))}
          </div>
        </section>

        <section className="engineering-section" id="engineering">
          <div className="engineering-image"><img src={media.factory} alt="Automated industrial manufacturing equipment" loading="lazy" /></div>
          <div className="engineering-copy">
            <Eyebrow>03 — ENGINEERING & PROCESS</Eyebrow>
            <h2>Precision in<br /><em>every pass.</em></h2>
            <p className="engineering-lead">A considered process turns a design into a component ready for the demands of the road.</p>
            <div className="process-list">
              {process.map(([number, title, detail]) => <div className="process-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{detail}</p></div><span className="process-plus">+</span></div>)}
            </div>
            <a className="text-link text-link--light" href="#factory">Explore manufacturing <span aria-hidden="true">→</span></a>
          </div>
        </section>

        <section className="custom-section section-pad" id="custom">
          <Grid fullWidth>
            <Column sm={4} md={4} lg={5}>
              <Eyebrow>04 — MADE TO SPECIFICATION</Eyebrow>
              <h2>Your fitment.<br /><em>Your signature.</em></h2>
              <p className="custom-lead">A wheel is only right when every dimension, interface and finish works as one. Build your brief around the vehicle and the vision.</p>
              <Button href="#contact" kind="primary" size="lg">Discuss a custom program <span aria-hidden="true">↗</span></Button>
            </Column>
            <Column sm={4} md={4} lg={{ span: 6, offset: 1 }}>
              <div className="spec-panel">
                <div className="spec-panel-head"><span>CONFIGURATION MATRIX</span><span>SPEC / 04</span></div>
                {specifications.map(([title, detail], index) => <div className="spec-row" key={title}><span className="spec-number">0{index + 1}</span><div><h3>{title}</h3><p>{detail}</p></div><span className="spec-cross">+</span></div>)}
                <div className="spec-footnote">Final specifications are confirmed against vehicle, application and engineering requirements.</div>
              </div>
            </Column>
          </Grid>
        </section>

        <section className="fitment-section">
          <div className="fitment-image"><img src={media.car} alt="Performance vehicle in an automotive setting" loading="lazy" /></div>
          <div className="fitment-content">
            <Eyebrow>05 — VEHICLE APPLICATION</Eyebrow>
            <h2>Designed for<br /><em>the right fit.</em></h2>
            <p>Start with the vehicle. Define the application. Bring the right wheel specification into focus.</p>
            <a className="text-link text-link--light" href="#contact">Find your fitment <span aria-hidden="true">→</span></a>
          </div>
          <div className="fitment-label">APPLICATION FIRST / FITMENT ALWAYS</div>
        </section>

        <section className="quality-section section-pad">
          <Grid fullWidth>
            <Column sm={4} md={8} lg={5}><Eyebrow>06 — QUALITY & CONTROL</Eyebrow><h2>Details are<br /><em>never incidental.</em></h2></Column>
            <Column sm={4} md={8} lg={{ span: 6, offset: 1 }}>
              <p className="quality-lead">Quality is built into the process—not added at the end. Each stage should have a clear specification, a defined checkpoint and a traceable result.</p>
              <div className="quality-points"><span>Dimensional verification</span><span>Surface & finish review</span><span>Process control</span><span>Final inspection</span></div>
            </Column>
          </Grid>
          <div className="quality-image"><img src={media.industrial} alt="Industrial production equipment and metal components" loading="lazy" /><div className="quality-image-note">CONTROL THE PROCESS.<br />RESPECT THE DETAIL.</div></div>
        </section>

        <section className="factory-section" id="factory">
          <div className="factory-copy">
            <Eyebrow>07 — THE FACTORY</Eyebrow>
            <h2>Capability you<br /><em>can build on.</em></h2>
            <p>Explore the people, equipment and production discipline behind every wheel program. A manufacturing partnership begins with a clear conversation about requirements.</p>
            <a className="text-link" href="#contact">Talk to our team <span aria-hidden="true">→</span></a>
          </div>
          <div className="factory-photo"><img src={media.factory} alt="Industrial manufacturing automation and equipment" loading="lazy" /><span>MANUFACTURING / PROCESS / CONTROL</span></div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-topline"><Eyebrow>08 — START A CONVERSATION</Eyebrow><span>GLOBAL PARTNERSHIPS / OEM / ODM</span></div>
          <div className="contact-main"><h2>Let's build<br /><em>what's next.</em></h2><div><p>Tell us about your vehicle application, product concept or manufacturing requirements.</p><Button href="mailto:info@example.com" kind="primary" size="lg">Start an inquiry <span aria-hidden="true">↗</span></Button><small>Replace this placeholder email with your official sales contact.</small></div></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="wordmark" href="#top"><span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span><span className="wordmark-type">FORGED<span>WHEELWORKS</span></span></a>
        <span className="footer-note">PRECISION FORGED COMPONENTS</span>
        <span className="footer-copy">© {new Date().getFullYear()} FORGED WHEELWORKS. CONCEPT SITE.</span>
        <a href="#top" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}
