"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from "react";
import type { ViewerLabels } from "./keepsake-viewer";

const KeepsakeViewer = dynamic(() => import("./keepsake-viewer"), { ssr: false });

class ViewerBoundary extends Component<
  { children: ReactNode; onUnavailable: () => void },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onUnavailable();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function KeepsakePreview({ alt, labels }: { alt: string; labels: ViewerLabels }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"poster" | "loading" | "ready" | "unavailable">("poster");
  const onReady = useCallback(() => setStatus("ready"), []);
  const onUnavailable = useCallback(() => setStatus("unavailable"), []);

  useEffect(() => {
    const preview = previewRef.current;
    if (!preview) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setStatus("loading");
    }, { rootMargin: "180px" });

    observer.observe(preview);
    return () => observer.disconnect();
  }, []);

  const ready = status === "ready";

  return (
    <div ref={previewRef} className="shop-product-image shop-keepsake-preview">
      <Image
        src="/images/keepsake-preview.webp"
        alt={alt}
        fill
        sizes="(min-width: 1280px) 460px, (min-width: 768px) 38vw, 94vw"
        hidden={ready}
      />
      {status === "loading" || ready ? (
        <ViewerBoundary onUnavailable={onUnavailable}>
          <KeepsakeViewer
            label={`${labels.label}. ${alt}`}
            labels={labels}
            ready={ready}
            onReady={onReady}
            onUnavailable={onUnavailable}
          />
        </ViewerBoundary>
      ) : null}
    </div>
  );
}
