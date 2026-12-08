import type { Metadata } from "next";
import { Bodoni_Moda, Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BRAND_CONFIG } from "@/lib/brand";
import { StoreProvider } from "@/lib/store/StoreProvider";
import { StorefrontShell } from "@/components/layout/StorefrontShell";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bodoni",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${BRAND_CONFIG.BRAND_NAME} — Professional Salon & Beauty Supplies`,
  description: BRAND_CONFIG.DESCRIPTION,
  metadataBase: new URL(BRAND_CONFIG.SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bodoni.variable} ${jost.variable} ${cormorant.variable}`}
    >
      <body className="min-h-screen antialiased">
        <StoreProvider>
          <StorefrontShell>{children}</StorefrontShell>
        </StoreProvider>
      </body>
    </html>
  );
}
