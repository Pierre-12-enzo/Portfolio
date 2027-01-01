import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import type { Metadata } from "next";
import { Urbanist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Suspense } from "react";
import "primeicons/primeicons.css";
import Footer from "@/components/Footer";
import clsx from "clsx";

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

export const metadata: Metadata = {
  title: "Creative Portfolio",
  description: "A creative portfolio showcasing my work",
};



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
        <Suspense fallback={null}>
          <PrismicPreview repositoryName={repositoryName} />
        </Suspense>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
        <div className="absolute inset-0 -z-50 max-h-screen background-gradient"></div>
        <div className="absolute pointer-events-none inset-0 -z-40 h-full bg-[url('/noisetexture.jpg')]
        opacity-20 mix-blend-soft-light"></div>
      </body>
      
    </html>
  );
}