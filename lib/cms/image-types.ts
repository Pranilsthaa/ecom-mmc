export const imagePlacements = [
  { value: "hero", label: "Hero photo stack" },
  { value: "gallery", label: "Keepsake collection strip" },
  { value: "photo-gallery", label: "Gallery" },
] as const;

export type Placement = (typeof imagePlacements)[number]["value"];

export const GALLERY_PREVIEW_COUNT = 5;
export const ADMIN_IMAGE_PAGE_SIZE = 12;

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

export type AdminImagePage = {
  images: AdminImage[];
  nextCursor: string | null;
};

export type AdminImagePages = Record<Placement, AdminImagePage>;

export const MAX_IMAGE_BYTES = 4_000_000;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export function isPlacement(value: unknown): value is Placement {
  return imagePlacements.some((placement) => placement.value === value);
}
