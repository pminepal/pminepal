import Link from "next/link";
import { Award } from "lucide-react";

export default function PastPresidentsPage() {
  const presidents = [
    {
      name: "Annesha Ahmed, PMP",
      term: "2020 - 2023",
      role: "President",
      desc: "A seasoned business and project management professional with over 18 years of experience in business development, strategic planning, project management, marketing, business research, and consultancy across the ITES and power generation sectors.",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Shamima Begum, PMP",
      term: "2020",
      role: "President",
      desc: "A highly respected project, strategy, and transformation management professional with more than 16 years of experience leading large-scale initiatives across diverse industries. With a proven track record of delivering projects exceeding USD 1 billion in value.",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Mohammad Zahirul Islam, PMP",
      term: "2018 - 2019",
      role: "President",
      desc: "A seasoned technology and project management leader with more than 20 years of experience delivering strategic initiatives across the utility, telecommunications, banking, and apparel industries.",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "Md. Mosta Gausul Hoque, PMP",
      term: "2017 - 2018",
      role: "President",
      desc: "A seasoned public sector professional and Project Management Professional (PMP) with over 26 years of experience in civil service, project leadership, public financial management, and capacity development.",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop",
    },
    {
      name: "S M Altaf Hossain",
      term: "2013 - 2016",
      role: "Founding President",
      desc: "More than 3 decades of business & professional experiences, established and run the 1st ISP (Dialup) during early 90s, and having expertise in the field of ICT, Telecommunication, Project Management and Consultancy Services.",
      img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-[#111111] font-sans selection:bg-[#F37021] selection:text-white">
      {/* Header */}
      <section className="pt-24 pb-16 bg-white border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-[#4f17a8]/5 rounded-full flex items-center justify-center mb-6">
            <Award className="w-8 h-8 text-[#4f17a8]" />
          </div>
          <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
            Chapter Leadership Legacy
          </span>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 text-[#4f17a8]">
            Past Presidents
          </h1>
          <p className="text-xl text-gray-600 w-full leading-relaxed">
            Honouring the visionary leaders who have served as President of PMI®
            Nepal Chapter since its founding — each building on the last to
            drive project management excellence across Nepal.
          </p>
        </div>
      </section>

      {/* List */}
      <section className="py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">
              Presidents of PMI® Nepal Chapter
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Since our founding, each President has shaped the chapters growth,
              culture, and impact. We are grateful for their leadership,
              dedication, and tireless service to the project management
              community in Nepal.
            </p>
          </div>

          <div className="space-y-12">
            {presidents.map((p, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row gap-10 items-center animate-fade-in-up"
                style={{
                  animationDelay: idx * 100 + "ms",
                  animationFillMode: "both",
                }}
              >
                <div className="w-48 h-48 flex-shrink-0 rounded-full overflow-hidden shadow-md">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 text-center md:text-left">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#4f17a8]/10 text-[#4f17a8] font-bold text-sm mb-4">
                    {p.term} {p.role}
                  </span>
                  <h3 className="text-3xl font-bold mb-4">{p.name}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Become a Member of PMI® Nepal Chapter
          </h2>
          <p className="text-xl mb-8 leading-relaxed">
            Join the leading project management community in Nepal. Access
            exclusive events, resources, and grow your career.
          </p>
          <Link
            href="/why-join"
            className="inline-block bg-white text-[#4f17a8] px-8 py-4 rounded-xl font-bold shadow-lg hover:bg-gray-50 transition-colors"
          >
            Get Involved
          </Link>
        </div>
      </section>
    </div>
  );
}
