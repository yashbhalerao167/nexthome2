import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ReduxProvider from "@/lib/redux/ReduxProvider";
import { Suspense } from "react";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_BASE_URL || "https://nexthomeyash.vercel.app"),
  title: {
    default: "NextHome | Discover Your Dream Home",
    template: "%s | NextHome"
  },
  description: "Beyond listings. Find the place where your story begins with NextHome's premium real estate experience. Explore luxury villas, modern apartments, and featured offers.",
  keywords: ["NextHome", "Real Estate", "Luxury Properties", "Pune Real Estate", "Property Search", "Buy Home", "Rent Apartment"],
  authors: [{ name: "Yash Bhalerao" }],
  creator: "Yash Bhalerao",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://nexthomeyash.vercel.app",
    siteName: "NextHome",
    title: "NextHome | Discover Your Dream Home",
    description: "Premium real estate platform for discovering your dream property.",
    images: [
      {
        url: "/og-image.jpg", // Assuming an image will be provided or default used
        width: 1200,
        height: 630,
        alt: "NextHome - Luxury Real Estate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NextHome | Premium Real Estate",
    description: "Find the place where your story begins with NextHome.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-background text-text-main antialiased selection:bg-secondary/10 selection:text-secondary`}>
        <ReduxProvider>
          <Suspense fallback={<div className="h-16 flex items-center justify-center bg-white/50 backdrop-blur-md sticky top-0 z-50 animate-pulse" />}>
            <Header />
          </Suspense>
          <main className="min-h-screen">
            {children}
          </main>
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}
