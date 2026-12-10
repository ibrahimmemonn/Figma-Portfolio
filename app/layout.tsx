import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"

import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ibii.dev"),
  alternates: { canonical: "/figma-portfolio" },
  // Framed as the template's live demo, not a second "Ibrahim Memon"
  // portfolio, so it doesn't compete with ibii.dev's home page for the name.
  title: "Figma Portfolio: Next.js portfolio template by Ibrahim Memon",
  description:
    "Live demo of Figma Portfolio, an open-source portfolio template for developers and designers. Designed in Figma and built with Next.js, TypeScript and Tailwind CSS by Ibrahim Memon.",
  keywords: [
    "portfolio template",
    "Next.js portfolio template",
    "developer portfolio template",
    "designer portfolio template",
    "Figma portfolio",
    "Tailwind CSS portfolio",
    "open source portfolio",
    "Ibrahim Memon",
  ],
  authors: [{ name: "Ibrahim Memon", url: "https://ibii.dev" }],
  creator: "Ibrahim Memon",
  publisher: "Ibrahim Memon",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/figma-portfolio",
    title: "Figma Portfolio: Next.js portfolio template",
    description:
      "Live demo of an open-source portfolio template for developers and designers, built with Next.js and Tailwind CSS.",
    siteName: "ibii.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Figma Portfolio: Next.js portfolio template",
    description:
      "Live demo of an open-source portfolio template for developers and designers, built with Next.js and Tailwind CSS.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
