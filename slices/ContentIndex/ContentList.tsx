"use client"

import { useGSAP } from '@gsap/react';
import { asImageSrc, Content, isFilled } from '@prismicio/client';
import gsap from 'gsap';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);

type ContentListProps = {
  items: Content.BlogPostDocument[] | Content.ProjectDocument[];
  contentType: Content.ContentIndexSlice["primary"]["content_type"];
  viewMoreText: Content.ContentIndexSlice["primary"]["view_more_text"];
  fallbackItemImage: Content.ContentIndexSlice["primary"]["fallback_item_image"];
}

export default function ContentList({ items, contentType, viewMoreText = "Read more", fallbackItemImage }: ContentListProps) {
  const componentRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<Array<HTMLDivElement | null>>([null, null]);
  const activeImageRef = useRef(0);
  const activeImageUrlRef = useRef<string | null>(null);
  const lastMouseX = useRef<number | null>(null);
  const currentItemRef = useRef<number | null>(null);
  const itemsRef = useRef<Array<HTMLElement | null>>([]);
  const [currentItem, setCurrentItem] = useState<number | null>(null);

  const contentImages = items.map((item) => {
    const image = isFilled.image(item.data.hover_image) ? item.data.hover_image : fallbackItemImage;
    return asImageSrc(image, { fit: "crop", w: 220, h: 320, exp: -10 });
  });

  const urlPrefix = contentType === "Blog" ? "/blog-post/" : "/project/";

  const getRevealPosition = (clientX: number, clientY: number) => ({
    x: gsap.utils.clamp(0, Math.max(0, window.innerWidth - 220), clientX - 110),
    y: gsap.utils.clamp(0, Math.max(0, window.innerHeight - 320), clientY - 160),
  });

  const showImage = (url: string | null | undefined) => {
    const [first, second] = imageRefs.current;
    if (!first || !second || !url || url === activeImageUrlRef.current) return;

    gsap.killTweensOf([first, second]);
    const outgoing = imageRefs.current[activeImageRef.current];
    const incomingIndex = 1 - activeImageRef.current;
    const incoming = imageRefs.current[incomingIndex];
    if (!outgoing || !incoming) return;

    if (activeImageUrlRef.current === null) {
      gsap.set(incoming, { backgroundImage: `url("${url}")`, opacity: 1, zIndex: 1 });
    } else {
      // Finish an interrupted crossfade before starting the next one.
      gsap.set(outgoing, { opacity: 1, zIndex: 0 });
      gsap.set(incoming, { backgroundImage: `url("${url}")`, opacity: 0, zIndex: 1 });
      gsap.to(incoming, { opacity: 1, duration: 0.35, ease: "power2.out" });
    }

    activeImageRef.current = incomingIndex;
    activeImageUrlRef.current = url;
  };





  useGSAP(() => {

    itemsRef.current.forEach((item) => {
      gsap.fromTo(item,
        {opacity: 0, y:20},
        {
          opacity: 1,
          y:0,
           duration: 1.3,
            ease: "elastic.out(1,0.7)",
            stagger: 0.2,
            scrollTrigger: {
              trigger: item,
              start: "top bottom-=100px",
              end: "bottom center",
              toggleActions: "play none none none",
            }
        }
      )
    }
  )

  }, {scope: componentRef})


  useGSAP(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (currentItemRef.current === null || !revealRef.current) return;

      const previousX = lastMouseX.current;
      const speed = previousX === null ? 0 : Math.abs(event.clientX - previousX);
      const direction = previousX !== null && event.clientX < previousX ? -1 : 1;

      gsap.to(revealRef.current, {
        ...getRevealPosition(event.clientX, event.clientY),
        rotation: gsap.utils.clamp(-12, 12, speed * direction),
        ease: "back.out(4)",
        duration: 1.3,
        overwrite: "auto",
      });

      lastMouseX.current = event.clientX;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, { scope: componentRef });


  useEffect(()  => {
    contentImages.forEach((url) => {
      if(!url) return;
      const img = new Image();
      img.src = url;
    });
  }, [contentImages]);

  return (
    <div ref={componentRef}>
      <ul
        className="grid border-b border-b-slate-100"
        onMouseLeave={() => {
          currentItemRef.current = null;
          setCurrentItem(null);
          lastMouseX.current = null;
          if (revealRef.current) gsap.killTweensOf(revealRef.current);
        }}
      >
        {items.map((item, index) => (
          isFilled.keyText(item.data.title) && (
            <li
              key={item.id}
              ref={(el) => {itemsRef.current[index] = el}}
              className="list-item"
              onMouseEnter={(event) => {
                if (lastMouseX.current === null && revealRef.current) {
                  gsap.set(revealRef.current, {
                    ...getRevealPosition(event.clientX, event.clientY),
                    rotation: 0,
                  });
                  lastMouseX.current = event.clientX;
                }
                currentItemRef.current = index;
                showImage(contentImages[index]);
                setCurrentItem(index);
              }}
            >
              <Link
                href={urlPrefix + item.uid}
                className="flex flex-col justify-between border-t border-t-slate-100 py-10 text-slate-200 md:flex-row"
                aria-label={`Read more about ${item.data.title}`}
              >
                <div className="flex flex-col">
                  <span className="text-3xl font-bold">{item.data.title}</span>
                  <div className="flex gap-3 text-lg font-bold text-orange-400">
                    {item.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
                <span className="ml-auto flex items-center gap-2 text-xl font-medium md:ml-0">
                  {viewMoreText} <i className="pi pi-arrow-up-right" />
                </span>
              </Link>
            </li>
          )
        ))}
      </ul>

      <div
        ref={revealRef}
        aria-hidden="true"
        className="hover-reveal pointer-events-none fixed left-0 top-0 z-50 h-[320px] w-[220px] overflow-hidden rounded-lg transition-opacity duration-300"
        style={{
          opacity: currentItem !== null && contentImages[currentItem] ? 1 : 0,
        }}
      >
        {[0, 1].map((layer) => (
          <div
            key={layer}
            ref={(el) => { imageRefs.current[layer] = el; }}
            className="absolute inset-0 bg-cover bg-center"
            style={{ opacity: 0 }}
          />
        ))}
      </div>
    </div>
  );
}