"use client";

import { useEffect, useState } from "react";
import HeroSection from "./HeroSection";

type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  imageUrl: string | null;
};

type HeroCarouselProps = {
  articles: Article[];
};

export default function HeroCarousel({ articles }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);

  const total = articles.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5000); // 5 sec
    return () => clearInterval(timer);
  }, [total]);

  if (total === 0) return null;

  const goPrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  return (
    <div className="relative">
      {/* Current hero slide */}
      <HeroSection article={articles[index]} />

      {/* Controls (only if more than 1) */}
      {total > 1 && (
        <div className="pointer-events-none absolute inset-0 flex items-end justify-center pb-4">
          <div className="pointer-events-auto flex items-center gap-2 bg-black/40 px-3 py-1 rounded-full text-xs text-white">
            <button
              onClick={goPrev}
              className="px-2 py-0.5 rounded-full hover:bg-white/20"
            >
              ‹
            </button>
            <span>
              {index + 1} / {total}
            </span>
            <button
              onClick={goNext}
              className="px-2 py-0.5 rounded-full hover:bg-white/20"
            >
              ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
