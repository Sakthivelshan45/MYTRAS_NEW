import { unsplashPhotos, type UnsplashPhoto } from "@/lib/unsplash";

export const categoryUnsplashPhotos: Record<string, UnsplashPhoto> = {
  "custom-blouses": unsplashPhotos.categoryEmbroidery,
  "bridal-and-festive": unsplashPhotos.categoryBridalFabric,
  "lehengas-and-gowns": unsplashPhotos.categoryWeddingDress,
  "salwar-and-chudidar": unsplashPhotos.categoryTapeMeasures,
  "womens-custom-stitching": unsplashPhotos.categorySewingMachine,
  "kids-occasion-wear": unsplashPhotos.categoryKidsFabric,
  alterations: unsplashPhotos.categorySewingNeedle,
};
