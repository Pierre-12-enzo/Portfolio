import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import ContentBody from "@/components/ContentBody";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";
import { Suspense } from "react";

export async function generateMetadata({ params }: PageProps<"/blog-post/[uid]">, parent: ResolvingMetadata): Promise<Metadata> {
	const { uid } = await params;
	return prismicMetadata(await getPage(uid, await getPreviewRef()), parent);
}

export default function Page({ params }: PageProps<"/blog-post/[uid]">) {
	return <Suspense fallback={<div>Loading…</div>}><PageContent params={params} /></Suspense>;
}

async function PageContent({ params }: { params: Promise<{ uid: string }> }) {
	const { uid } = await params;
	const page = await getPage(uid, await getPreviewRef());

	
	return (
		<ContentBody  page={page}/>
	);
}

async function getPage(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	const client = createClient();
	const page = await client.getByUID("blog_post", uid, { ref }).catch(() => notFound());
	cacheTagPrismicPages([page]);
	return page;
}