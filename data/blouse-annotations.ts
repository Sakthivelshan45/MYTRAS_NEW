export type BlouseAnnotation = {
  id: string;
  number: string;
  title: string;
  note: string;
  target: {
    x: number;
    y: number;
  };
  side: "left" | "right";
};

export const blouseAnnotations: BlouseAnnotation[] = [
  {
    id: "neckline",
    number: "1",
    title: "Neckline",
    note: "A softly curved neckline is finished with fine gold trim.",
    target: { x: 39.5, y: 36 },
    side: "left",
  },
  {
    id: "sleeve",
    number: "2",
    title: "Sleeve",
    note: "Short sleeves carry dense floral embroidery.",
    target: { x: 16, y: 40 },
    side: "left",
  },
  {
    id: "fit",
    number: "3",
    title: "Fit",
    note: "A shaped bodice follows the waist without pulling.",
    target: { x: 73, y: 54 },
    side: "right",
  },
  {
    id: "finish",
    number: "4",
    title: "Finish",
    note: "A clean gold border completes the lower edge.",
    target: { x: 50, y: 66 },
    side: "right",
  },
];
