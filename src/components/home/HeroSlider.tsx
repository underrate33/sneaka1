"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslation } from "@/lib/useTranslation";
import { TranslationKey } from "@/lib/translations";

interface Slide {
  title: string;
  subtitleKey: TranslationKey;
  image: string;
  href: string;
}

const SLIDES: Slide[] = [
  { title: "SPRING SUMMER 2026", subtitleKey: "newCollection", image: "/images/brander.png", href: "/products?sort=new" },
  { title: "COLLAB DROP", subtitleKey: "limitedEdition", image: "/images/brand1.png", href: "/products?tag=collab" },
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const { t } = useTranslation();

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[index];

  return (
    <section className="relative h-screen w-full overflow-hidden bg-ink">
      {SLIDES.map((s, i) => (
        <Image
          key={s.image}
          src={s.image}
          alt={s.title}
          fill
          priority={i === 0}
          className={`object-cover animate-hero-zoom transition-opacity duration-1000 ease-in-out ${
            i === index ? "opacity-80" : "opacity-0"
          }`}
        />
      ))}
      <div key={index} className="absolute inset-0 flex flex-col items-start justify-end p-10 text-paper animate-fade-in">
        <p className="text-sm tracking-widest uppercase mb-2">{t(slide.subtitleKey)}</p>
        <h1 className="font-display text-4xl md:text-6xl mb-6">{slide.title}</h1>
        <Link href={slide.href} className="bg-accent text-white px-6 py-3 text-sm uppercase tracking-wide">
          {t("shopNow")}
        </Link>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-7 bg-white" : "w-2 bg-white/50"
            }`}
            aria-label={`${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
