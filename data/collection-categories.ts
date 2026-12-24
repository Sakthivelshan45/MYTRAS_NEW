export type CollectionCategory = {
  slug: string;
  title: string;
  cardImage: string;
  cardImageAlt: string;
  descriptionLines: [string, string];
  metaTitle: string;
  metaDescription: string;
  coverImage: string;
  coverImageAlt: string;
  galleryImages: { src: string; alt: string }[];
  customizations: string[];
};

export const collectionCategories: CollectionCategory[] = [
  {
    slug: "designer-blouses",
    title: "Designer Blouses",
    cardImage: "/images/img (1).png",
    cardImageAlt: "A MYTRAS saree and blouse look",
    descriptionLines: [
      "A blouse shaped around your saree, your measurements, and the details you love.",
      "Explore necklines, sleeves, and finishing touches with designer Sudha.",
    ],
    metaTitle: "Designer Blouses | MYTRAS Design Studio",
    metaDescription:
      "Explore made-to-measure designer blouses at MYTRAS in Saravanampatti, Coimbatore. Discuss neckline, sleeve, fit, and finishing details with Sudha.",
    coverImage: "/images/img (1).png",
    coverImageAlt: "A MYTRAS saree and blouse look",
    galleryImages: [
      { src: "/images/IMG (9).png", alt: "A crimson silk saree and blouse look from MYTRAS" },
      { src: "/images/new (4).jpg", alt: "A lavender silk saree look from MYTRAS" },
      { src: "/images/new (9).jpeg", alt: "A red silk saree look from MYTRAS" },
    ],
    customizations: [
      "Neckline, back design, and closure",
      "Sleeve length and embroidery placement",
      "Blouse length, fit, and finishing",
    ],
  },
  {
    slug: "bridal-festive",
    title: "Bridal & Festive",
    cardImage: "/images/img (2).png",
    cardImageAlt: "A MYTRAS silk saree look for a celebration",
    descriptionLines: [
      "Thoughtful pieces for ceremonies and celebrations, designed around your fabric and fit.",
      "Talk through the silhouette and details for your special occasion.",
    ],
    metaTitle: "Bridal & Festive Wear | MYTRAS Design Studio",
    metaDescription:
      "Discover made-to-measure bridal and festive wear at MYTRAS Design Studio in Saravanampatti, Coimbatore. Plan your design consultation with Sudha.",
    coverImage: "/images/img (2).png",
    coverImageAlt: "A MYTRAS silk saree look for a celebration",
    galleryImages: [
      { src: "/images/new (3).jpg", alt: "A wedding celebration look from MYTRAS" },
      { src: "/images/new (3).jpeg", alt: "A festive outfit look from MYTRAS" },
      { src: "/images/new (9).jpg", alt: "A celebration outfit look from MYTRAS" },
    ],
    customizations: [
      "Saree blouse neckline, sleeves, and fit",
      "Silhouette and proportion for your occasion",
      "Embroidery placement, lining, and finishing",
    ],
  },
  {
    slug: "lehengas-gowns",
    title: "Lehengas & Gowns",
    cardImage: "/images/new (8).jpeg",
    cardImageAlt: "A MYTRAS lehenga look in green and rose",
    descriptionLines: [
      "Made-to-measure silhouettes that balance proportion, movement, and occasion.",
      "Shape your lehenga or gown around the fit and details you have in mind.",
    ],
    metaTitle: "Lehengas & Gowns | MYTRAS Design Studio",
    metaDescription:
      "Explore made-to-measure lehengas and gowns at MYTRAS in Saravanampatti, Coimbatore. Discuss silhouette, fit, and finishing details with Sudha.",
    coverImage: "/images/new (8).jpeg",
    coverImageAlt: "A MYTRAS lehenga look in green and rose",
    galleryImages: [
      { src: "/images/new (1).jpeg", alt: "An occasion dress look from MYTRAS" },
      { src: "/images/new (5).jpeg", alt: "A festive silhouette from MYTRAS" },
      { src: "/images/new (6).jpeg", alt: "An occasionwear look from MYTRAS" },
    ],
    customizations: [
      "Bodice shape, neckline, and sleeve details",
      "Waist placement, flare, and garment length",
      "Lining, dupatta, and finishing details",
    ],
  },
  {
    slug: "salwar-chudidar",
    title: "Salwar & Chudidar",
    cardImage: "/images/new (2).jpeg",
    cardImageAlt: "A MYTRAS embroidered salwar look",
    descriptionLines: [
      "Everyday and occasion silhouettes, tailored to your measurements and preferences.",
      "Choose the details that make a salwar or chudidar feel comfortable and personal.",
    ],
    metaTitle: "Salwar & Chudidar | MYTRAS Design Studio",
    metaDescription:
      "Explore custom salwar and chudidar stitching at MYTRAS Design Studio in Saravanampatti, Coimbatore. Discuss fit, style, and finishing with Sudha.",
    coverImage: "/images/new (2).jpeg",
    coverImageAlt: "A MYTRAS embroidered salwar look",
    galleryImages: [
      { src: "/images/new (7).jpeg", alt: "A custom outfit look from MYTRAS" },
      { src: "/images/new (8).jpeg", alt: "An embroidered occasion look from MYTRAS" },
      { src: "/images/new (2).jpg", alt: "A tailored outfit look from MYTRAS" },
    ],
    customizations: [
      "Kurta neckline, sleeve, and length",
      "Salwar, churidar, or trouser silhouette",
      "Dupatta pairing and garment finishing",
    ],
  },
  {
    slug: "indo-western",
    title: "Indo-Western",
    cardImage: "/images/new (10).jpeg",
    cardImageAlt: "A MYTRAS Indo-Western outfit look",
    descriptionLines: [
      "Contemporary silhouettes with thoughtful details chosen to feel distinctly yours.",
      "Explore proportions, fabric pairings, and finishing with Sudha.",
    ],
    metaTitle: "Indo-Western Wear | MYTRAS Design Studio",
    metaDescription:
      "Explore custom Indo-Western outfit design at MYTRAS in Saravanampatti, Coimbatore. Discuss silhouettes, fit, and finishing details with Sudha.",
    coverImage: "/images/new (10).jpeg",
    coverImageAlt: "A MYTRAS Indo-Western outfit look",
    galleryImages: [
      { src: "/images/new (5).jpg", alt: "A contemporary celebration look from MYTRAS" },
      { src: "/images/new (6).jpg", alt: "An Indo-Western outfit look from MYTRAS" },
      { src: "/images/new (7).jpg", alt: "A modern festive silhouette from MYTRAS" },
    ],
    customizations: [
      "Silhouette and proportion",
      "Top, skirt, trouser, or drape details",
      "Neckline, sleeve, and finishing choices",
    ],
  },
];
