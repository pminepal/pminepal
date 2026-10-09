import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Newspaper } from "lucide-react";
import { notFound, redirect } from "next/navigation";

const BUILD_IN_PROGRESS = true;

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (BUILD_IN_PROGRESS) redirect("/404");

  // Production-ready article implementation. Set BUILD_IN_PROGRESS to false to activate.
  const articles = await prisma.news.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: "desc" },
  });
  const article = articles.find((item) => slugify(item.title) === slug);
  if (!article) notFound();
  return (
    <main className="min-h-screen bg-white px-4 py-16 sm:px-6 lg:px-8">
      <article className="mx-auto max-w-4xl">
        <Link
          href="/news"
          className="mb-8 inline-flex items-center gap-2 font-bold text-[#005E9E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to news
        </Link>
        {article.imageUrl ? (
          <img
            src={article.imageUrl}
            alt={article.title}
            className="mb-10 aspect-[16/7] w-full rounded-3xl object-cover"
          />
        ) : (
          <div className="mb-10 flex aspect-[16/7] items-center justify-center rounded-3xl bg-[#00284a] text-white">
            <Newspaper className="h-16 w-16 opacity-40" />
          </div>
        )}
        <p className="text-sm font-bold uppercase tracking-widest text-[#F37021]">
          {new Date(article.publishedAt).toLocaleDateString()}
        </p>
        <h1 className="mt-4 text-4xl font-extrabold text-[#111111] sm:text-5xl">
          {article.title}
        </h1>
        <div
          className="prose prose-lg mt-8 max-w-none"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />
      </article>
    </main>
  );
}
