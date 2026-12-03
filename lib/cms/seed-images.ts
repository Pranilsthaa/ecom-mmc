import { translations } from "@/lib/i18n/translations";
import type { SiteImage } from "./image-types";

const { en, ne } = translations;

const heroPhotos = en.hero.photos.map((photo, index): SiteImage => ({
  id: `hero-${index + 1}`,
  placement: "hero",
  src: photo.src,
  alt_en: photo.alt,
  alt_ne: ne.hero.photos[index].alt,
  caption_en: photo.caption,
  caption_ne: ne.hero.photos[index].caption,
}));

const keepsakePhotos = en.keepsakeCollection.details.map((photo, index): SiteImage => ({
  id: `gallery-${index + 1}`,
  placement: "gallery",
  src: photo.src,
  alt_en: photo.alt,
  alt_ne: ne.keepsakeCollection.details[index].alt,
  caption_en: photo.title,
  caption_ne: ne.keepsakeCollection.details[index].title,
}));

const galleryPhotos = [
  heroPhotos[1],
  keepsakePhotos[0],
  keepsakePhotos[1],
  heroPhotos[2],
  keepsakePhotos[2],
].map((photo, index): SiteImage => ({
  ...photo,
  id: `photo-gallery-${index + 1}`,
  placement: "photo-gallery",
}));

export const seedImages = [...heroPhotos, ...keepsakePhotos, ...galleryPhotos];
