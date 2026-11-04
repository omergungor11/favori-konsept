export function Atmosphere() {
  return (
    <>
      <div className="viewport-mask viewport-mask--top" aria-hidden="true" />
      <div className="viewport-mask viewport-mask--bottom" aria-hidden="true" />
      <a className="skip-link" href="#shop">
        Skip to the collection
      </a>
      <noscript>
        <style>{`html:not(.styles-ready) body { visibility: visible; } body > :not(noscript) { display: none !important; }`}</style>
        <p
          style={{
            padding: "20vh 2rem",
            textAlign: "center",
            fontFamily: "serif",
          }}
        >
          TIGRIS · Please enable JavaScript to enter the collection.
        </p>
      </noscript>
      <div className="preloader" id="preloader" aria-hidden="true">
        <canvas className="preloader__canvas" id="preloader-canvas" />
        <div className="preloader__flash" id="preloader-flash" />
        <div className="preloader__lid preloader__lid--top" />
        <div className="preloader__lid preloader__lid--bottom" />
        <p className="preloader__word">TIGRIS</p>
      </div>
      <div className="grain" aria-hidden="true" />
      <canvas className="webgl" id="webgl" aria-hidden="true" />
      <audio
        id="ambience"
        src="/audio/tigris-moonlit-waters-loop.mp3"
        loop
        preload="none"
      />
      <button
        className="sound-toggle"
        id="sound-toggle"
        type="button"
        aria-pressed="false"
        aria-label="Enable ambient sound"
      >
        Enable sound
      </button>
      <p
        className="experience-status sr-only"
        id="experience-status"
        role="status"
      >
        Preparing the experience…
      </p>
    </>
  );
}
