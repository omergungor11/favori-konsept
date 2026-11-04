import { pieces } from "./sections/Collection";

/** Stable DOM targets shared with the cinematic interaction engine. */
export function ExperienceDialogs() {
  return (
    <>
      <dialog className="editorial-film" id="editorial-film" aria-labelledby="editorial-film-title" aria-describedby="editorial-film-description" data-lenis-prevent="" data-sound-handled="">
        <div className="editorial-film__bar">
          <h2 id="editorial-film-title" tabIndex={-1} autoFocus>The Hunt <span>· A TIGRIS film</span></h2>
          <button id="close-film" type="button" aria-label="Close film">Close <span aria-hidden="true">×</span></button>
        </div>
        <p className="sr-only" id="editorial-film-description">A 30-second journey through the collection and its craftsmanship. Instrumental music; no dialogue.</p>
        <video id="editorial-video" controls playsInline preload="none" disablePictureInPicture poster="/assets/tigris-hunt-editorial.webp" aria-label="The Hunt — TIGRIS editorial film" />
        <p className="editorial-film__status" id="film-status" role="status" hidden />
        <button className="editorial-film__retry" id="retry-film" type="button" hidden>Try again</button>
      </dialog>

      <div className="product-overlay" id="product-overlay" role="dialog" aria-modal="true" aria-labelledby="product-name" aria-hidden="true" tabIndex={-1}>
        <div className="product-overlay__backdrop" id="product-backdrop" />
        <figure className="product-overlay__stage" id="product-stage">
          <img width={1456} height={816} className="product-overlay__img" id="product-img" src="/assets/collection-v2/stripe-1.webp" alt="" loading="lazy" />
        </figure>
        <div className="product-overlay__info" id="product-info" data-lenis-prevent="">
          <p className="eyebrow eyebrow--gold">Maison Tigris</p>
          <h3 className="product-overlay__name" id="product-name" />
          <p className="product-overlay__desc" id="product-desc" />
          <p className="product-overlay__price" id="product-price" />
          <dl className="product-details" id="product-details" />
          <button className="product-overlay__cta" id="product-appointment" data-appointment="" data-hover="">Arrange a private viewing</button>
          <button className="product-overlay__return" data-hover="">Return to collection</button>
          <p className="product-demo-note">Concept piece. Price and specifications are illustrative.</p>
        </div>
        <button className="product-overlay__close" id="product-close" data-hover="" aria-label="Close">×</button>
      </div>

      <dialog className="appointment" id="appointment-dialog" aria-labelledby="appointment-title" aria-describedby="appointment-note" tabIndex={-1} data-lenis-prevent="">
        <button className="appointment__close" type="button" data-appointment-close="" aria-label="Close appointment">×</button>
        <p className="eyebrow eyebrow--gold">A closer look</p>
        <h2 id="appointment-title">Your private viewing.</h2>
        <p id="appointment-note" className="appointment__note">Explore our appointment experience. This is a demo; your details stay on this page and no booking is sent.</p>
        <form id="appointment-form">
          <label className="appointment__wide">Piece of interest
            <select name="piece" required defaultValue="">
              <option value="">Explore the collection</option>
              {pieces.map(piece => <option key={piece.id} value={piece.id}>{piece.name}</option>)}
              <option value="collection">The full collection</option>
            </select>
          </label>
          <label>Your name<input name="name" autoComplete="name" required maxLength={80} /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" required maxLength={180} /></label>
          <label>Preferred date<input name="date" type="date" required /></label>
          <label>Preferred time
            <select name="time" required defaultValue="">
              <option value="">Select a time</option><option>Morning</option><option>Afternoon</option><option>Early evening</option>
            </select>
          </label>
          <label className="appointment__wide">Viewing preference
            <select name="format"><option>Virtual consultation</option><option>At the salon</option></select>
          </label>
          <button className="product-overlay__cta appointment__wide" type="submit">Preview my appointment</button>
        </form>
        <div id="appointment-result" className="appointment__result" hidden role="status">
          <h3 tabIndex={-1}>A moment, just for you.</h3>
          <p id="appointment-summary" />
          <p>Your demo appointment is complete. No reservation has been made and your contact details have been cleared.</p>
          <button className="product-overlay__cta" data-appointment-done="" type="button">Return to the collection</button>
        </div>
      </dialog>

      <dialog className="install-dialog" id="install-dialog" aria-labelledby="install-title">
        <form method="dialog"><button aria-label="Close installation instructions">×</button></form>
        <p className="eyebrow eyebrow--gold">Keep the collection close</p>
        <h2 id="install-title">TIGRIS, on your home screen.</h2>
        <p>On iPhone or iPad, open this page in Safari, tap Share, then Add to Home Screen.</p>
        <p>On Android or desktop, use Install app in your browser menu when available.</p>
      </dialog>
      <button id="app-update" className="app-update" hidden>Update available · reload TIGRIS</button>
    </>
  );
}
