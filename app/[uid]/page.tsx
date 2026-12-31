import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import { cacheLife } from "next/cache";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";

export async function generateMetadata({ params }: PageProps<"/[uid]">, parent: ResolvingMetadata): Promise<Metadata> {
    const { uid } = await params;
    return prismicMetadata(await getPage(uid, await getPreviewRef()), parent);
}

export default function Page({ params }: PageProps<"/[uid]">) {
    return (
        <Suspense fallback={<div>Loading…</div>}>
            <PageContent params={params} />
        </Suspense>
    );
}

async function PageContent({ params }: { params: Promise<{ uid: string }> }) {
    const { uid } = await params;
    const page = await getPage(uid, await getPreviewRef());
    return <SliceZone slices={page.data.slices} components={components} />;
}

export async function generateStaticParams() {
    const client = createClient();
    const pages = await client.getAllByType("page");

    if (pages.length === 0) {
        return [{ uid: "__placeholder__" }];
    }

    return pages.map((page) => ({ uid: page.uid }));
}

async function getPage(uid: string, ref?: string) {
    "use cache";
    cacheLife("max");
    const client = createClient();
    const page = await client.getByUID("page", uid, { ref }).catch(() => notFound());
    cacheTagPrismicPages([page]);
    return page;
}