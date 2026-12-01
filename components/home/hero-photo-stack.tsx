"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { motion, type Transition } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const photos = [
  {
    src: "/images/f1.webp",
    alt: "Family photo displayed in a scalloped resin frame beside purple flowers",
    caption: "Family photo frame",
  },
  {
    src: "/images/f5.jpg",
    alt: "Family photo displayed in a scalloped resin frame beside purple flowers",
    caption: "Family photo frame",
  },
  {
    src: "/images/f4.webp",
    alt: "Round resin keepsakes with red, white, and purple preserved flowers",
    caption: "Pressed flower keepsakes",
  },
  {
    src: "/images/f6.jpg",
    alt: "A pink flower preserved in a clear resin sphere",
    caption: "A bloom in resin",
  },
];

const photoLayers = [
  { x: "-2%", y: "1%", rotate: -4, scale: 1, opacity: 1 },
  { x: "10%", y: "2%", rotate: 11, scale: 0.94, opacity: 0.93 },
  { x: "4%", y: "-6%", rotate: 3, scale: 0.9, opacity: 0.84 },
];

// Extra photos stay behind the three visible prints until their turn.
const hiddenPhotoLayer = { ...photoLayers[2], opacity: 0 };

const photoTransition: Transition = {
  duration: 0.8,
  ease: [0.34, 0, 0.24, 1],
};

const tuckTransition: Transition = {
  ...photoTransition,
  x: { ...photoTransition, times: [0, 0.38, 0.52, 1] },
  opacity: { duration: 0.8, times: [0, 0.33, 0.65, 1], ease: "linear" },
};

type Slide = { index: number; outgoing: number | null; direction: number };

function turnPhoto({ index }: Slide, direction: number): Slide {
  return {
    index: (index + direction + photos.length) % photos.length,
    outgoing: index,
    direction,
  };
}

const PHOTO_INTERVAL = 2800;
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const preference = window.matchMedia(REDUCED_MOTION_QUERY);
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

function prefersReducedMotion() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerSnapshot() {
  return true;
}

export default function HeroPhotoStack() {
  const [{ index: active, outgoing, direction }, setSlide] = useState<Slide>({
    index: 0,
    outgoing: null,
    direction: 1,
  });
  const [playbackOverride, setPlaybackOverride] = useState<boolean | null>(
    null,
  );
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    prefersReducedMotion,
    getServerSnapshot,
  );
  const rotationEnabled = playbackOverride ?? !reducedMotion;
  const stackRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stack = stackRef.current;
    if (!stack || !rotationEnabled) return;

    let visible = false;
    let timer: number | undefined;

    function syncTimer() {
      window.clearInterval(timer);
      if (visible && !document.hidden) {
        timer = window.setInterval(() => {
          setSlide((slide) => turnPhoto(slide, 1));
        }, PHOTO_INTERVAL);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncTimer();
    });
    observer.observe(stack);
    document.addEventListener("visibilitychange", syncTimer);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncTimer);
    };
  }, [rotationEnabled]);

  function step(direction: number) {
    setPlaybackOverride(false);
    setSlide((slide) => turnPhoto(slide, direction));
  }

  return (
    <figure
      ref={stackRef}
      className="shop-hero-stack"
      aria-label="Featured keepsakes"
    >
      <div className="shop-stack-photos">
        {photos.map((photo, index) => {
          const layer = (index - active + photos.length) % photos.length;
          const target = photoLayers[layer] ?? hiddenPhotoLayer;
          const isOutgoing = index === outgoing && !reducedMotion;
          const exitX = direction > 0 ? "-48%" : "48%";
          return (
            <motion.div
              key={photo.src}
              initial={false}
              animate={
                isOutgoing
                  ? {
                      ...target,
                      x: [null, exitX, exitX, target.x],
                      opacity: [null, 0, 0, target.opacity],
                    }
                  : target
              }
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : isOutgoing
                    ? tuckTransition
                    : photoTransition
              }
              className="shop-stack-print"
              data-layer={layer}
              aria-hidden={layer !== 0}
            >
              <div className="shop-stack-image">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload={index === 0}
                  sizes="(min-width: 1280px) 540px, (min-width: 768px) 45vw, 88vw"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
      <figcaption className="shop-stack-caption">
        <span aria-live={rotationEnabled ? "off" : "polite"}>
          {photos[active].caption}
        </span>
        <span className="shop-stack-controls">
          <button
            type="button"
            aria-label="Previous photo"
            onFocus={() => setPlaybackOverride(false)}
            onClick={() => step(-1)}
          >
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="shop-stack-play"
            aria-label={rotationEnabled ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaybackOverride(!rotationEnabled)}
          >
            {rotationEnabled ? (
              <Pause size={15} aria-hidden="true" />
            ) : (
              <Play size={15} aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onFocus={() => setPlaybackOverride(false)}
            onClick={() => step(1)}
          >
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </span>
      </figcaption>
    </figure>
  );
}
