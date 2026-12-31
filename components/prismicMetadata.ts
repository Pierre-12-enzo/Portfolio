import { type Content, isFilled } from "@prismicio/client";
import type { Metadata, ResolvingMetadata } from "next";

type SeoDocument =
  | Content.HomePageDocument
  | Content.PageDocument
  | Content.BlogPostDocument
  | Content.ProjectDocument;

export async function prismicMetadata(
  page: SeoDocument,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const defaults = await parent;
  const title = isFilled.keyText(page.data.meta_title)
    ? page.data.meta_title
    : "title" in page.data && isFilled.keyText(page.data.title)
      ? page.data.title
      : undefined;
  const description = isFilled.keyText(page.data.meta_description)
    ? page.data.meta_description
    : undefined;
  const image = isFilled.image(page.data.meta_image)
    ? {
        url: page.data.meta_image.url,
        width: page.data.meta_image.dimensions.width,
        height: page.data.meta_image.dimensions.height,
        alt: page.data.meta_image.alt ?? "",
      }
    : undefined;

  const openGraphImages = image ? [image] : defaults.openGraph?.images;
  const twitterImages = image ? [image.url] : defaults.twitter?.images;

  return {
    ...(title && { title }),
    ...(description && { description }),
    openGraph: {
      ...defaults.openGraph,
      ...(title && { title }),
      ...(description && { description }),
      ...(openGraphImages && { images: openGraphImages }),
    },
    twitter: {
      ...defaults.twitter,
      ...(title && { title }),
      ...(description && { description }),
      ...(twitterImages && { images: twitterImages, card: "summary_large_image" }),
    },
  };
}