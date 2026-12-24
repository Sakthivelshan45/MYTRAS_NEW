export type CategoryVisual = {
  image: string;
  imageAlt: string;
  caption: string;
};

export const categoryVisuals: Record<string, CategoryVisual> = {
  "custom-blouses": {
    image: "/images/IMG (9).png",
    imageAlt: "Woman wearing a red silk saree with gold embroidery",
    caption: "Client look · Crimson silk and gold",
  },
  "bridal-and-festive": {
    image: "/images/new (3).jpg",
    imageAlt: "Couple dressed for a wedding celebration",
    caption: "Client look · A wedding celebration",
  },
  "lehengas-and-gowns": {
    image: "/images/new (8).jpeg",
    imageAlt: "Woman wearing a green and rose lehenga",
    caption: "Client look · Green and rose",
  },
  "salwar-and-chudidar": {
    image: "/images/new (2).jpeg",
    imageAlt: "Woman wearing a mauve embroidered occasion outfit",
    caption: "Client look · Mauve embroidery",
  },
  "womens-custom-stitching": {
    image: "/images/new (10).jpeg",
    imageAlt: "Woman wearing an emerald and rose silk saree",
    caption: "Client look · Emerald and rose",
  },
  "kids-occasion-wear": {
    image: "/images/new (4).jpeg",
    imageAlt: "Children wearing colorful occasion dresses",
    caption: "Client look · Little celebrations",
  },
  alterations: {
    image: "/images/new (4).jpg",
    imageAlt: "Woman wearing a lavender silk saree with a gold border",
    caption: "Client look · Lavender silk",
  },
};
