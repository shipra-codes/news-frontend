"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { articles } from "../../data/articles";

const categories = ["All", ...new Set(articles.map((a) => a.category))];

export default function BreakingNews() {
  const [index, setIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isPaused, setIsPaused] = useState(false);

  const filteredArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Jab category change ho to first item se start
  useEffect(() => {
    setIndex(0);
  }, [selectedCategory]);

  // Auto-slide logic
  useEffect(() => {
    if (filteredArticles.length === 0 || isPaused) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % filteredArticles.length);
    }, 3000);

    return () => clearInterval(timer);
  }, [filteredArticles.length, isPaused]);

  if (filteredArticles.length === 0) {
    return null;
  }

  const current = filteredArticles[index];

  const handlePrev = () => {
    setIndex((prev) =>
      prev === 0 ? filteredArticles.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % filteredArticles.length);
  };

  return (
    <div className="bg-red-600 text-white text-xs md:text-sm">
      <div className="max-w-5xl mx-auto px-4 py-2 flex flex-col gap-1">
        {/* Upper row: text + controls */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <span className="bg-white text-red-600 px-2 py-1 rounded text-[10px] md:text-xs font-bold">
              Breaking
            </span>
            <Link
              href={`/news/${current.slug}`}
              className="hover:underline line-clamp-1"
            >
              {current.title}
            </Link>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handlePrev}
              className="border border-white/40 rounded px-1 py-0.5 text-[10px] md:text-xs hover:bg-white hover:text-red-600"
            >
              ‹
            </button>
            <button
              onClick={() => setIsPaused((p) => !p)}
              className="border border-white/40 rounded px-1 py-0.5 text-[10px] md:text-xs hover:bg-white hover:text-red-600"
            >
              {isPaused ? "▶" : "⏸"}
            </button>
            <button
              onClick={handleNext}
              className="border border-white/40 rounded px-1 py-0.5 text-[10px] md:text-xs hover:bg-white hover:text-red-600"
            >
              ›
            </button>
          </div>
        </div>

        {/* Lower row: categories */}
        <div className="flex flex-wrap gap-2 mt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-[10px] md:text-xs px-2 py-0.5 rounded-full border ${
                selectedCategory === cat
                  ? "bg-white text-red-600 border-white"
                  : "border-white/60 text-white/90 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
