import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartContext";
import { ThemeProvider } from "@/components/ThemeContext";
import ParallaxController from "@/components/ParallaxController";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Diva Anjos Spa & Events | Luxury Spa Treatments & Events",
  description:
    "Experience luxury spa treatments and signature events designed for the modern woman. Diva Anjos Spa & Events — where angels wear heels.",
  icons: {
    icon: [{ url: "/images/Logos/Diva%20Anjos%20logo-maroon.webp", type: "image/webp" }],
    apple: [{ url: "/images/Logos/Diva%20Anjos%20logo-maroon.webp", type: "image/webp" }],
  },
  openGraph: {
    title: "Diva Anjos Spa & Events | Luxury Spa Treatments & Events",
    description:
      "Experience luxury spa treatments and signature events designed for the modern woman. Diva Anjos Spa & Events — where angels wear heels.",
    images: [
      {
        url: "/images/Logos/Diva%20Anjos%20logo-gold.webp",
        width: 1500,
        height: 1500,
        alt: "Diva Anjos Spa & Events",
      },
    ],
  },
  keywords: [
    "luxury spa",
    "spa treatments",
    "events",
    "South Africa",
    "beauty products",
    "wellness",
    "brunch",
    "skincare",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var storedTheme = window.localStorage.getItem("diva-anjos-theme");
                  var theme = storedTheme === "dark" || storedTheme === "light"
                    ? storedTheme
                    : (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
                  document.documentElement.dataset.theme = theme;
                  document.documentElement.style.colorScheme = theme;
                } catch (error) {}
              })();
            `,
          }}
        />
      </head>
      <body>
        <ThemeProvider>
          <CartProvider>
            <ParallaxController />
            <Header />
            <main>{children}</main>
            <Footer />
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
