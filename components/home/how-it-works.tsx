"use client";

import { useLanguage } from "@/components/i18n/use-language";
import ResinProcessVideo from "./resin-process-video";

export default function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how-it-works" className="shop-process" aria-labelledby="process-title">
      <div className="shop-wrap shop-process-inner">
        <h2 id="process-title">{t.howItWorks.heading}</h2>
        <div className="shop-process-content">
          <figure className="shop-process-film">
            <ResinProcessVideo />
            <figcaption id="resin-process-description">
              {t.howItWorks.videoDescription}
            </figcaption>
          </figure>
          <ol aria-label={t.howItWorks.stepsAriaLabel}>
            {t.howItWorks.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
