import type { Metadata } from "next";
import { Caveat, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import { AppToaster } from "@/components/ui/app-toaster";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { RootNav } from "@/components/layout/root-nav";
import { brand } from "@/config/brand";
import { wixMadeforText } from "@/config/app-fonts";
import { themeInitPublicPath } from "@/features/theme/theme-script";
import "./globals.css";
import { cn } from "@/lib/utils";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: brand.name,
  description: brand.description,
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "48x48" },
      { url: "/brand/ai-warss-icon-white-on-red.svg", type: "image/svg+xml" },
      { url: "/brand/ai-warss-favicon.png", type: "image/png", sizes: "128x128" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme="dark"
      className={cn(
        "dark h-full antialiased font-sans text-base",
        wixMadeforText.variable,
        wixMadeforText.className,
        instrumentSerif.variable,
        caveat.variable,
      )}
    >
      <body className="flex min-h-full flex-col font-sans text-base">
        <Script id="ai-warss-theme-init" src={themeInitPublicPath} strategy="beforeInteractive" />
        <QueryProvider>
          <PostHogProvider>
            <RootNav />
            <AppToaster />
            {children}
          </PostHogProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
