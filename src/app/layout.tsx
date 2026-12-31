import type { Metadata, Viewport } from "next";
import { Alegreya, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import { wedding } from "@/config/wedding";
import "./globals.css";

const marcellus = Marcellus({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-marcellus",
  display: "swap",
});

const alegreya = Alegreya({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-alegreya",
  display: "swap",
});

function siteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return new URL(`https://${vercel}`);
  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: wedding.meta.title,
  description: wedding.meta.description,
  applicationName: wedding.meta.shortTitle,
  robots: { index: false, follow: false },
  openGraph: {
    type: "website",
    url: "/",
    locale: "en_IN",
    siteName: wedding.meta.shortTitle,
    title: wedding.meta.title,
    description: wedding.meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: wedding.meta.title,
    description: wedding.meta.description,
  },
  formatDetection: { telephone: false, address: false, email: false, date: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#3f0a14",
};

/**
 * Runs before the first paint: decides whether the gate shows, so a refresh
 * never flashes it. It also remembers a tap made before the page is ready.
 */
const gateScript = `(function(){var d=document.documentElement,o=false;try{o=sessionStorage.getItem("invitation-opened")==="1"}catch(e){}d.dataset.gate=o?"open":"closed";document.addEventListener("click",function(e){var t=e.target;if(t&&t.closest&&t.closest("[data-gate-button]"))d.dataset.gateTap="1"},true)})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${marcellus.variable} ${alegreya.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: gateScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
