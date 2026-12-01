"use client";

import { useLanguage } from "@/components/i18n/use-language";
import { useEffect, useRef } from "react";

export default function ResinProcessVideo() {
  const { t } = useLanguage();
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let inView = false;

    function syncPlayback() {
      if (!video) return;

      if (inView && !document.hidden) {
        // If the browser blocks autoplay, leave the still image in place.
        void video.play().catch(() => {});
      } else {
        video.pause();
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.35;
      syncPlayback();
    }, { threshold: 0.35 });

    observer.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <video
      ref={videoRef}
      aria-label={t.howItWorks.videoAriaLabel}
      aria-describedby="resin-process-description"
      loop
      muted
      playsInline
      preload="none"
      poster="/media/resin-process.webp"
      width={960}
      height={720}
    >
      <source src="/media/resin-process.mp4" type="video/mp4" />
    </video>
  );
}
