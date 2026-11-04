import { EditorialChapters, JewelleryChapters } from "./Chapters";
import { Shop, Stripes } from "./Collection";
import { ExperienceDialogs } from "../ExperienceDialogs";

function Navigation() {
  return (
    <header className="nav">
      <a className="nav__wordmark" href="#hero" data-hover="">TIGRIS</a>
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
          <h1 className="hero__title">TIGRIS</h1>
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
          {" "}TIGRIS imagines that fleeting reflection held in gold,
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
        <section className="loro-study-strip" aria-label="About this independent study">
          <small>Designed by Loro Labs</small>
          <h2>TIGRIS: an independent study in immersive jewellery storytelling.</h2>
          <p>Scroll-led motion, cinematic film and a fictional private-viewing journey. An independent, non-commissioned Loro Labs concept, recognised as CSS Winner Site of the Day on 28 September 2026.</p>
          <p><a href="https://lorolabs.ai/book?source=tigris" target="_blank" rel="noopener noreferrer">Arrange a private consultation ↗</a></p>
        </section>
        <footer className="footer" id="footer">
          <h2 className="footer__word" id="footer-word">TIGRIS</h2>
          <div className="footer__meta">
            <div className="footer__maison">
              <p>Maison Tigris · Haute Joaillerie</p>
              <button className="footer__appointment" data-appointment="">Arrange a private viewing</button>
            </div>
            <div className="footer__studio">
              <p className="footer__credit">Designed by <a href="https://lorolabs.ai/" target="_blank" rel="noopener noreferrer">Loro Labs</a></p>
              <p className="footer__invitation">Want an experience like this? <a href="https://lorolabs.ai/book?source=tigris" target="_blank" rel="noopener noreferrer">Arrange a private consultation <span aria-hidden="true">↗</span></a></p>
            </div>
            <div className="footer__utility">
              <p>© 2026 Maison Tigris</p>
              <button id="install-app" className="install-button" type="button">Install TIGRIS</button>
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
