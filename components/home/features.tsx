"use client";

import { useLanguage } from "@/components/i18n/use-language";
import SkeletonImage from "@/components/skeleton-image";
import Link from "next/link";

export default function Features() {
  const { t } = useLanguage();

  return (
    <section id="features" className="shop-wrap shop-ideas" aria-labelledby="ideas-heading">
      <div className="shop-ideas-head">
        <h2 id="ideas-heading">{t.features.heading}</h2>
      </div>

      <ul className="shop-ideas-grid">
        {t.features.ideas.map((idea) => (
          <li key={idea.href} className="shop-idea">
            <div className="shop-idea-media">
              <SkeletonImage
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
