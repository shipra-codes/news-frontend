import Link from "next/link";
import Image from "next/image";

type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  date: string;
  imageUrl: string | null;
};

type HeroSectionProps = {
  article: Article;
};

export default function HeroSection({ article }: HeroSectionProps) {
  return (
    <section className="relative bg-gray-900 text-white mb-6">
      {/* Background Image */}
      <div className="w-full h-64 md:h-96 relative">
        <Image
          src={article.imageUrl ?? "/images/placeholder.jpg"}
          alt={article.title}
          fill
          className="object-cover opacity-70"
          priority
        />
      </div>

      {/* Text overlay */}
      <div className="absolute inset-0 flex items-end">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <span className="bg-red-600 text-xs font-semibold px-2 py-1 rounded">
            {article.category}
          </span>

          <h1 className="text-2xl md:text-4xl font-bold mt-2 drop-shadow-lg">
            {article.title}
          </h1>

          <p className="text-sm md:text-base mt-2 max-w-2xl drop-shadow">
            {article.summary}
          </p>

          <Link
            href={`/news/${article.slug}`}
            className="inline-block mt-3 text-sm font-semibold bg-white text-red-600 px-4 py-2 rounded hover:bg-red-100"
          >
            Read Full Story →
          </Link>
        </div>
      </div>
    </section>
  );
}
