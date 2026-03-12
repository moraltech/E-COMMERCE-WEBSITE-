"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = {
  title: string;
  subtitle: string;
  ctaText: string;
  ctaUrl: string;
  image: string;
};

type HeroSliderProps = {
  slides: Slide[];
};

export function HeroSlider({ slides }: HeroSliderProps) {
  const safeSlides = slides.length
    ? slides
    : [
        {
          title: "ANISA New Season Edit",
          subtitle: "Fashion-forward styles for every moment",
          ctaText: "Shop Now",
          ctaUrl: "/shop",
          image:
            "https://images.unsplash.com/photo-1464863979621-258859e62245?q=80&w=1800&auto=format&fit=crop",
        },
      ];

  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % safeSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [safeSlides.length]);

  const active = safeSlides[index];

  return (
    <section className="relative overflow-hidden rounded-md">
      <div className="relative h-[420px] w-full md:h-[560px]">
        <Image src={active.image} alt={active.title} fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />
        <div className="absolute left-6 top-1/2 max-w-lg -translate-y-1/2 text-white md:left-14">
          <p className="text-xs uppercase tracking-[0.35em] text-gray-200">ANISA Fashion Boutique</p>
          <h1 className="mt-4 text-3xl font-semibold md:text-5xl">{active.title}</h1>
          <p className="mt-4 text-sm text-gray-200 md:text-base">{active.subtitle}</p>
          <Link href={active.ctaUrl} className="mt-6 inline-flex rounded-md bg-white px-6 py-3 text-sm font-semibold text-black">
            {active.ctaText}
          </Link>
        </div>
      </div>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {safeSlides.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2.5 w-2.5 rounded-full ${i === index ? "bg-white" : "bg-white/50"}`}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  );
}
