"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const photos = [
  {
    src: "/images/f5.jpg",
    alt: "Family photo displayed in a scalloped resin frame beside purple flowers",
    caption: "Family photo frame",
  },
  {
    src: "/images/f4.jpg",
    alt: "Round resin keepsakes with red, white, and purple preserved flowers",
    caption: "Pressed flower keepsakes",
  },
  {
    src: "/images/f6.jpg",
    alt: "A pink flower preserved in a clear resin sphere",
    caption: "A bloom in resin",
  },
];

const PHOTO_INTERVAL = 5200;

export default function HeroPhotoStack() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pausedForInteraction, setPausedForInteraction] = useState(false);
  const [hovered, setHovered] = useState(false);
  const stackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !playing || hovered || pausedForInteraction) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let timer: number | undefined;

    function syncTimer() {
      window.clearInterval(timer);
      if (visible && !document.hidden && !reducedMotion.matches) {
        timer = window.setInterval(() => {
          setActive((previous) => (previous + 1) % photos.length);
        }, PHOTO_INTERVAL);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncTimer();
    }, { threshold: 0.35 });
    observer.observe(stack);
    reducedMotion.addEventListener("change", syncTimer);
    document.addEventListener("visibilitychange", syncTimer);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      reducedMotion.removeEventListener("change", syncTimer);
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [hovered, pausedForInteraction, playing]);

  function step(direction: number) {
    setPausedForInteraction(true);
    setActive((previous) => (previous + direction + photos.length) % photos.length);
  }

  const rotationEnabled = playing && !pausedForInteraction;

  return (
    <figure
      ref={stackRef}
      className="shop-hero-stack"
      aria-label="Featured keepsakes"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="shop-stack-photos">
        {photos.map((photo, index) => {
          const layer = (index - active + photos.length) % photos.length;
          return (
            <div key={photo.src} className="shop-stack-print" data-layer={layer} aria-hidden={layer !== 0}>
              <div className="shop-stack-image">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload={index === 0}
                  loading={index === 0 ? undefined : "lazy"}
                  sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, 88vw"
                />
              </div>
            </div>
          );
        })}
      </div>
      <figcaption className="shop-stack-caption">
        <span aria-live={rotationEnabled ? "off" : "polite"}>{photos[active].caption}</span>
        <span className="shop-stack-controls">
          <button type="button" aria-label="Previous photo" onFocus={() => setPausedForInteraction(true)} onClick={() => step(-1)}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="shop-stack-play"
            aria-label={rotationEnabled ? "Pause slideshow" : "Play slideshow"}
            onClick={() => {
              setPlaying(!rotationEnabled);
              setPausedForInteraction(false);
            }}
          >
            {rotationEnabled ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
          </button>
          <button type="button" aria-label="Next photo" onFocus={() => setPausedForInteraction(true)} onClick={() => step(1)}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
