import { unsplashPhotos, type UnsplashPhoto } from "@/lib/unsplash";

export const collectionUnsplashPhotos: Record<string, UnsplashPhoto> = {
  "custom-blouses": unsplashPhotos.collectionBlouseEmbroidery,
  "bridal-and-festive": unsplashPhotos.collectionBridalTextile,
  "lehengas-and-gowns": unsplashPhotos.collectionLehengaLace,
  "saree-and-blouse-styling": unsplashPhotos.collectionSareeDetail,
};
