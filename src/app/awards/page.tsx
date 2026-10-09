import Link from "next/link";
import { Award, Trophy, Star } from "lucide-react";

export default function AwardsPage() {
  const awards = [
    {
      year: "2025",
      title: "APACLIM2025 PMI® Cultural Award – Together We Can",
      subtitle: "Award of Recognition",
      desc: "Celebrating Excellence at #APACLIM2025! The Awards & Recognition session at the Leadership Institute Meeting was a grand tribute to the incredible impact of our global PMI® community! Our Culture Values Awards: Together We Can – Nepal. This award was only possible for the tremendous support of our Members, Volunteers and Board of Directors.",
      img: "https://images.unsplash.com/photo-1561489413-985b06da5bee?q=80&w=800&auto=format&fit=crop",
    },
    {
      year: "2024",
      title: "PMI® Taipei Taiwan Chapter Certificate of Appreciation",
      subtitle: "Special Award · PMI® AP/SA LIM",
      desc: "We are excited to announce that on July 25th, the PMI® Nepal Chapter was honored by the PMI® Taipei Taiwan Chapter with a Certificate of Appreciation at the PMI® AP/SA LIM 2024 reception dinner. This prestigious award celebrates our outstanding collaboration and remarkable initiatives.",
      img: "https://images.unsplash.com/photo-1578574577315-3fbeb0cecdc2?q=80&w=800&auto=format&fit=crop",
    },
    {
      year: "2024",
      title: "High-Performing Chapter First Runner-up",
      subtitle: "Award of Recognition · PMI® South Asia",
      desc: "We are honoured to receive this prestigious recognition from PMI® South Asia. This award acknowledges our exceptional leadership, dedication, and outstanding performance, making a significant impact in the region. Together, we continue to elevate project management excellence in Nepal and beyond!",
      img: "https://images.unsplash.com/photo-1513128034602-7814ccaddd4e?q=80&w=800&auto=format&fit=crop",
    },
    {
      year: "2023",
      title: "Together We Can Nepal Chapter",
      subtitle: "Special Award · PMI® South Asia Conference",
      desc: "Nepal Chapter was awarded the Together We Can recognition by PMI® South Asia at the PMI® South Asia Conference 2023, in recognition and celebration of the remarkable hard work in extraordinary times.",
      img: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-white border-b border-gray-100 text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-yellow-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-8 h-8 text-yellow-500" />
          </div>
          <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
            Recognition & Honours
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-[#4f17a8]">
            Chapter Awards & Achievements
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Recognised by PMI® for exceptional leadership, dedication, and
            outstanding contribution to project management excellence across
            Nepal and the region.
          </p>
        </div>
      </section>

      {/* Awards List */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {awards.map((award, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-8 items-start animate-fade-in-up"
              style={{
                animationDelay: i * 100 + "ms",
                animationFillMode: "both",
              }}
            >
              <div className="w-full md:w-1/3 aspect-[4/3] rounded-2xl overflow-hidden shadow-md flex-shrink-0">
                <img
                  src={award.img}
                  alt={award.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="bg-[#4f17a8] text-white font-bold px-3 py-1 rounded-full text-sm">
                    {award.year}
                  </span>
                  <span className="text-[#F37021] font-bold text-sm tracking-wide uppercase">
                    {award.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 leading-tight">
                  {award.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {award.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#4f17a8] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Award className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Be part of an award-winning chapter
          </h2>
          <p className="text-xl text-PMIbd-light/40 mb-8 leading-relaxed">
            Join the PMI® Nepal Chapter and contribute to a community recognised
            for excellence, leadership, and outstanding impact across the
            region.
          </p>
          <Link
            href="/why-join"
            className="inline-block bg-[#F37021] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-[#d35f18] transition-colors"
          >
            Join Now
          </Link>
        </div>
      </section>
    </div>
  );
}
