import { Wix_Madefor_Text } from "next/font/google";

/**
 * Primary UI font — Wix Madefor Text (Google Fonts).
 * Stack: "Wix Madefor Text", "Wix Madefor Text Fallback", system-ui, sans-serif
 */
export const wixMadeforText = Wix_Madefor_Text({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-wix-madefor-text",
  display: "swap",
  fallback: ["Wix Madefor Text Fallback", "system-ui", "sans-serif"],
});
