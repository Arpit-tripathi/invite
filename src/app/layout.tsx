import type { Metadata } from "next";
import { weddingConfig } from "@/config/weddingData";
import { LanguageProvider } from "@/i18n/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wedding.example.com"),
  title: weddingConfig.seo.title,
  description: weddingConfig.seo.description,
  keywords: weddingConfig.seo.keywords,
  openGraph: {
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    images: [weddingConfig.seo.ogImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: weddingConfig.seo.title,
    description: weddingConfig.seo.description,
    images: [weddingConfig.seo.ogImage],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" data-lang="hi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Cinzel+Decorative:wght@400;700&family=Lato:ital,wght@0,300;0,400;0,700;1,300;1,400&family=Great+Vibes&family=Noto+Sans+Devanagari:wght@300;400;500;600;700&family=Noto+Serif+Devanagari:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#FAF7F2]">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
