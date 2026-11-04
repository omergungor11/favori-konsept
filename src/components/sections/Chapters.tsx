type PortraitPhotoProps = {
  portrait: string;
  landscape: string;
  alt: string;
};

function PortraitPhoto({ portrait, landscape, alt }: PortraitPhotoProps) {
  return (
    <picture className="portrait-photo">
      <source
        media="(max-width: 1024px) and (orientation: portrait)"
        width={941}
        height={1672}
        srcSet={`/assets/portrait-v1/${portrait}-720.webp 720w, /assets/portrait-v1/${portrait}-941.webp 941w`}
        sizes="max(100vw, 56.3vh)"
      />
      <img width={1456} height={816} src={`/assets/${landscape}.webp`} alt={alt} loading="lazy" />
    </picture>
  );
}

function JewelPhoto({ piece, name, alt }: { piece: string; name: string; alt: string }) {
  return (
    <figure className="jewel-photo" aria-label={`${name} campaign photograph`}>
      <PortraitPhoto portrait={piece} landscape={`collection-v2/${piece}`} alt={alt} />
      <figcaption>
        <span className="eyebrow eyebrow--gold">The finished piece</span>
        <h3>{name}</h3>
        <p>Gold · Rubies · Diamonds</p>
      </figcaption>
    </figure>
  );
}

export function JewelleryChapters() {
  return (
    <>
      <section className="macro" id="macro">
        <p className="eyebrow eyebrow--gold">III · The Ring, Macro</p>
        <h2 className="macro__line">A stripe, held in gold.</h2>
        <ul className="macro__specs">
          <li><span>Metal</span><span>Champagne gold</span></li>
          <li><span>Stripes</span><span>Ruby-set ribbons</span></li>
          <li><span>Light</span><span>Diamond borders</span></li>
          <li><span>Profile</span><span>Openwork curves</span></li>
        </ul>
      </section>

      <section className="photo-takeover" id="ring-photograph" aria-label="Stripe photograph">
        <JewelPhoto piece="stripe-1" name="Stripe" alt="Round gold ring with ruby and diamond ribbons" />
      </section>

      <div id="jewelry-journey" className="jewelry-journey">
        <section className="jewel-chapter jewel-chapter--cuff" id="cuff" aria-labelledby="cuff-title">
          <div className="jewel-chapter__stage">
            <img width={1456} height={816} className="jewel-chapter__fallback" src="/assets/collection-v2/prowl.webp" alt="Bracelet in gold with ruby and diamond accents" loading="lazy" />
            <p className="jewel-chapter__index eyebrow">IV · Bracelet</p>
            <div className="jewel-chapter__copy">
              <p className="eyebrow eyebrow--gold">The Prowl</p>
              <h2 id="cuff-title">Power,<br />unbroken.</h2>
              <p className="jewel-chapter__description">
                The stripe becomes a rhythm. Gold circles the wrist; rubies carry the last colour of dusk.
                Diamond edges catch the light with every movement.
              </p>
              <a className="jewel-chapter__link" href="#shop" data-hover="">Explore the collection <span aria-hidden="true">↗</span></a>
            </div>
            <p className="jewel-chapter__detail">Gold · Rubies · Diamonds</p>
            <div className="jewel-chapter__progress" aria-hidden="true"><span /></div>
            <JewelPhoto piece="prowl" name="The Prowl" alt="Sculptural gold bangle with ruby stripes and diamond edges" />
          </div>
        </section>
      </div>

      <section className="variants" id="variants">
        <div className="variants__stage">
          <p className="eyebrow eyebrow--gold">V · Variants</p>
          <h2 className="section-title">From Gold to Enamel</h2>
          <p className="variants__note">One silhouette, three expressions. The warmth of gold, the depth of enamel, the brilliance of pavé.</p>
          <div className="variants__switch" id="variants-switch" role="group" aria-label="Tiger finish">
            <button className="variants__btn is-active" data-variant="gold" data-hover="">Polished Gold</button>
            <button className="variants__btn" data-variant="enamel" data-hover="">Burgundy Enamel</button>
            <button className="variants__btn" data-variant="pave" data-hover="">Full Pavé</button>
          </div>
        </div>
      </section>
    </>
  );
}

export function EditorialChapters() {
  return (
    <>
      <section className="lookbook" id="lookbook">
        <div className="lookbook__pin" id="lookbook-pin">
          <div className="lookbook__slides" id="lookbook-slides">
            <figure className="lookbook__slide is-active">
              <PortraitPhoto portrait="hunt" landscape="tigris-hunt-editorial" alt="The Hunt · gold and ruby jewelry worn against burgundy silk" />
            </figure>
          </div>
          <header className="lookbook__head">
            <p className="eyebrow eyebrow--gold">VI · Editorial</p>
            <h2 className="section-title">The Hunt</h2>
            <p className="lookbook__count" id="lookbook-count">I / I</p>
            <button className="lookbook__film" id="watch-film" type="button" aria-haspopup="dialog" aria-controls="editorial-film" data-sound-handled="">
              <span aria-hidden="true">▶</span> Watch the film <span className="lookbook__duration">30 seconds</span>
            </button>
          </header>
        </div>
      </section>

      <section className="heritage" id="heritage">
        <h2 className="heritage__word">
          BORN<span className="heritage__image" id="heritage-image"><PortraitPhoto portrait="atelier" landscape="tigris-atelier-hands" alt="The goldsmith's bench" /></span>DARK
        </h2>
        <p className="heritage__story">
          In the imagined world of TIGRIS, a goldsmith returns to the river after dark.
          The tiger has vanished. Its reflection remains in memory: a curve, a flash of red, a broken line of light.
          Gold holds the curve. Ruby gives it depth. Diamond carries the light.
          Six pieces grow from that one encounter—each with an instinct of its own.
        </p>
        <div className="heritage__full" id="heritage-full" aria-hidden="true">
          <PortraitPhoto portrait="atelier" landscape="tigris-atelier-hands" alt="" />
        </div>
      </section>
    </>
  );
}
