import Image from "next/image";
import Navbar from "../../components/Navbar";
import { articles } from "../../../data/articles";
import Footer from "../../components/Footer";
import BreakingNews from "../../components/BreakingNews";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};
export async function generateMetadata({ params }: any) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return {
      title: "Article Not Found - News Clone",
      description: "Requested news article could not be found.",
    };
  }

  return {
    title: `${article.title} - News Clone`,
    description: article.summary,
  };
}
export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;

  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    return (
      <>
        <Navbar />
        <BreakingNews />
        <main className="max-w-3xl mx-auto p-4">
          <h1 className="text-2xl font-bold mb-2">Article not found</h1>
          <p>Requested article slug: {slug}</p>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="max-w-3xl mx-auto p-4">
        {/* Image top pe */}
        <div className="mb-4">
          <Image
            src={article.imageUrl ?? "/images/placeholder.jpg"}
            alt={article.title}
            width={800}
            height={400}
            className="w-full h-64 md:h-80 object-cover rounded"
          />
        </div>

        <h1 className="text-3xl font-bold mb-2">{article.title}</h1>

        <p className="text-sm text-gray-600 mb-4">
          {article.date} • {article.category}
        </p>

        <p className="text-base text-gray-800 leading-relaxed">
          {article.content}
        </p>
      </main>
    </>
  );
}
