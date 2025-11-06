import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Poppins } from "next/font/google";
import "react-circular-progressbar/dist/styles.css";
import { headers } from "next/headers";
import { Toaster } from "sonner";
import NavbarStyled from "@/common-components/globals/Header";
import { ReactLenis } from "lenis/react";
import { GoogleAnalytics } from "@next/third-parties/google";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata = {
  metadataBase: new URL("https://www.nowa.finance"),

  title:
    "NOWA – AI-Powered Crypto Price Prediction Platform | Predict & Earn with $NOW Token",
  description: "Harness the power of AI to forecast the market!",

  keywords: [
    "NOWA",
    "crypto prediction",
    "AI-powered trading",
    "blockchain",
    "DeFi",
    "Web3",
    "Binance Smart Chain",
    "staking",
    "crypto rewards",
  ],

  icons: {
    icon: [
      { url: "/brand/onlyLogo.png", sizes: "48x48", type: "image/x-icon" },
      { url: "/assets/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      {
        url: "/assets/android-chrome-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
  },

  openGraph: {
    title:
      "NOWA – AI-Powered Crypto Price Prediction Platform | Predict & Earn with $NOW Token",
    description: "Harness the power of AI to forecast the market!",
    siteName: "NOWA Finance",
    images: [
      {
        url: "/brand/onlyLogo.png",
        width: 1200,
        height: 630,
        alt: "NOWA – AI Crypto Prediction Platform",
      },
    ],
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title:
      "NOWA – AI-Powered Crypto Price Prediction Platform | Predict & Earn with $NOW Token",
    description: "Harness the power of AI to forecast the market!",
    images: ["/assets/brand/onlyLogo.png"],
    site: "@Nowatoken",
    creator: "@Nowatoken",
  },

  authors: [{ name: "Nowa Team" }],
  creator: "Nowa Development",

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

  alternates: {
    canonical: "https://www.nowa.finance",
  },
};

// ✅ Keep only this viewport block — remove the one inside metadata
export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default async function RootLayout({ children }) {
  const headersObj = await headers();
  const cookies = headersObj.get("cookie");
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased bg-brand-background dark relative`}
      >
        {/* <ReactLenis root /> */}
          <GoogleAnalytics gaId="G-EYXKM29811" />
          <NavbarStyled />
          {children}
          <Toaster theme="dark" />
      </body>
    </html>
  );
}
