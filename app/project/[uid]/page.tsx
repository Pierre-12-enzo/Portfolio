import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import ContentBody from "@/components/ContentBody";
import type { Metadata, ResolvingMetadata } from "next";
import { prismicMetadata } from "@/components/prismicMetadata";
import { Suspense } from "react";

export async function generateMetadata({ params }: PageProps<"/project/[uid]">, parent: ResolvingMetadata): Promise<Metadata> {
	const { uid } = await params;
	return prismicMetadata(await getPage(uid, await getPreviewRef()), parent);
}

export default function Page({ params }: PageProps<"/project/[uid]">) {
	return (
		<Suspense fallback={<div>Loading…</div>}>
			<PageContent params={params} />
		</Suspense>
	);
}

async function PageContent({ params }: Pick<PageProps<"/project/[uid]">, "params">) {
	const { uid } = await params;
	const page = await getPage(uid, await getPreviewRef());

	return <ContentBody page={page} />;
}

async function getPage(uid: string, ref?: string) {
	"use cache";
	const client = createClient();
	const page = await client.getByUID("project", uid, { ref }).catch(() => notFound());
	cacheLife("max");
	cacheTagPrismicPages([page]);
	return page;
}