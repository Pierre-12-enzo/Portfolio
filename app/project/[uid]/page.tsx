import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import ContentBody from "@/components/ContentBody";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";

export async function generateMetadata({ params }: PageProps<"/project/[uid]">, parent: ResolvingMetadata): Promise<Metadata> {
	const { uid } = await params;
	return prismicMetadata(await getPage(uid, await getPreviewRef()), parent);
}

export default async function Page({ params }: PageProps<"/project/[uid]">) {
	const { uid } = await params;
	const page = await getPage(uid, await getPreviewRef());

	return <ContentBody page={page} />;
}

export async function generateStaticParams() {
	const client = createClient();
	const pages = await client.getAllByType("project");

	// Next.js needs at least one page to build.
	if (pages.length === 0) return [{ uid: "__placeholder__" }];

	return pages.map((page) => ({ uid: page.uid }));
}

async function getPage(uid: string, ref?: string) {
	"use cache";
	const client = createClient();
	const page = await client.getByUID("project", uid, { ref }).catch(() => notFound());
	cacheLife("max");
	cacheTagPrismicPages([page]);
	return page;
}