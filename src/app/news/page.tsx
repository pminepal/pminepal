import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Newspaper, Calendar, ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";

export const revalidate = 60; // Revalidate every 60 seconds
const BUILD_IN_PROGRESS = true;

function plainText(value: string) {
  return value.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").trim();
}

function newsSlug(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default async function NewsPage() {
  if (BUILD_IN_PROGRESS) redirect("/404");

  /* Existing news page preserved for future activation. */
  const news = await prisma.news.findMany({
    where: { isPublished: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#F37021] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Newspaper className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Latest News & Updates
          </h1>
          <p className="text-xl text-white/80 text-center leading-relaxed mb-8">
            Stay informed about chapter announcements, project management
            trends, and upcoming initiatives in Nepal.
          </p>
        </div>
      </section>

      {/* News Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {news.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-xl text-center text-gray-500 font-medium">
                No news articles published yet. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {news.map((item, i) => {
                const gradients = [
                  {
                    bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white",
                    imgPlaceholder: "bg-white/5",
                    iconColor: "text-white/20",
                    dateText: "text-white/70",
                    titleHover: "group-hover:text-[#c084fc]",
                    textBody: "text-white/80",
                    link: "text-[#F37021]",
                  },
                  {
                    bg: "bg-[#f8f5f0] text-[#111111]",
                    imgPlaceholder: "bg-[#4f17a8]/5",
                    iconColor: "text-[#4f17a8]/20",
                    dateText: "text-gray-500",
                    titleHover: "group-hover:text-[#4f17a8]",
                    textBody: "text-gray-600",
                    link: "text-[#F37021]",
                  },
                  {
                    bg: "bg-[linear-gradient(135deg,#05c0e1_0%,#014552_100%)] text-white",
                    imgPlaceholder: "bg-white/5",
                    iconColor: "text-white/20",
                    dateText: "text-white/70",
                    titleHover: "group-hover:text-[#38bef4]",
                    textBody: "text-white/80",
                    link: "text-[#ffc107]",
                  },
                ];
                const theme = gradients[i % gradients.length];
                return (
                  <article
                    key={item.id}
                    className={`${theme.bg} rounded-3xl overflow-hidden shadow-sm border-none flex flex-col group hover:shadow-lg transition-all duration-300 animate-fade-in-up`}
                    style={{
                      animationDelay: `${(i % 3) * 100}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    <div className="aspect-video bg-black/10 relative overflow-hidden">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className={`w-full h-full flex items-center justify-center ${theme.imgPlaceholder}`}
                        >
                          <Newspaper
                            className={`w-12 h-12 ${theme.iconColor}`}
                          />
                        </div>
                      )}
                    </div>
                    <div className="p-8 flex-1 flex flex-col">
                      <div
                        className={`flex items-center gap-2 text-sm font-medium mb-4 ${theme.dateText}`}
                      >
                        <Calendar className="w-4 h-4" />
                        {new Date(item.publishedAt).toLocaleDateString()}
                      </div>
                      <h3
                        className={`text-xl font-bold mb-4 line-clamp-2 transition-colors ${theme.titleHover}`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`leading-relaxed line-clamp-3 mb-6 flex-1 ${theme.textBody}`}
                      >
                        {plainText(item.content)}
                      </p>
                      <Link
                        href={`/news/${newsSlug(item.title)}`}
                        className={`inline-flex items-center gap-2 font-bold hover:gap-3 transition-all mt-auto ${theme.link}`}
                      >
                        Read Full Story <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
