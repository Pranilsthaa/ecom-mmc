"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const features = [
  { title: "Photos with a story", description: "Try a trip snapshot, a handwritten note, or an everyday favorite." },
  { title: "Flowers from the day", description: "Start with a bouquet, a single stem, or a few petals." },
  { title: "A gift with a reason", description: "Choose a shape and finish for the place it’ll be displayed." },
];

const COUNT = features.length;
const SWIPE_CAROUSEL_QUERY = "(max-width: 767px), (pointer: coarse)";

function subscribeToSwipeCarousel(listener: () => void) {
  const media = window.matchMedia(SWIPE_CAROUSEL_QUERY);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function prefersSwipeCarousel() {
  return window.matchMedia(SWIPE_CAROUSEL_QUERY).matches;
}

const SLIDES_SEEN_KEY = "memoryframe:feature-slides-seen";
let slidesSeenInMemory = false;
const slideSessionListeners = new Set<() => void>();

function subscribeToSlideSession(listener: () => void) {
  slideSessionListeners.add(listener);
  return () => { slideSessionListeners.delete(listener); };
}

function hasSeenSlides() {
  try {
    return slidesSeenInMemory || sessionStorage.getItem(SLIDES_SEEN_KEY) === "true";
  } catch {
    return slidesSeenInMemory;
  }
}

function markSlidesSeen() {
  slidesSeenInMemory = true;
  try {
    sessionStorage.setItem(SLIDES_SEEN_KEY, "true");
  } catch {
    // The animation still stays completed during client-side navigation.
  }
  slideSessionListeners.forEach((listener) => listener());
}

function getServerSnapshot() {
  return false;
}
/** Card width; the track's side padding is derived from it so the first and last cards can sit dead-center. */
const CARD_WIDTH = "min(79vw, 460px)";
const SIDE_PADDING = `calc(50% - ${CARD_WIDTH} / 2)`;

function subscribeToReducedMotion(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function Features() {
  const reducedMotion = useSyncExternalStore(subscribeToReducedMotion, prefersReducedMotion, getServerSnapshot);
  const slidesSeen = useSyncExternalStore(
    subscribeToSlideSession,
    hasSeenSlides,
    getServerSnapshot,
  );
  const swipeCarousel = useSyncExternalStore(
    subscribeToSwipeCarousel,
    prefersSwipeCarousel,
    getServerSnapshot,
  );
  const scrollDriven = !reducedMotion && !slidesSeen && !swipeCarousel;
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // 0 → 1 while the stage is pinned.
  const { scrollY, scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });
  const progress = useSpring(0, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.0005,
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (scrollDriven) progress.set(value);
  });

  // How far the track has to travel so the last card ends up centered.
  const distance = useMotionValue(0);
  const x = useTransform(() => -progress.get() * distance.get());

  useEffect(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const measure = () =>
      distance.set(Math.max(0, track.offsetWidth - viewport.clientWidth));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [distance, reducedMotion]);

  useMotionValueEvent(scrollY, "change", () => {
    const stage = stageRef.current;
    if (!scrollDriven || !stage || slidesSeenInMemory) return;

    // Complete the pass once the last slide has cleared the pinned position.
    // The section sits near the footer, so it may never leave the viewport entirely.
    if (stage.getBoundingClientRect().bottom <= window.innerHeight * 0.7) {
      progress.jump(1);
      markSlidesSeen();
    }
  });

  useMotionValueEvent(progress, "change", (v) => {
    const next = Math.min(COUNT - 1, Math.max(0, Math.round(v * (COUNT - 1))));
    setActive((prev) => (prev === next ? prev : next));
  });

  const goToCard = (index: number) => {
    const targetProgress = index / (COUNT - 1);
    if (!scrollDriven) {
      progress.set(targetProgress);
      return;
    }

    const stage = stageRef.current;
    if (!stage) return;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const pinnedLength = stage.offsetHeight - (viewportRef.current?.offsetHeight ?? window.innerHeight);
    window.scrollTo({
      top: stageTop + targetProgress * pinnedLength,
      behavior: "smooth",
    });
  };

  return (
    <section id="features" className="shop-ideas">
      <div className="shop-wrap shop-section-head">
        <h2>It starts with something yours.</h2>
      </div>

      <div ref={stageRef} style={scrollDriven ? { height: `${COUNT * 55}svh` } : undefined}>
        {reducedMotion ? (
          <ul className="shop-ideas-static shop-wrap">
            {features.map((feature) => (
              <li key={feature.title} className="shop-idea">
                <h3>{feature.title}</h3><p>{feature.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <motion.div
            ref={viewportRef}
            className={scrollDriven ? "shop-slide-window shop-slide-pinned" : "shop-slide-window"}
            style={swipeCarousel ? { touchAction: "pan-y pinch-zoom" } : undefined}
            onPanEnd={swipeCarousel ? (event, { offset }) => {
              if (event.type !== "pointerup" || Math.abs(offset.x) < 40 || Math.abs(offset.x) <= Math.abs(offset.y)) return;
              goToCard(Math.min(COUNT - 1, Math.max(0, active + (offset.x < 0 ? 1 : -1))));
            } : undefined}
          >
            <motion.ul ref={trackRef} className="shop-slide-track" style={{ x, paddingInline: SIDE_PADDING }}>
              {features.map((feature, index) => (
                <li key={feature.title} className="shop-idea" style={{ width: CARD_WIDTH }} data-current={active === index}>
                  <h3>{feature.title}</h3><p>{feature.description}</p>
                </li>
              ))}
            </motion.ul>
            <div className="shop-slide-dots" role="group" aria-label="Keepsake ideas">
              {features.map(({ title }, index) => (
                <button key={title} type="button" onClick={() => goToCard(index)}
                  aria-label={title} aria-current={active === index ? "true" : undefined}>
                  <span aria-hidden="true" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>
      <noscript><style>{".shop-ideas [style*='height:']{height:auto!important}.shop-slide-window{position:static;min-height:0}.shop-slide-track{max-width:100%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}.shop-slide-track > li{scroll-snap-align:center}.shop-slide-dots{display:none!important}"}</style></noscript>
    </section>
  );
}
