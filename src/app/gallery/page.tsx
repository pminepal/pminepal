import { Camera, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

function youtubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes("youtu.be")
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get("v") || parsed.pathname.split("/").pop();
    return id ? `https://www.youtube.com/embed/${id}` : null;
  } catch { return null; }
}

export default async function GalleryPage() {
  const images = await prisma.galleryImage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#F37021]/20 to-transparent rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-[#00284a]/30 to-transparent rounded-full blur-3xl opacity-50 translate-y-1/2 -translate-x-1/4"></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8 relative z-10 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
            <Camera className="w-8 h-8 text-[#F37021]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">
            Media Gallery
          </h1>
          <p className="text-xl text-white/80 text-center leading-relaxed max-w-2xl mx-auto">
            Explore photos from our past events, workshops, networking sessions,
            and community gatherings.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-extrabold text-[#111111]">
                Latest Photos
              </h2>
              <p className="mt-2 text-center text-gray-600">
                Relive the moments from our chapter activities.
              </p>
            </div>
          </div>

          {images.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <ImageIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-500 text-center">
                There are currently no media
              </h3>
              <p className="text-gray-400 mt-2 text-center">
                Check back later for photos from our upcoming events!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="group rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col"
                >
                  <div className="relative h-64 overflow-hidden">
                    <div className="absolute inset-0 bg-[#4f17a8]/10 group-hover:bg-transparent transition-colors pointer-events-none z-10 mix-blend-overlay"></div>
                    {youtubeEmbedUrl(image.url) ? (
                      <iframe src={youtubeEmbedUrl(image.url)!} title={image.caption || "YouTube video"} className="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                    ) : <Image width={800} height={600} src={image.url} alt={image.caption || "Gallery Image"} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />}
                  </div>

                  {image.caption && (
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-[#111111] leading-snug group-hover:text-[#4f17a8] transition-colors line-clamp-2 text-center">
                        {image.caption}
                      </h3>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Have photos from our events?
          </h2>
          <p className="text-xl text-center text-white/80 mb-10 leading-relaxed max-w-2xl mx-auto">
            We love seeing the chapter through your eyes! Share your moments
            with us to be featured in our community gallery.
          </p>
          <a
            href="mailto:info@pminepalchapter.org"
            className="inline-flex items-center justify-center bg-white text-[#4f17a8] px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition-colors"
          >
            Submit Your Photos
          </a>
        </div>
      </section>
    </div>
  );
}
