import { EditorialChapters, JewelleryChapters } from "./Chapters";
import { Shop, Stripes } from "./Collection";
import { ExperienceDialogs } from "../ExperienceDialogs";

function Navigation() {
  return (
    <header className="nav">
      <a className="nav__wordmark" href="#hero" data-hover="">ORSA</a>
      <nav className="nav__links" aria-label="Main navigation">
        <a href="#stripes" data-hover="">Collection</a>
        <a href="#heritage" data-hover="">Heritage</a>
        <a href="#shop" data-hover="">Acquire</a>
      </nav>
    </header>
  );
}

function Introduction() {
  return (
    <>
      <section className="hero" id="hero">
        <div className="hero__fallback" aria-hidden="true">
          <img width={1280} height={720} src="/assets/tiger-side.webp" alt="" loading="lazy" />
        </div>
        <div className="hero__copy" id="hero-copy">
          <p className="eyebrow">Haute Joaillerie</p>
          <h1 className="hero__title">ORSA</h1>
          <p className="hero__sub">Instinct, in its rarest form.</p>
        </div>
        <p className="hero__hint" id="hero-hint">Scroll to discover</p>
        <div className="hero__ring-caption" id="ring-caption">
          <p className="eyebrow eyebrow--gold">I · The Ring</p>
          <p className="hero__ring-line">A stripe, remembered in gold.</p>
        </div>
      </section>
      <section className="manifesto" id="manifesto">
        <p className="manifesto__text" id="manifesto-text">
          Our story begins at dusk. A tiger crosses the river; its stripes break into <em>light</em>.
          {" "}ORSA imagines that fleeting reflection held in gold,
          {" "}deepened by <em>ruby</em>, and edged with diamond.
        </p>
      </section>
    </>
  );
}

function Closing() {
  return (
    <section className="closing-tiger" id="closing-tiger" aria-label="The tiger’s gaze">
      <div className="closing-tiger__stage">
        <img width={1024} height={1024} className="closing-tiger__fallback" src="/assets/tiger-head.webp" alt="A close-up of the tiger’s eyes looking directly ahead" loading="lazy" />
        <p className="eyebrow">The tiger leaves. The instinct stays.</p>
        <footer className="footer" id="footer">
          <h2 className="footer__word" id="footer-word">ORSA</h2>
          <div className="footer__meta">
            <div className="footer__maison">
              <p>Maison Orsa · Haute Joaillerie</p>
              <button className="footer__appointment" data-appointment="">Arrange a private viewing</button>
            </div>
            <div className="footer__studio">
              <p className="footer__credit">A fictional concept study by <a href="https://www.pitonstudios.com/en" target="_blank" rel="noopener">Piton</a>. No data is collected.</p>
            </div>
            <div className="footer__utility">
              <p>© 2026 Maison Orsa</p>
              <button id="install-app" className="install-button" type="button">Install ORSA</button>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

export function ExperienceSections() {
  return (
    <>
      <Navigation />
      <main id="smooth-content">
        <Introduction />
        <Stripes />
        <JewelleryChapters />
        <EditorialChapters />
        <Shop />
        <Closing />
      </main>
      <ExperienceDialogs />
    </>
  );
}
