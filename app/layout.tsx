import { PrismicPreview } from "@prismicio/next";
import { repositoryName } from "@/prismicio";
import type { Metadata } from "next";
import { Urbanist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import { Suspense } from "react";
import "primeicons/primeicons.css";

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
     
      <body className="min-h-full flex flex-col">
       <Suspense>

        <Header />
        
       </Suspense>
        {children}
        <PrismicPreview repositoryName={repositoryName} />
      </body>
      
    </html>
  );
}