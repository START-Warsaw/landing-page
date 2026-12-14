import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RouteImagePrefetch from "@/components/RouteImagePrefetch";
import HistoryFade from "@/components/HistoryFade";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.startwarsaw.org"),
  title: "START Warsaw – Dare. Build. Belong.",
  openGraph: {
    siteName: "START Warsaw",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "START Warsaw members" }],
  },
  twitter: { card: "summary_large_image" },
  description:
    "START Warsaw is the largest student-run entrepreneurship community in Warsaw. We empower the next generation of founders to dare, build, and belong.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-navy text-white antialiased overflow-x-hidden">
        {/* Shared chrome lives in the layout so it persists across navigations instead of remounting. */}
        <Navbar />
        {children}
        <Footer />
        <RouteImagePrefetch />
        <HistoryFade />
      </body>
    </html>
  );
}
