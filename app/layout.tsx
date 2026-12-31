import { PrismicPreview } from "@prismicio/next";
import { createClient, repositoryName } from "@/prismicio";
import type { Metadata } from "next";
import { asText, isFilled } from "@prismicio/client";
import { Urbanist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Suspense } from "react";
import "primeicons/primeicons.css";
import Footer from "@/components/Footer";
import clsx from "clsx";
import { cacheLife } from "next/cache";
import { cacheTagPrismicPages } from "@prismicio/next";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getMetadataSettings();
  const title = settings && isFilled.keyText(settings.data.meta_tile)
    ? settings.data.meta_tile
    : "Creative Portfolio";
  const description = settings && isFilled.richText(settings.data.meta_description)
    ? asText(settings.data.meta_description)
    : "A creative portfolio showcasing my work";
  const image = settings && isFilled.image(settings.data.og_image)
    ? settings.data.og_image.url
    : undefined;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      ...(image && { images: [image] }),
    },
    twitter: {
      title,
      description,
      ...(image && { card: "summary_large_image", images: [image] }),
    },
  };
}

async function getMetadataSettings() {
  "use cache";
  cacheLife("max");
  const settings = await createClient().getSingle("settings").catch(() => null);
  if (settings) cacheTagPrismicPages([settings]);
  return settings;
}



export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${geistMono.variable} h-full antialiased bg-slate-900 text-slate-100`}
    >
     
      <body className={clsx("min-h-full flex flex-col", "relative min-h-screen ")}>
       <Suspense>

        <Header />
        
       </Suspense>
        {children}
        <PrismicPreview repositoryName={repositoryName} />

        <Footer />
        <div className="absolute inset-0 -z-50 max-h-screen background-gradient"></div>
        <div className="absolute pointer-events-none inset-0 -z-40 h-full bg-[url('/noisetexture.jpg')]
        opacity-20 mix-blend-soft-light"></div>
      </body>
      
    </html>
  );
}