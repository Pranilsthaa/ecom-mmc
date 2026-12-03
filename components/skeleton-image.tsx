"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

export default function SkeletonImage({ src, alt, onLoad, onError, ...props }: ImageProps) {
  const [result, setResult] = useState<{ src: ImageProps["src"]; state: "loaded" | "error" }>();
  const state = result?.src === src ? result.state : "loading";

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      data-image-state={state}
      onLoad={(event) => {
        setResult({ src, state: "loaded" });
        onLoad?.(event);
      }}
      onError={(event) => {
        setResult({ src, state: "error" });
        onError?.(event);
      }}
    />
  );
}
