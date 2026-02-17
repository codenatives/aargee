import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import ThemeProvider from "@/components/layout/ThemeProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = localFont({
  src: [
    {
      path: "../fonts/inter-var.woff2",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export const metadata: Metadata = {
  title: {
    default: "Aar Gee Info Solutions | Transforming Operations with Applied AI",
    template: "%s | Aar Gee Info Solutions",
  },
  description:
    "Aar Gee Info Solutions is a premium AI consulting firm specializing in enterprise AI transformation, data engineering, AI agents, and LLM integration. Transform your operations with applied AI.",
  keywords: [
    "AI consulting",
    "enterprise AI",
    "AI transformation",
    "data engineering",
    "AI agents",
    "LLM integration",
    "machine learning",
    "artificial intelligence",
    "AI strategy",
    "digital transformation",
  ],
  authors: [{ name: "Aar Gee Info Solutions" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Aar Gee Info Solutions",
    title: "Aar Gee Info Solutions | Transforming Operations with Applied AI",
    description:
      "Premium AI consulting for enterprise transformation. AI strategy, implementation, data engineering, AI agents, and LLM integration.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Aar Gee Info Solutions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aar Gee Info Solutions | Transforming Operations with Applied AI",
    description:
      "Premium AI consulting for enterprise transformation.",
    images: ["/og-image.png"],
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
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
