import { SliceZone } from "@prismicio/react";
import { components } from "@/slices";
import Bounded from "@/components/Bounded";
import Heading from "@/components/Heading";
import { type Content, isFilled } from "@prismicio/client";

export default function ContentBody({ page }: {
    page: Content.BlogPostDocument | Content.ProjectDocument;
}) {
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
            <div className="rounded-2xl border border-slate-800 bg-slate-900 px-5 py-10 sm:px-8 md:px-12 md:py-16 lg:px-16 lg:py-20">
                <header className="mx-auto max-w-3xl border-b border-slate-700 pb-8 md:pb-10">
                    <Heading as="h1" size="md" className="break-words text-slate-100">
                        {page.data.title}
                    </Heading>
                    {page.tags.length > 0 && (
                        <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 text-sm font-semibold text-orange-400 md:text-base">
                            {page.tags.map((tag) => (
                                <span key={tag}>{tag}</span>
                            ))}
                        </div>
                    )}
                    {formattedDate && (
                        <p className="mt-4 text-sm text-slate-400 md:text-base">
                            {formattedDate}
                        </p>
                    )}
                </header>

                <div className="prose prose-lg prose-invert mx-auto mt-10 w-full max-w-3xl space-y-10 text-slate-300 md:mt-14 md:space-y-14">
                    <SliceZone slices={page.data.slices} components={components} />
                </div>
            </div>
        </Bounded>
    );
}
