import { Cormorant_Garamond, Jost } from "./next-font-google";

export const cormorant = Cormorant_Garamond({
  display: "swap",
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-local",
  weight: ["400", "500", "700"],
});

export const jost = Jost({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-jost-local",
  weight: ["300", "400", "500"],
});
