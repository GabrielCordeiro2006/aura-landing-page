import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { WaitlistProvider } from "@/components/WaitlistModal";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aura-audio.vercel.app"),
  title: "Aura — O Futuro da Audição",
  description: "Descubra o futuro da audição com tecnologia avançada de condução óssea e design elegante.",
  openGraph: {
    title: "Aura — O Futuro da Audição",
    description: "Descubra o futuro da audição com tecnologia avançada de condução óssea e design elegante.",
    url: "https://aura-audio.vercel.app",
    siteName: "Aura",
    images: [
      {
        url: "/images/aura-product.jpg",
        width: 1200,
        height: 630,
        alt: "Aura - Dispositivo de Condução Óssea",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aura — O Futuro da Audição",
    description: "Descubra o futuro da audição com tecnologia avançada de condução óssea e design elegante.",
    images: ["/images/aura-product.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
        <CustomCursor />
        <SmoothScroll>
          <WaitlistProvider>
            <Header />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </WaitlistProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
