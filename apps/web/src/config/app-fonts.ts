import { Source_Sans_3, Wix_Madefor_Text } from "next/font/google";

/**
 * Primary UI font — Wix Madefor Text (Google Fonts).
 * Stack: "Wix Madefor Text", "Wix Madefor Text Fallback", system-ui, sans-serif
 */
/** Sign-in / register / password recovery cards */
export const authCardSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const wixMadeforText = Wix_Madefor_Text({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-wix-madefor-text",
  display: "swap",
  fallback: ["Wix Madefor Text Fallback", "system-ui", "sans-serif"],
});
