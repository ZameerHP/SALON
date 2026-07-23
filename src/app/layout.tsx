import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sajjad Hair Saloon | Ultra-Premium Grooming",
  description: "Experience luxury grooming, expert craftsmanship, and premium service at Sajjad Hair Saloon.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--background)] text-[var(--foreground)] selection:bg-[var(--color-sajjad-gold)] selection:text-black relative">
        
        {/* Global Ambient Lighting */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Top Left Warm Glow */}
          <div className="absolute -top-40 -left-40 w-[800px] h-[800px] bg-[var(--color-sajjad-gold)]/15 rounded-full blur-[150px] mix-blend-screen" />
          {/* Bottom Right Bronze Glow */}
          <div className="absolute -bottom-40 -right-40 w-[800px] h-[800px] bg-[var(--color-sajjad-bronze)]/10 rounded-full blur-[150px] mix-blend-screen" />
        </div>

        <SmoothScroll>
          <div className="relative z-10">
            <Navbar />
            {children}
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
