type FontOptions = {
  display?: string;
  subsets?: string[];
  style?: string[];
  variable?: string;
  weight?: string | string[];
};

export function Cormorant_Garamond(_opts?: FontOptions) {
  return {
    className: "font-cormorant-local",
    variable: "font-cormorant-var",
    style: { fontFamily: '"Cormorant Garamond", Georgia, serif' },
  };
}

export function Jost(_opts?: FontOptions) {
  return {
    className: "font-jost-local",
    variable: "font-jost-var",
    style: { fontFamily: '"Jost", sans-serif' },
  };
}
