import { translations } from "@/lib/i18n/translations";
import type { SiteImage } from "./image-types";

const { en, ne } = translations;

export const seedImages: SiteImage[] = [
  ...en.hero.photos.map((photo, index): SiteImage => ({
    id: `hero-${index + 1}`,
    placement: "hero",
    src: photo.src,
    alt_en: photo.alt,
    alt_ne: ne.hero.photos[index].alt,
    caption_en: photo.caption,
    caption_ne: ne.hero.photos[index].caption,
  })),
  ...en.gallery.details.map((photo, index): SiteImage => ({
    id: `gallery-${index + 1}`,
    placement: "gallery",
    src: photo.src,
    alt_en: photo.alt,
    alt_ne: ne.gallery.details[index].alt,
    caption_en: photo.title,
    caption_ne: ne.gallery.details[index].title,
  })),
];
