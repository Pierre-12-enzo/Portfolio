import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import ContentBody from "@/components/ContentBody";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";

export async function generateMetadata({ params }: PageProps<"/blog-post/[uid]">, parent: ResolvingMetadata): Promise<Metadata> {
	const { uid } = await params;
	return prismicMetadata(await getPage(uid, await getPreviewRef()), parent);
}

export default async function Page({ params }: PageProps<"/blog-post/[uid]">) {
	const { uid } = await params;
	const page = await getPage(uid, await getPreviewRef());

	
	return (
		<ContentBody  page={page}/>
	);
}

export async function generateStaticParams() {
	const client = createClient();
	const pages = await client.getAllByType("blog_post");

	const params = pages.map((page) => ({ uid: page.uid }));

	// Next.js 16 Cache Components requires at least one static param for build-time validation
	return params.length > 0 ? params : [{ uid: "home" }];
}

async function getPage(uid: string, ref?: string) {
	"use cache";
	cacheLife("max");
	const client = createClient();
	const page = await client.getByUID("blog_post", uid, { ref }).catch(() => notFound());
	cacheTagPrismicPages([page]);
	return page;
}