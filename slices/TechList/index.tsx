"use client"

import { FC, useRef } from "react";
import React from "react";
import { Content } from "@prismicio/client";
import { SliceComponentProps } from "@prismicio/react";
import Heading from "@/components/Heading";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Bounded from "@/components/Bounded";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

export type TechListProps = SliceComponentProps<Content.TechListSlice>;



const TechList: FC<TechListProps> = ({ slice }) => {

	const component = useRef(null);

	useGSAP(() => {

		const tl = gsap.timeline({
			scrollTrigger: {
				trigger: component.current,
				markers: false,
				start: "top bottom",
				end: "bottom top",
				scrub: 4,

			}
		})

		tl.fromTo(
			".tech-row",
			{
				x: (index) => {
					return index % 2 === 0
						? gsap.utils.random(600, 400)
						: gsap.utils.random(-600, -400)
				}
			},
			{
				x: (index) => {
					return index % 2 === 0
						? gsap.utils.random(-600, -400)
						: gsap.utils.random(600, 400)
				},
				ease: "power1.inOut",
			}

		);
	}, { scope: component });


	return (
		<section
			data-slice-type={slice.slice_type}
			data-slice-variation={slice.variation}
			ref={component}
			className="overflow-hidden"
		>
			<Bounded as="div">

				<Heading size="lg" as="h2" className="mb-8">
					{slice.primary.heading}
				</Heading>
			</Bounded>

			{!slice.primary.stacks || slice.primary.stacks.length === 0 ? (
				<div className="py-8 text-center text-slate-500">
					No tech items added in Prismic yet
				</div>
			) : (
				<>

					{slice.primary.stacks.map(({ tech_name, tech_color }, index) => (
						<div
							key={index}
							className="tech-row mb-8 flex items-center justify-center gap-4 text-slate-700"
							aria-label={tech_name || undefined}
						>
							{Array.from({ length: 15 }, (_, index) => (
								<React.Fragment key={index} >
									<span
										className="tech-stack text-8xl font-extrabold uppercase tracking-tighter"
										style={{
											color: index === 7 && tech_color ? tech_color : "inherit"
										}}
									>
										{tech_name}
									</span>
									<span className="text-3xl">
										<i className="pi pi-circle-fill" />
									</span>

								</React.Fragment>
							))}

						</div>
					))}



				</>
			)}
		</section>
	);
};

export default TechList;