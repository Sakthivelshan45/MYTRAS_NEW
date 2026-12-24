import { unsplashPhotos, type UnsplashPhoto } from "@/lib/unsplash";

export type LookbookEntry = {
  slug: string;
  title: string;
  category: string;
  description: string;
  photo: UnsplashPhoto;
};

export const lookbookEntries = [
  {
    slug: "navy-and-gold-blouse",
    title: "Navy and antique gold",
    category: "Designer blouse",
    description:
      "A deep blue saree paired with gold embroidery. Use this palette and blouse detailing as a reference for a made-to-measure consultation.",
    photo: unsplashPhotos.lookbookNavyGold,
  },
  {
    slug: "ivory-occasionwear",
    title: "Soft ivory occasionwear",
    category: "Bridal and occasion",
    description:
      "An ivory silhouette with ornate embroidery and soft, flowing layers—a visual reference for a personal occasionwear design.",
    photo: unsplashPhotos.lookbookIvorySatin,
  },
  {
    slug: "ivory-bridal-look",
    title: "Ivory bridal detail",
    category: "Bridal and occasion",
    description:
      "A structured ivory bodice with delicate embellishment. Bring your own fabric or inspiration to discuss details and fit.",
    photo: unsplashPhotos.lookbookIvoryLace,
  },
  {
    slug: "red-silk-and-gold",
    title: "Red silk and gold",
    category: "Saree and blouse styling",
    description:
      "A vivid red saree paired with gold embroidery. Use this look as a starting point for a custom blouse and occasionwear conversation.",
    photo: unsplashPhotos.lookbookRedEmbroidery,
  },
] satisfies LookbookEntry[];
