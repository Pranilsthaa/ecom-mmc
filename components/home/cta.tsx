import Link from "next/link";

export default function CTA() {
  return (
    <section className="shop-wrap shop-close">
      <div>
        <h2>What would you keep?</h2>
      </div>
      <Link href="/order" className="shop-button">Start a keepsake</Link>
    </section>
  );
}
