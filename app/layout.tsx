import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lagos — Cocktail & Rooftop Bar, Split",
  description:
    "A rooftop cocktail bar above Split's old harbour. Adriatic sunsets, signature cocktails, Dalmatian hospitality.",
  openGraph: {
    title: "Lagos — Cocktail & Rooftop Bar, Split",
    description: "Adriatic sunsets, signature cocktails, Dalmatian hospitality.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#120B07]" style={{ fontFamily: "var(--font-body), sans-serif" }}>{children}</body>
    </html>
  );
}
