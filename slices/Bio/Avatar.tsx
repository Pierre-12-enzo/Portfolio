"use client"

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ImageField } from "@prismicio/client";
import { PrismicNextImage } from "@prismicio/next";
import clsx from "clsx";
import { useRef } from "react";

type AvatarProps = {
    image: ImageField;
    className?: string;
}

export default function Avatar({ image, className }: AvatarProps) {
    const componentRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        const root = componentRef.current
        if (!root) return

        const avatarEl = root.querySelector(".avatar")
        const highlightEl = root.querySelector(".highlight")

        // Entrance animation
        gsap.fromTo(
            avatarEl,
            { opacity: 0, scale: 1.4 },
            { scale: 1, opacity: 1, duration: 1.1, ease: "power3.inOut" }
        )

        // Mouse move effect - keeps your original avatar + highlight logic
        const handleMouseMove = (e: MouseEvent) => {
            const rect = root.getBoundingClientRect()
            const componentCenterX = rect.left + rect.width / 2

            const componentPercent = {
                x: (e.clientX - componentCenterX) / rect.width / 2
            }

            const distFromCenter = 1 - Math.abs(componentPercent.x)

            gsap.timeline({
                defaults: { duration: 0.5, overwrite: "auto", ease: "power3.out" }
            })
            .to(avatarEl, {
                rotation: gsap.utils.clamp(-2, 2, 5 * componentPercent.x),
                duration: 0.5,
            }, 0)
            .to(highlightEl, {
                opacity: distFromCenter - 0.7,
                x: -10 + 20 * componentPercent.x,
                duration: 0.5,
            }, 0)
        }

        root.addEventListener("mousemove", handleMouseMove)

        // Cleanup listener on unmount
        return () => {
            root.removeEventListener("mousemove", handleMouseMove)
        }
    }, { scope: componentRef })

    return (
        <div ref={componentRef} className={clsx("relative h-full w-full", className)}>
            <div className="avatar aspect-square overflow-hidden rounded-3xl border-2 border-slate-700 opacity-0">
                <PrismicNextImage
                    field={image}
                    className="avatar-image h-full w-full object-cover"
                    imgixParams={{ q: 90 }}
                    alt=""
                />
                <div className="highlight absolute inset-0 w-full scale-110 bg-gradient-to-tr from-transparent via-white to-transparent opacity-0 md:block">
                </div>
            </div>
        </div>
    )
}