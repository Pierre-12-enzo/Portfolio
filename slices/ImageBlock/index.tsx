import type { FC } from "react";
import { type Content, isFilled } from "@prismicio/client";
import { PrismicImage, type SliceComponentProps } from "@prismicio/react";

/**
 * Props for `ImageBlock`.
 */
export type ImageBlockProps = SliceComponentProps<Content.ImageBlockSlice>;

/**
 * Component for "ImageBlock" Slices.
 */
const ImageBlock: FC<ImageBlockProps> = ({ slice }) => {
	if (!isFilled.image(slice.primary.image)) return null;

	return (
		<figure className="not-prose mx-auto w-full">
			<PrismicImage
				field={slice.primary.image}
				className="block h-auto w-full rounded-xl border border-slate-800 object-contain"
			/>
		</figure>
	);
};

export default ImageBlock;