export type CategoryVisual = {
  image: string;
  imageAlt: string;
  caption: string;
};

export const categoryVisuals: Record<string, CategoryVisual> = {
  "custom-blouses": {
    image: "/gallery/img1 (2).png",
    imageAlt: "Woman wearing a deep navy saree with a gold-embroidered blouse",
    caption: "Blouse and saree pairing · Style reference",
  },
  "bridal-and-festive": {
    image: "/gallery/img1 (5).png",
    imageAlt: "Bride wearing a red silk saree and a gold-embroidered blouse",
    caption: "Red silk and embroidery · Style reference",
  },
  "lehengas-and-gowns": {
    image: "/gallery/img1 (3).png",
    imageAlt: "Bride wearing an ivory embroidered occasion gown",
    caption: "Ivory occasionwear · Style reference",
  },
  "salwar-and-chudidar": {
    image: "/gallery/craft-01.jpg",
    imageAlt: "Close-up of fabric being stitched at a sewing machine",
    caption: "At the worktable",
  },
  "womens-custom-stitching": {
    image: "/gallery/craft-03.jpg",
    imageAlt: "A sewing machine stitching pale fabric",
    caption: "At the worktable",
  },
  "kids-occasion-wear": {
    image: "/gallery/craft-04.jpg",
    imageAlt: "Close-up of sewing machine stitching fabric",
    caption: "At the worktable",
  },
  alterations: {
    image: "/gallery/craft-06.jpg",
    imageAlt: "Hands guiding fabric through a sewing machine",
    caption: "At the worktable",
  },
};
