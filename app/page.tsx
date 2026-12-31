// app/page.tsx
import { Suspense } from "react";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { notFound } from "next/navigation";
import { prismicMetadata } from "@/components/prismicMetadata";
import type { Metadata, ResolvingMetadata } from "next";

export async function generateMetadata(
  _props: PageProps<"/">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const client = createClient();
  const page = await client.getSingle("home_page").catch(() => notFound());
  return prismicMetadata(page, parent);
}

async function PageContent() {
  const client = createClient();
  const page = await client.getSingle("home_page");

  if (!page) {
    notFound();
  }

  return <SliceZone slices={page.data.slices} components={components} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <PageContent />
    </Suspense>
  );
}