// app/page.tsx
import { Suspense } from "react";
import { SliceZone } from "@prismicio/react";
import { createClient } from "@/prismicio";
import { components } from "@/slices";

async function PageContent() {
  const client = createClient();
  const page = await client.getSingle("home_page");
  return <SliceZone slices={page.data.slices} components={components} />;
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading…</div>}>
      <PageContent />
    </Suspense>
  );
}