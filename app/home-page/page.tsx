import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";

export async function generateMetadata(
	_props: PageProps<"/home-page">,
	parent: ResolvingMetadata,
): Promise<Metadata> {
	return prismicMetadata(await getPage(await getPreviewRef()), parent);
}

export default async function Page() {
	const page = await getPage(await getPreviewRef());

	return <SliceZone slices={page.data.slices} components={components} />;
}

async function getPage(ref?: string) {
	"use cache";
	cacheLife("max");
	const client = createClient();
	const page = await client.getSingle("home_page", { ref }).catch(() => notFound());
	cacheTagPrismicPages([page]);
	return page;
}