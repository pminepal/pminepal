import { prisma } from "@/lib/prisma";
import { Handshake, CheckCircle2, Building2 } from "lucide-react";
import { redirect } from "next/navigation";

export const revalidate = 60;
const BUILD_IN_PROGRESS = true;

export default async function SponsorshipPage() {
  if (BUILD_IN_PROGRESS) redirect("/404");

  /* Existing sponsorship page preserved for future activation. */
  const packages = await prisma.sponsorshipPackage.findMany({
    orderBy: { price: "desc" }, // Usually most expensive first (Platinum -> Gold -> Silver)
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[#4f17a8] text-white border-b border-[#004a7c] text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Handshake className="w-8 h-8 text-white" />
          </div>
          <span className="text-PMIbd-light font-bold tracking-widest uppercase text-sm mb-4 block">
            Corporate Partnerships
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Sponsorship Opportunities
          </h1>
          <p className="text-xl text-center text-PMIbd-light/20 leading-relaxed mb-8">
            Partner with PMI® Nepal Chapter to elevate your brand, showcase your
            commitment to excellence, and connect with top project management
            professionals.
          </p>
          <button className="bg-[#F37021] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#d35f18] transition-colors shadow-lg">
            Download Sponsorship Prospectus
          </button>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold mb-4">Available Packages</h2>
            <p className="text-xl text-gray-600">
              Choose the level of engagement that aligns with your corporate
              goals.
            </p>
          </div>

          {packages.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-center text-xl text-gray-500 font-medium">
                Sponsorship packages are being finalized. Please check back
                soon.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
              {packages.map((pkg, i) => {
                const gradients = [
                  {
                    bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white",
                    border: "border-transparent",
                    popularBg: "bg-white text-[#100522]",
                    overlay: "bg-[#100522]/80",
                    overlayText: "bg-white text-[#100522]",
                    title: "text-white",
                    desc: "text-white/80",
                    priceSymbol: "text-white/50",
                    price: "text-white",
                    checkColor: "text-[#c084fc]",
                    listText: "text-white/90",
                    btn: "bg-white/20 text-white hover:bg-white hover:text-[#100522]",
                  },
                  {
                    bg: "bg-[#f8f5f0] text-[#111111]",
                    border: "border-transparent",
                    popularBg: "bg-[#4f17a8] text-white",
                    overlay: "bg-white/80",
                    overlayText: "bg-gray-900 text-white",
                    title: "text-[#4f17a8]",
                    desc: "text-gray-500",
                    priceSymbol: "text-gray-400",
                    price: "text-[#111111]",
                    checkColor: "text-[#F37021]",
                    listText: "text-gray-600",
                    btn: "bg-[#4f17a8] text-white hover:bg-[#3a0f7e]",
                  },
                  {
                    bg: "bg-[linear-gradient(135deg,#05c0e1_0%,#014552_100%)] text-white",
                    border: "border-transparent",
                    popularBg: "bg-white text-[#014552]",
                    overlay: "bg-[#014552]/80",
                    overlayText: "bg-white text-[#014552]",
                    title: "text-white",
                    desc: "text-white/80",
                    priceSymbol: "text-white/50",
                    price: "text-white",
                    checkColor: "text-white",
                    listText: "text-white/90",
                    btn: "bg-white/20 text-white hover:bg-white hover:text-[#014552]",
                  },
                ];
                const theme = gradients[i % gradients.length];
                return (
                  <div
                    key={pkg.id}
                    className={`${theme.bg} rounded-3xl p-8 border ${theme.border} ${i === 1 ? "shadow-2xl md:-translate-y-4 ring-4 ring-[#ff6f00] ring-offset-2 ring-offset-white" : "shadow-md"} relative flex flex-col animate-fade-in-up`}
                    style={{
                      animationDelay: `${i * 100}ms`,
                      animationFillMode: "both",
                    }}
                  >
                    {i === 1 && (
                      <div
                        className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 ${theme.popularBg} px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider`}
                      >
                        Most Popular
                      </div>
                    )}

                    {!pkg.isAvailable && (
                      <div
                        className={`absolute inset-0 ${theme.overlay} backdrop-blur-sm z-10 flex items-center justify-center rounded-3xl`}
                      >
                        <div
                          className={`${theme.overlayText} px-6 py-2 rounded-full font-bold uppercase tracking-widest transform -rotate-12`}
                        >
                          Sold Out
                        </div>
                      </div>
                    )}

                    <div className="text-center mb-8">
                      <h3
                        className={`text-2xl font-extrabold mb-2 ${theme.title}`}
                      >
                        {pkg.name}
                      </h3>
                      <p className={`text-sm mb-6 min-h-[40px] ${theme.desc}`}>
                        {pkg.description}
                      </p>
                      <div className="flex items-center justify-center gap-1">
                        {pkg.price ? (
                          <>
                            <span
                              className={`text-2xl font-bold ${theme.priceSymbol}`}
                            >
                              $
                            </span>
                            <span
                              className={`text-5xl font-extrabold tracking-tight ${theme.price}`}
                            >
                              {pkg.price.toLocaleString()}
                            </span>
                          </>
                        ) : (
                          <span
                            className={`text-3xl font-extrabold tracking-tight ${theme.price}`}
                          >
                            Custom
                          </span>
                        )}
                      </div>
                    </div>

                    {pkg.benefits && (
                      <div className="flex-1 mb-8">
                        <ul className="space-y-4">
                          {pkg.benefits
                            .split("\n")
                            .filter((b) => b.trim())
                            .map((benefit, idx) => (
                              <li key={idx} className="flex items-start gap-3">
                                <CheckCircle2
                                  className={`w-5 h-5 flex-shrink-0 mt-0.5 ${theme.checkColor}`}
                                />
                                <span
                                  className={`text-sm leading-relaxed ${theme.listText}`}
                                >
                                  {benefit}
                                </span>
                              </li>
                            ))}
                        </ul>
                      </div>
                    )}

                    <button
                      className={`w-full py-4 rounded-xl font-bold transition-colors ${theme.btn}`}
                    >
                      Become a {pkg.name} Sponsor
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Custom Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-in-up">
          <div className="w-16 h-16 bg-[#4f17a8]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Building2 className="w-8 h-8 text-[#4f17a8]" />
          </div>
          <h2 className="text-3xl font-extrabold mb-6">
            Need a custom package?
          </h2>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            We can tailor a sponsorship package to meet your specific marketing
            objectives and budget requirements.
          </p>
          <a
            href="mailto:sponsorship@PMInepal.org"
            className="inline-flex text-[#4f17a8] font-bold hover:underline text-lg"
          >
            Contact our Sponsorship Team
          </a>
        </div>
      </section>
    </div>
  );
}
