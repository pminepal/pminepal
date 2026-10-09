import { prisma } from "@/lib/prisma";
import { Mic, Calendar, ArrowRight } from "lucide-react";
import { redirect } from "next/navigation";

export const revalidate = 60;
const BUILD_IN_PROGRESS = true;

export default async function SpeakerOpportunitiesPage() {
  if (BUILD_IN_PROGRESS) redirect("/404");

  /* Existing speaker opportunities page preserved for future activation. */
  const speakers = await prisma.speakerOpportunity.findMany({
    where: { status: "OPEN" },
    orderBy: { date: "asc" },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#F37021] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mic className="w-8 h-8 text-white" />
          </div>
          <span className="text-PMIbd-light font-bold tracking-widest uppercase text-sm mb-4 block">
            Events
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Speaker Opportunities
          </h1>
          <p className="text-xl leading-relaxed mb-8 text-center ">
            Share your expertise, insights, and experiences with the project
            management community. Explore current calls for speakers.
          </p>
        </div>
      </section>

      {/* Opportunities List */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-12 text-center">
            Call for Speakers
          </h2>

          {speakers.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-xl text-gray-500 font-medium text-center ">
                There are currently no open calls for speakers. Please check
                back later.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {speakers.map((opportunity, i) => {
                const gradients = [
                  {
                    bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white",
                    eventBg: "bg-white/10 border-transparent",
                    eventTitle: "text-white",
                    eventDate: "text-white/70",
                    badge: "bg-white/20 text-white",
                    title: "text-white",
                    desc: "text-white/80",
                    btn: "text-[#c084fc]",
                  },
                  {
                    bg: "bg-[#f8f5f0] text-[#111111]",
                    eventBg: "bg-white border-gray-200",
                    eventTitle: "text-[#4f17a8]",
                    eventDate: "text-gray-500",
                    badge: "bg-[#F37021]/10 text-[#F37021]",
                    title: "text-[#111111]",
                    desc: "text-gray-600",
                    btn: "text-[#4f17a8]",
                  },
                  {
                    bg: "bg-[linear-gradient(135deg,#05c0e1_0%,#014552_100%)] text-white",
                    eventBg: "bg-white/10 border-transparent",
                    eventTitle: "text-white",
                    eventDate: "text-white/70",
                    badge: "bg-white/20 text-white",
                    title: "text-white",
                    desc: "text-white/80",
                    btn: "text-white",
                  },
                ];
                const theme = gradients[i % gradients.length];
                return (
                  <div
                    key={opportunity.id}
                    className={`${theme.bg} rounded-3xl p-8 shadow-md hover:shadow-xl border-none transition-all duration-300 animate-fade-in-up flex flex-col md:flex-row gap-8`}
                    style={{
                      animationDelay: `${i * 100}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    {/* Left Side: Event Info */}
                    <div
                      className={`md:w-1/3 flex flex-col justify-center items-center text-center p-6 rounded-2xl border ${theme.eventBg}`}
                    >
                      <div
                        className={`font-extrabold text-lg mb-2 ${theme.eventTitle}`}
                      >
                        {opportunity.eventName}
                      </div>
                      {opportunity.date && (
                        <div
                          className={`flex items-center justify-center gap-2 font-medium ${theme.eventDate}`}
                        >
                          <Calendar className="w-4 h-4" />
                          {new Date(opportunity.date).toLocaleDateString()}
                        </div>
                      )}
                    </div>

                    {/* Right Side: Opportunity Info */}
                    <div className="md:w-2/3 flex flex-col justify-center">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <h3
                          className={`text-2xl font-bold leading-tight ${theme.title}`}
                        >
                          {opportunity.title}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1.5 font-bold text-xs px-3 py-1 rounded-full uppercase tracking-wide whitespace-nowrap ${theme.badge}`}
                        >
                          Accepting Papers
                        </span>
                      </div>
                      <p
                        className={`leading-relaxed text-lg mb-6 ${theme.desc}`}
                      >
                        {opportunity.description}
                      </p>
                      <div className="mt-auto">
                        <button
                          className={`font-bold flex items-center gap-2 hover:gap-3 transition-all hover:underline ${theme.btn}`}
                        >
                          Submit Proposal <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
