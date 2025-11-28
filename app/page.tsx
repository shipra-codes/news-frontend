import Navbar from "./components/Navbar";
import HeroCarousel from "./components/HeroCarousel";
import BreakingNews from "./components/BreakingNews";
import Footer from "./components/Footer";
import { articles } from "../data/articles";
import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "News Clone - Latest News & Headlines",
  description:
    "Breaking news, top headlines, campus stories, city life and lifestyle articles built as a Next.js news front page.",
  keywords:
    "news, headlines, city, campus, lifestyle, latest news, next.js project",
};

export default function Home() {
  // pehle 3 ko featured man lete hain
  const featuredArticles = articles.slice(0, 3);
  const otherArticles = articles.slice(3);
  const trendingArticles = articles.slice(0, 3);

  return (
    <>
      <Navbar />
      <BreakingNews />

      {featuredArticles.length > 0 && (
        <HeroCarousel articles={featuredArticles} />
      )}

      <main className="max-w-5xl mx-auto p-4">
        {/* 2-column layout: Left news, Right trending */}
        <div className="flex flex-col md:flex-row gap-6">
          {/* LEFT: Latest News */}
          <section className="flex-1">
            <h1 className="text-2xl font-bold mb-2">
              Daily Bulletin – Top Stories
            </h1>
            <p className="mb-4">
              This is a simple news front page developed by me as part of my
              assignment, using Next.js and Tailwind CSS. The articles are based
              on real-life themes like city life, education and lifestyle.
            </p>

            <h2
              id="latest-news"
              className="text-xl font-semibold mb-3"
            >
              Latest News
            </h2>

            {otherArticles.length === 0 ? (
              <p className="text-gray-600 text-sm italic py-6">
                No additional news available right now. Please check back later.
              </p>
            ) : (
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {otherArticles.map((item) => (
                  <li
                    key={item.id}
                    className="flex gap-3 border rounded-md p-3 hover:shadow transition-shadow"
                  >
                    {/* Image */}
                    <div className="flex-shrink-0">
                      <Image
                        src={item.imageUrl ?? "/images/placeholder.jpg"}
                        alt={item.title}
                        width={120}
                        height={80}
                        className="rounded object-cover w-32 h-20"
                      />
                    </div>

                    {/* Text */}
                    <div className="flex-1">
                      <Link
                        href={`/news/${item.slug}`}
                        className="text-[15px] font-semibold text-blue-800 hover:underline"
                      >
                        {item.title}
                      </Link>

                      <p className="text-xs text-gray-600">
                        {item.category} • {item.date}
                      </p>

                      <p className="text-sm text-gray-700 mt-1">
                        {item.summary}
                      </p>

                      <Link
                        href={`/news/${item.slug}`}
                        className="text-xs font-bold text-red-700 hover:underline"
                      >
                        Read more →
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* RIGHT: Trending Sidebar */}
          <aside
            id="trending"
            className="w-full md:w-64 md:border-l md:pl-4"
          >
            <h3 className="text-lg font-semibold mb-3">Trending</h3>

            {trendingArticles.length === 0 ? (
              <p className="text-gray-600 text-sm">No trending articles.</p>
            ) : (
              <ol className="space-y-3 text-sm">
                {trendingArticles.map((item, index) => (
                  <li key={item.id} className="border-b pb-2 last:border-b-0">
                    <div className="flex items-start gap-2">
                      <span className="mt-0.5 text-xs font-bold text-red-700">
                        #{index + 1}
                      </span>
                      <div>
                        <Link
                          href={`/news/${item.slug}`}
                          className="font-semibold hover:underline"
                        >
                          {item.title}
                        </Link>
                        <p className="text-[11px] text-gray-500">
                          {item.category} • {item.date}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </aside>
        </div>
      </main>

      <Footer />
    </>
  );
}
