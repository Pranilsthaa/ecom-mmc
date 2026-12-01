import Image from "next/image";
import Link from "next/link";

const ideas = [
  {
    title: "A family photo they’ll keep",
    description: "Turn a favorite family photo into something they can display.",
    image: "/images/f5.jpg",
    alt: "Scalloped white resin photo frame on a gold stand displaying a smiling family group photo, edged with dried flowers and dark crystals",
    objectPosition: "center 62%",
    linkLabel: "Frame a photo",
    href: "/order?type=frame",
  },
  {
    title: "Flowers from your wedding day",
    description: "Keep a few blooms from the bouquet you carried.",
    image: "/images/f4.webp",
    alt: "Three round resin keepsakes preserving deep red, cream, and magenta wedding flowers with couples’ names and dates",
    objectPosition: "center 52%",
    linkLabel: "Preserve flowers",
    href: "/order?type=flowers",
  },
  {
    title: "A gift for someone who was there",
    description: "Start with a shared photo or petals from a day you both remember.",
    image: "/images/f6.jpg",
    alt: "Clear resin sphere held between fingertips with a pink and white bloom suspended inside",
    objectPosition: "center 46%",
    linkLabel: "Explore keepsake options",
    href: "/order",
  },
] as const;

export default function Features() {
  return (
    <section id="features" className="shop-wrap shop-ideas" aria-labelledby="ideas-heading">
      <div className="shop-ideas-head">
        <h2 id="ideas-heading">What would you like to keep?</h2>
      </div>

      <ul className="shop-ideas-grid">
        {ideas.map((idea) => (
          <li key={idea.title} className="shop-idea">
            <div className="shop-idea-media">
              <Image
                src={idea.image}
                alt={idea.alt}
                fill
                sizes="(min-width: 1280px) 380px, (min-width: 768px) 30vw, 92vw"
                style={{ objectPosition: idea.objectPosition }}
              />
            </div>
            <div className="shop-idea-body">
              <h3>{idea.title}</h3>
              <p>{idea.description}</p>
              <div className="shop-idea-action">
                <Link href={idea.href} className="shop-button">
                  {idea.linkLabel}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
