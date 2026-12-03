export type Placement = "hero" | "gallery";

export type SiteImage = {
  id: string;
  placement: Placement;
  src: string;
  alt_en: string;
  alt_ne: string;
  caption_en: string;
  caption_ne: string;
};

export type AdminImage = SiteImage & { cleanupPending: boolean };

export const MAX_IMAGE_BYTES = 4_000_000;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function isPlacement(value: unknown): value is Placement {
  return value === "hero" || value === "gallery";
}
