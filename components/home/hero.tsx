import HeroPhotoStack from "./hero-photo-stack";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="shop-wrap shop-hero">
      <div className="shop-hero-copy">
        <h1>Keep the <span>good things.</span></h1>
        <p>Turn your favorite photos and flowers into keepsakes you can hold.</p>
        <div className="shop-actions">
          <Link href="/order" className="shop-button">Start a keepsake</Link>
          <a href="#gallery" className="shop-text-link">See the pieces</a>
        </div>
      </div>

      <HeroPhotoStack />
    </section>
  );
}
