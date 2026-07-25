import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/providers/CartProvider";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { Toaster } from "react-hot-toast";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-inter", // Keep variable name so we don't need to change tailwind.config.js unless needed
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-playfair", // Keep variable name to match display font class
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Milladhya — Clean Nutrition. Powered by Millets.",
    template: "%s | Milladhya",
  },
  description:
    "Milladhya produces premium heat-stable millet milk — a nutritious, lactose-free, gut-friendly dairy alternative sustainably made for health-conscious India.",
  keywords: [
    "millet milk",
    "dairy alternative",
    "lactose free",
    "plant based milk",
    "millet based",
    "healthy milk",
    "Milladhya",
    "gut friendly",
  ],
  authors: [{ name: "Milladhya", url: "https://milladhya.in" }],
  creator: "Milladhya",
  openGraph: {
    title: "Milladhya — Clean Nutrition. Powered by Millets.",
    description:
      "Premium heat-stable millet milk. Lactose-free, gut-friendly, sustainably sourced.",
    url: "https://milladhya.in",
    siteName: "Milladhya",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Milladhya Millet Milk",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Milladhya — Clean Nutrition. Powered by Millets.",
    description: "Premium heat-stable millet milk. Lactose-free, gut-friendly.",
    images: ["/og-image.jpg"],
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
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${outfit.variable}`}>
      <body className="bg-cream-100 min-h-screen">
        <AuthProvider>
          <CartProvider>
            <Navbar />
            <main className="pt-16">{children}</main>
            <Footer />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "#FAF6F0",
                  color: "#4A3728",
                  border: "1px solid #EDE0CA",
                  borderRadius: "12px",
                  fontFamily: "Inter, sans-serif",
                  boxShadow: "0 4px 24px rgba(74, 55, 40, 0.1)",
                },
                success: {
                  iconTheme: { primary: "#2D5016", secondary: "#FAF6F0" },
                },
                error: {
                  iconTheme: { primary: "#CC2828", secondary: "#FAF6F0" },
                },
              }}
            />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
