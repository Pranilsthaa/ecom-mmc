import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="shop-footer">
      <div className="shop-wrap shop-footer-inner">
        <div>
          <Link href="/" className="shop-wordmark">Magic Memory Crafts</Link>
          <p>Photo frames and flower keepsakes.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/#gallery">Keepsakes</Link>
          <Link href="/#how-it-works">How it works</Link>
          <a href="mailto:hello@memoryframe.com">Email Magic Memory Crafts</a>
        </nav>
      </div>
    </footer>
  );
}
