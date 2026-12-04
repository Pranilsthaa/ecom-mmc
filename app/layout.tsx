import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import SkipLink from "@/components/layout/skip-link";
import MotionProvider from "@/components/providers/motion-provider";
import { isPreview, siteDescription, siteName, siteUrl } from "@/lib/site-seo";
import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
  Mukta,
  Noto_Serif_Devanagari,
} from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const nepaliSans = Mukta({
  variable: "--font-nepali-sans",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

const nepaliSerif = Noto_Serif_Devanagari({
  variable: "--font-nepali-serif",
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: siteName,
  description: siteDescription,
  robots: isPreview ? { index: false, follow: false } : undefined,
  verification: {
    google: "5Zbo3FX2xSogoEuPXUS-msPtnEJmQLcs8de22BTFgFk",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${nepaliSans.variable} ${nepaliSerif.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var theme,locale;try{theme=localStorage.getItem('theme');locale=localStorage.getItem('locale')}catch(e){}document.documentElement.dataset.theme=theme==='light'||theme==='dark'?theme:window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';if(locale==='ne'||locale==='en'){document.documentElement.lang=locale}})()`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <SkipLink />
        <MotionProvider>
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
