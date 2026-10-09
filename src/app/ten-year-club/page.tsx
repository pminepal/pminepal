import Link from "next/link";
import { Award, Clock, Star, Users } from "lucide-react";

export default function TenYearClubPage() {
  const members = [
    {
      name: "Md. Mahabub al Rahaman",
      initials: "MMA",
      joined: "2016",
      years: "10",
    },
    {
      name: "Md. Mokerrobin Mannan, PMP",
      initials: "MMM",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Md. Anisur Rahman, PMP",
      initials: "MMA",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Mohammad Yasir Kamal, PMP",
      initials: "MMY",
      joined: "2016",
      years: "10",
    },
    {
      name: "Md. Solaiman Hossain, PMP",
      initials: "MSH",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Saiyeed Mashkur Al - Hakim, PMP",
      initials: "MSM",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Md Anisul Haque, PMP",
      initials: "MMA",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Shah Mohammad Ramim Ahsan, PMP",
      initials: "MSM",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Saiful Islam, PMP",
      initials: "MSI",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Kazi Saiful Hoque, PMP",
      initials: "MKS",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. A.B.M. Islam Mofakhkharul, PMP",
      initials: "MAI",
      joined: "2016",
      years: "10",
    },
    {
      name: "Mr. Amit Biswas, PMP",
      initials: "MAB",
      joined: "2015",
      years: "11",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-[#111111] font-sans selection:bg-[#4f17a8] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#4f17a8] text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Star className="w-8 h-8 text-yellow-400" />
          </div>
          <span className="text-PMIbd-light font-bold tracking-widest uppercase text-sm mb-4 block">
            The Highest Recognition
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6">
            Ten-Year Membership Club
          </h1>
          <p className="text-xl text-PMIbd-light/20 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 leading-relaxed">
            The highest recognition for sustained dedication — honouring PMI®
            Nepal Chapter members who have maintained an unbroken decade of
            membership, leadership, and professional commitment.
          </p>
        </div>
      </section>

      {/* Stats / Context */}
      <section className="py-16 border-b border-gray-200 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center animate-fade-in-up"
            style={{ animationDelay: "100ms" }}
          >
            <div className="p-6">
              <div className="text-4xl font-extrabold text-[#F37021] mb-2">
                12+
              </div>
              <div className="text-gray-600 font-medium">Founding Members</div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-extrabold text-[#F37021] mb-2">
                10+ Years
              </div>
              <div className="text-gray-600 font-medium">
                Of Unbroken Service
              </div>
            </div>
            <div className="p-6">
              <div className="text-4xl font-extrabold text-[#F37021] mb-2">
                Elite
              </div>
              <div className="text-gray-600 font-medium">Recognition Level</div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-20">
        <div
          className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up"
          style={{ animationDelay: "200ms" }}
        >
          <h2 className="text-3xl font-bold mb-6">A Decade of Excellence</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            The Ten-Year Membership Club is the most prestigious recognition
            within PMI® Nepal Chapter. These founding-era professionals have been
            with the chapter for a decade or more — shaping its culture, growing
            its community, and upholding the highest standards of project
            management excellence in Nepal. Their legacy is woven into the
            fabric of this chapter.
          </p>
        </div>
      </section>

      {/* Member Grid */}
      <section className="py-10 pb-24">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-2">
              Our Founding-Era Members
            </h2>
            <p className="text-gray-500">
              Members listed in order of their chapter join date
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {members.map((m, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 text-center shadow-sm border border-gray-100 hover:shadow-lg transition-shadow animate-fade-in-up"
                style={{
                  animationDelay: idx * 50 + "ms",
                  animationFillMode: "both",
                }}
              >
                <div className="w-20 h-20 bg-gradient-to-br from-[#4f17a8] to-[#004a7c] rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-2xl shadow-md">
                  {m.initials}
                </div>
                <div className="text-xs font-bold text-[#F37021] uppercase tracking-wider mb-2">
                  10-Year Member
                </div>
                <h3 className="text-lg font-bold mb-4 min-h-[56px] flex items-center justify-center">
                  {m.name}
                </h3>
                <div className="flex flex-col gap-2 text-sm text-gray-500 bg-gray-50 p-4 rounded-2xl">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span>Joined:</span>
                    <span className="font-bold text-gray-900">{m.joined}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span>Tenure:</span>
                    <span className="font-bold text-[#4f17a8]">
                      {m.years} Years
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white border-t border-gray-100 text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Become a Member of PMI® Nepal Chapter
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Sustain your professional journey with us. A decade of membership is
            a decade of impact.
          </p>
          <Link
            href="/why-join"
            className="inline-block bg-[#F37021] text-white px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-[#d35f18] transition-colors"
          >
            Get Involved
          </Link>
        </div>
      </section>
    </div>
  );
}
