import { cacheLife } from "next/cache";
import { notFound } from "next/navigation";
import { SliceZone } from "@prismicio/react";
import { cacheTagPrismicPages, getPreviewRef } from "@prismicio/next";
import { createClient } from "@/prismicio";
import { components } from "@/slices";
import Bounded from "@/components/Bounded";
import Heading from "@/components/Heading";
import { isFilled } from "@prismicio/client";

export default async function Page({ params }: PageProps<"/blog-post/[uid]">) {
	const { uid } = await params;
	const page = await getPage(uid, await getPreviewRef());

	const formattedDate = isFilled.date(page.data.date)
		? new Intl.DateTimeFormat("en-US", {
			weekday: "long",
			year: "numeric",
			month: "long",
			day: "numeric",
			timeZone: "UTC",
		}).format(new Date(page.data.date))
		: null;


	return (


		<Bounded as="article">
			<div className="rounded-2xl border-2 border-slate-800 bg-slate-900 px-4 py-10 md:px-8 md:py-20">

				<Heading as="h1"> {page.data.title}</Heading>
				<div className="flex gap-4 text-orange-400 text-xl font-bold">
					{page.tags.map((tag) => (
						<span key={tag}> {tag}</span>
					))}
				</div>
				<p className="mt-8 border-b border-slate-600 text-xl font-medium text-slate-300">
					{formattedDate}
				</p>


				<div className="prose prose-lg prose-invert mt-12 w-full max-w-none md:mt-20">

				</div>
				<SliceZone slices={page.data.slices} components={components} />
			</div>
		</Bounded>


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