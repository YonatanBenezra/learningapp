import type { Metadata } from "next";
import { Caveat, Instrument_Serif } from "next/font/google";
import { AppToaster } from "@/components/ui/app-toaster";
import { PostHogProvider } from "@/components/providers/posthog-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { RootNav } from "@/components/layout/root-nav";
import { brand } from "@/config/brand";
import { wixMadeforText } from "@/config/app-fonts";
import { themeInitInlineScript } from "@/features/theme/theme-script";
import { getServerResolvedTheme, htmlThemeBackground } from "@/features/theme/theme-server";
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

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialTheme = await getServerResolvedTheme();
  const pageBackground = htmlThemeBackground[initialTheme];

  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-theme={initialTheme}
      style={{
        colorScheme: initialTheme,
        backgroundColor: pageBackground,
      }}
      className={cn(
        initialTheme === "dark" && "dark",
        "h-full antialiased font-sans text-base",
        wixMadeforText.variable,
        wixMadeforText.className,
        instrumentSerif.variable,
        caveat.variable,
      )}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitInlineScript }} />
      </head>
      <body
        className="flex min-h-full flex-col font-sans text-base"
        style={{ backgroundColor: pageBackground }}
      >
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