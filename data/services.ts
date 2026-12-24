export type StudioService = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  details: string[];
};

export const studioServices: StudioService[] = [
  {
    slug: "custom-blouses",
    name: "Designer blouses",
    summary: "A blouse shaped around your saree, your fabric, and your fit.",
    description:
      "Bring the saree or fabric you have in mind. Sudha will talk through the design, fit, and finishing with you before stitching begins.",
    details: ["Saree blouses", "Design suggestions for your fabric", "In-studio measurements and fittings"],
  },
  {
    slug: "bridal-and-festive",
    name: "Bridal & festive wear",
    summary: "Custom outfits for wedding days and the celebrations around them.",
    description:
      "Plan a bridal or festive outfit in person with Sudha. Bring your fabric, reference images, or just an idea of what you want to wear.",
    details: ["Bridal outfits", "Festive wear", "One-on-one fabric and design consultation"],
  },
  {
    slug: "lehengas-and-gowns",
    name: "Lehengas & gowns",
    summary: "Made-to-measure silhouettes for the occasions you have in mind.",
    description:
      "Discuss the silhouette, fabric, and fit in a one-on-one studio consultation, then arrange measurements and fittings at the studio.",
    details: ["Lehengas", "Gowns", "Studio measurements and fittings"],
  },
  {
    slug: "salwar-and-chudidar",
    name: "Salwar & chudidar",
    summary: "Custom-stitched sets, fitted to your measurements.",
    description:
      "Have a salwar or chudidar set stitched for the fit and finish you prefer. Ask about fabric, design, and delivery when you visit.",
    details: ["Salwar sets", "Chudidar sets", "Custom fit"],
  },
  {
    slug: "womens-custom-stitching",
    name: "Women’s custom stitching",
    summary: "Tops, skirts, and other custom garments made to measure.",
    description:
      "Bring your fabric and discuss what you would like made. The studio offers custom stitching for women’s garments, with measurements and fittings in person.",
    details: ["Tops", "Skirts", "Custom women’s garments"],
  },
  {
    slug: "kids-occasion-wear",
    name: "Kids’ occasion wear",
    summary: "Custom outfits for little ones and family celebrations.",
    description:
      "Talk through the occasion, fabric, and fit with Sudha. In-studio measurements and delivery are available.",
    details: ["Kids’ festive outfits", "Occasion wear", "In-studio measurements"],
  },
  {
    slug: "alterations",
    name: "Alterations",
    summary: "A considered adjustment to help a garment fit better.",
    description:
      "Bring the garment to the studio so the team can assess the fit and discuss the alteration options with you.",
    details: ["Garment alterations", "In-person fit assessment", "Timing confirmed at the studio"],
  },
];
