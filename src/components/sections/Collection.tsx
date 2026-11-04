export const pieces = [
  {
    id: "stripe-1", name: "Stripe", price: "€12,400", width: 1456, height: 816,
    description: "Sculptural gold ring, ruby ribbons, diamond borders",
    alt: "Stripe · sculptural gold band with ruby channels",
  },
  {
    id: "stripe-2", name: "Stripe II", price: "€8,900", width: 1456, height: 816,
    description: "Intertwined gold bands, rubies and diamonds",
    alt: "Stripe II · intertwined gold bands with rubies and diamonds",
  },
  {
    id: "eye", name: "The Eye", price: "€4,200", width: 1456, height: 816,
    description: "Cushion ruby studs with diamond surrounds",
    alt: "The Eye · ruby studs",
  },
  {
    id: "claw", name: "The Claw", price: "€6,700", width: 1232, height: 928,
    description: "Curved gold pendant with ruby accents and diamonds",
    alt: "The Claw · gold pendant",
  },
  {
    id: "fang", name: "The Fang", price: "€9,800", width: 1232, height: 928,
    description: "Sculptural gold drops with ruby and diamond accents",
    alt: "The Fang · diamond earrings",
  },
  {
    id: "prowl", name: "The Prowl", price: "€11,200", width: 1456, height: 816,
    description: "Sculptural gold bangle with ruby stripes and diamond borders",
    alt: "The Prowl · ruby-striped gold bangle",
  },
] as const;

function PieceImage({ piece, alt }: { piece: (typeof pieces)[number]; alt: string }) {
  return (
    <img
      src={`/assets/collection-v2/${piece.id}.webp`}
      width={piece.width}
      height={piece.height}
      alt={alt}
      loading="lazy"
    />
  );
}

export function Stripes() {
  return (
    <section className="stripes" id="stripes">
      <div className="stripes__pin" id="stripes-pin">
        <header className="stripes__head">
          <p className="eyebrow eyebrow--gold">II · The Collection</p>
          <h2 className="section-title">The Stripes</h2>
        </header>
        <div className="stripes__track" id="stripes-track">
          {pieces.map((piece) => (
            <article key={piece.id} className="piece" data-hover="">
              <div className="piece__media"><PieceImage piece={piece} alt={piece.alt} /></div>
              <h3>{piece.name}</h3>
              <p className="piece__desc">{piece.description}</p>
              <p className="piece__price">{piece.price}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Shop() {
  return (
    <section className="shop" id="shop">
      <p className="eyebrow eyebrow--gold">VII · Acquire</p>
      <h2 className="section-title" tabIndex={-1}>Find Your Signature</h2>
      <div className="shop__grid" id="shop-grid">
        {pieces.map((piece) => (
          <a
            key={piece.id}
            className="card"
            href="#macro"
            data-hover=""
            data-piece={piece.id}
            data-price={piece.price}
            data-desc={piece.description}
          >
            <div className="card__media"><PieceImage piece={piece} alt={piece.name} /></div>
            <h3>{piece.name}</h3>
            <p>{piece.price}</p>
          </a>
        ))}
      </div>
      <p className="shop__note">Six expressions of one instinct. Explore a piece, then arrange a private viewing.</p>
    </section>
  );
}
