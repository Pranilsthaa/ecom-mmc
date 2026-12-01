import Image from "next/image";
import Link from "next/link";

const details = [
  {
    src: "/images/f6.jpg",
    alt: "Pink flower petals set in a clear resin sphere",
    title: "A bloom you can hold",
  },
  {
    src: "/images/f2.webp",
    alt: "Small keepsake with purple flowers beside a thank-you tag",
    title: "A little thank-you",
  },
  {
    src: "/images/f3.webp",
    alt: "Round resin piece with blue waves, white foam, and a shell-lined shore",
    title: "A little piece of the coast",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="shop-wrap shop-section">
      <div className="shop-section-head">
        <h2>Find your keepsake</h2>
        <p>Explore examples, then choose what you’d like to make.</p>
      </div>

      <div className="shop-collection">
        <figure className="shop-product">
          <div className="shop-product-image">
            <Image
              src="/images/f4.webp"
              alt="Round keepsakes with red, white, and purple flowers preserved in resin"
              fill
              sizes="(min-width: 1280px) 720px, (min-width: 768px) 56vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>Preserved flowers</span>
            <Link className="shop-text-link" href="/order?type=flowers">
              Choose a flower keepsake
            </Link>
          </figcaption>
        </figure>
        <figure className="shop-product shop-product-small">
          <div className="shop-product-image">
            <Image
              src="/images/f5.jpg"
              alt="Scalloped family photo frame with decorative flowers and a gold stand"
              fill
              sizes="(min-width: 1280px) 460px, (min-width: 768px) 38vw, 94vw"
            />
          </div>
          <figcaption className="shop-product-caption">
            <span>Photo frames</span>
            <Link className="shop-text-link" href="/order?type=frame">
              Choose a photo frame
            </Link>
          </figcaption>
        </figure>
      </div>

      <div className="shop-photo-strip">
        {details.map((piece) => (
          <figure key={piece.src}>
            <div className="shop-detail-image">
              <Image
                src={piece.src}
                alt={piece.alt}
                fill
                sizes="(min-width: 1280px) 390px, (min-width: 640px) 31vw, 94vw"
              />
            </div>
            <figcaption>{piece.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
