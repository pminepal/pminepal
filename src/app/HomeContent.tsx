"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { isBuildInProgressPath } from "@/lib/buildStatus";

export function HomeContent({ heroImages }: { heroImages: string[] }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const Hook = useSearchParams();
  const lang = Hook?.get("lang") || "en";
  const [mobileStat, setMobileStat] = useState(0);
  const stats = [
    { value: "1.86M", label: lang === "ne" ? "सक्रिय प्रमाणीकरणहरू" : "Active Certifications", color: "text-[#ff6f00]" },
    { value: "300+", label: lang === "ne" ? "सक्रिय च्याप्टरहरू" : "Active Chapters", color: "text-[#45c580]" },
    { value: "770K", label: lang === "ne" ? "२००+ देशहरूमा फैलिएका PMI® सदस्यहरू" : "PMI® members across 200+ countries", color: "text-[#a78bfa]" },
    { value: "424K", label: lang === "ne" ? "च्याप्टर सदस्यहरू" : "Chapter members", color: "text-[#38bef4]" },
  ];

  const fallbackSlides = [
    "https://pmibdchapter.org/storage/banners/1780682501_6a230f05c19ba.jpeg",
    "https://pmibdchapter.org/storage/banners/1780682734_6a230feebedbf.jpeg",
    "https://pmibdchapter.org/storage/banners/1780682805_6a23103569a0e.jpeg",
    "https://pmibdchapter.org/storage/banners/1780682841_6a23105908ecb.jpeg",
  ];
  const slides = heroImages.length > 0 ? heroImages : fallbackSlides;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const timer = setInterval(() => setMobileStat((current) => (current + 1) % stats.length), 3000);
    return () => clearInterval(timer);
  }, [stats.length]);

  return (
    <div className="font-sans text-[#333333]">
      {/* Hero Slider */}
      <section className="relative mx-auto w-full max-w-[2000px] aspect-[16/9] sm:aspect-[16/9] md:aspect-auto md:h-[700px] overflow-hidden bg-white">
        <div
          className="absolute inset-0 bg-contain md:bg-cover bg-center bg-no-repeat transition-all duration-700 ease-in-out"
          style={{ backgroundImage: `url(${slides[currentSlide]})` }}
        />

        {/* Slider Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide
                  ? "bg-white scale-125"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-transparent py-7 sm:py-10 lg:py-12 tracking-tighter">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="sm:hidden w-full max-w-5xl mx-auto bg-[#230a49] rounded-2xl px-6 py-5 text-center shadow-[0_4px_40px_rgba(0,0,0,0.18)]">
            <span className={`block text-2xl font-bold ${stats[mobileStat].color}`}>{stats[mobileStat].value}</span>
            <p className="mt-1 text-center text-sm leading-5 text-white/80">{stats[mobileStat].label}</p>
            <div className="mt-4 flex justify-center gap-1.5">
              {stats.map((stat, index) => <span key={stat.value} className={`h-1.5 rounded-full transition-all ${index === mobileStat ? "w-5 bg-white" : "w-1.5 bg-white/30"}`} />)}
            </div>
          </div>
          <div className="hidden sm:grid w-full max-w-5xl mx-auto bg-[#230a49] rounded-2xl p-4 lg:p-8 grid-cols-4 gap-3 lg:gap-8 shadow-[0_4px_40px_rgba(0,0,0,0.18)]">
            <div className="flex flex-col items-center px-1 sm:px-4 border-r-0 lg:border-r border-white/10 last:border-0">
              <span className="block text-sm sm:text-2xl lg:text-4xl font-bold text-[#ff6f00] mb-1 lg:mb-4">
                1.86M
              </span>
              <p className="text-[8px] sm:text-[10px] lg:text-[15px] leading-tight lg:leading-relaxed text-white/80 font-medium text-center min-h-0">
                <span className="sm:hidden">{lang === "ne" ? "प्रमाणीकरण" : "Certifications"}</span>
                <span className="hidden sm:inline">{lang === "ne" ? "सक्रिय प्रमाणीकरणहरू" : "Active Certifications"}</span>
              </p>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-4 border-r border-white/10 last:border-0">
              <span className="block text-sm sm:text-2xl lg:text-4xl font-bold text-[#45c580] mb-1 lg:mb-4">
                300+
              </span>
              <p className="text-[8px] sm:text-[10px] lg:text-[15px] leading-tight lg:leading-relaxed text-white/80 font-medium text-center min-h-0">
                <span className="sm:hidden">{lang === "ne" ? "च्याप्टर" : "Chapters"}</span>
                <span className="hidden sm:inline">{lang === "ne" ? "सक्रिय च्याप्टरहरू" : "Active Chapters"}</span>
              </p>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-4 border-r border-white/10 last:border-0">
              <span className="block text-sm sm:text-2xl lg:text-4xl font-bold text-[#a78bfa] mb-1 lg:mb-4">
                770K
              </span>
              <p className="text-[8px] sm:text-[10px] lg:text-[15px] leading-tight lg:leading-relaxed text-white/80 font-medium text-center min-h-0">
                <span className="sm:hidden">{lang === "ne" ? "PMI® सदस्य" : "PMI® members"}</span>
                <span className="hidden sm:inline">{lang === "ne" ? "२००+ देशहरूमा फैलिएका PMI® सदस्यहरू" : "PMI® members across 200+ countries"}</span>
              </p>
            </div>
            <div className="flex flex-col items-center px-1 sm:px-4 border-r-0 lg:border-r border-white/10 last:border-0">
              <span className="block text-sm sm:text-2xl lg:text-4xl font-bold text-[#38bef4] mb-1 lg:mb-4">
                424K
              </span>
              <p className="text-[8px] sm:text-[10px] lg:text-[15px] leading-tight lg:leading-relaxed text-white/80 font-medium text-center min-h-0">
                <span className="sm:hidden">{lang === "ne" ? "सदस्य" : "Chapter members"}</span>
                <span className="hidden sm:inline">{lang === "ne" ? "च्याप्टर सदस्यहरू" : "Chapter members"}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] rounded-2xl lg:rounded-[24px] shadow-[0_4px_40px_rgba(0,0,0,0.18)] flex flex-col lg:grid lg:grid-cols-2 gap-8 lg:gap-10 p-5 sm:p-8 lg:p-12">
            <div className="flex w-full flex-col lg:row-span-2">
              <span className="text-white/70 font-bold text-sm tracking-wider uppercase mb-4 block">
                {lang === "ne"
                  ? "PMI® नेपाल च्याप्टर सदस्यता"
                  : "PMI® Nepal Chapter Membership"}
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] leading-tight font-extrabold text-white mb-6">
                {lang === "ne" ? "किन PMI® " : "Why join PMI®"}
                <br />
                <span className="text-[#ff6f00]">
                  {lang === "ne" ? "नेपालमा जोडिने?" : "Nepal?"}
                </span>
              </h2>

              <div className="space-y-6 mb-10">
                <div className="flex flex-wrap gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-[#c084fc] font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {lang === "ne"
                        ? "अन्तर्दृष्टि र स्रोतहरू"
                        : "Insights & Resources"}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {lang === "ne"
                        ? "PMBOK गाइड जस्ता विशेष उपकरणहरू, अनुसन्धान र प्रकाशनहरूको साथ नवीनतम उद्योग प्रवृत्तिहरूमा अगाडि रहनुहोस्।"
                        : "Stay ahead with exclusive tools, research, and publications like the PMBOK Guide to navigate the latest industry trends."}
                    </p>
                  </div>
                  <Image
                    width={800}
                    height={800}
                    src="/why-join-1.jpg"
                    alt="Insights and resources"
                    className="basis-full w-full rounded-xl shadow-lg mt-4 lg:hidden object-cover"
                  />
                </div>

                <div className="flex flex-wrap gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-[#38bef4] font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {lang === "ne"
                        ? "सामुदायिक नेटवर्किङ"
                        : "Community Networking"}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {lang === "ne"
                        ? "विश्वभर र स्थानीय रूपमा समान विचार भएका पेशेवरहरूसँग जोडिनुहोस्। अनुभवहरू साझा गर्नुहोस् र बहुमूल्य सम्बन्धहरू निर्माण गर्नुहोस्।"
                        : "Connect with like-minded professionals globally and locally. Share experiences and build valuable relationships."}
                    </p>
                  </div>
                  <Image
                    width={800}
                    height={800}
                    src="/why-join-2.jpg"
                    alt="Community networking"
                    className="basis-full w-full rounded-xl shadow-lg mt-4 lg:hidden object-cover"
                  />
                </div>

                <div className="flex flex-wrap gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-[#45c580] font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {lang === "ne" ? "क्यारियर उन्नति" : "Career Advancement"}
                    </h3>
                    <p className="text-white/80 leading-relaxed">
                      {lang === "ne"
                        ? "अनलाइन पाठ्यक्रमहरू, प्रमाणीकरण छुटहरू, र तपाईंको परियोजना व्यवस्थापन यात्राको हरेक चरणको लागि डिजाइन गरिएको अवसरहरू पहुँच गर्नुहोस्।"
                        : "Access online courses, certification discounts, and opportunities designed for every stage of your project management journey."}
                    </p>
                  </div>
                  <Image
                    width={800}
                    height={800}
                    src="/why-join-3.jpg"
                    alt="Career advancement"
                    className="basis-full w-full rounded-xl shadow-lg mt-4 lg:hidden object-cover"
                  />
                </div>
              </div>

              <Link
                href="https://www.pmi.org/shop/tc/p-/membership/pmi-membership/memb-b-01"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block bg-white text-[#100522] hover:bg-gray-200 rounded-full font-bold px-8 py-3.5 transition-colors shadow-lg"
              >
                {lang === "ne"
                  ? "सदस्यता फाइदाहरू अन्वेषण गर्नुहोस्"
                  : "Explore Membership Benefits"}
              </Link>
            </div>

            <div className="hidden lg:flex lg:col-start-2 lg:row-start-1 w-full flex-col gap-6">
              <Image
                width={800}
                height={400}
                src="/why-join-1.jpg"
                alt="Insights & Resources"
                className="h-fit w-full rounded-2xl object-cover shadow-lg hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div className="hidden lg:grid lg:col-start-2 lg:row-start-2 w-full grid-cols-2 gap-6 self-center">
              <Image
                width={800}
                height={800}
                src="/why-join-2.jpg"
                alt="Community Networking"
                className="h-fit w-full rounded-2xl object-cover shadow-lg hover:scale-[1.02] transition-transform duration-500"
              />
              <Image
                width={800}
                height={800}
                src="/why-join-3.jpg"
                alt="Career Advancement"
                className="h-fit w-full rounded-2xl object-cover shadow-lg hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="bg-transparent py-10 sm:py-14 lg:py-20">
        <div className="max-w-[1400px] mx-auto rounded-3xl bg-[#f8f5f0] px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-3xl sm:text-[36px] font-extrabold text-[#111111] mb-5 lg:mb-6 text-center">
              {lang === "ne"
                ? "आफ्नो सम्भावना अनलक गर्नुहोस्"
                : "Unlock Your Potential"}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {lang === "ne"
                ? "PMI® प्रमाणीकरणहरूको साथ आफ्नो क्यारियरलाई अर्को स्तरमा लैजानुहोस्।"
                : "Take your career to the next level with PMI® certifications."}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-8">
            {/* PMP Card */}
            <div className="bg-[#301168] text-white rounded-[20px] p-5 sm:p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden isolate">
              {/* Top Right Graphic */}
              <div
                className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#d475ff] to-[#4f17a8] -z-10"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 100%)",
                }}
              ></div>

              <div className="mb-6">
                <span className="inline-block border border-white/30 text-white/90 text-[11px] font-medium px-4 py-1.5 rounded-full mb-12">
                  Certification
                </span>
                <div className="text-[28px] font-bold text-[#d475ff] mb-4">
                  PMP®
                </div>
                <h3 className="text-[22px] font-bold text-white mb-6 leading-snug">
                  Project Management Professional (PMP)®
                </h3>
                <div className="text-white text-sm font-bold mb-6">
                  {lang === "ne"
                    ? "३ देखि ५ वर्षको अनुभव"
                    : "3 to 5 years of experience"}
                </div>
                <div className="text-white/80 text-md text-left tracking-tighter">
                  {lang === "ne"
                    ? "PMP ले परियोजना टोलीको लागि सुरुदेखि अन्त्यसम्म मानिसहरू, प्रक्रियाहरू र प्राथमिकताहरू व्यवस्थापन र निर्देशित गर्ने सीप र ज्ञानलाई प्रमाणित गर्दछ।"
                    : "The PMP validates skills and knowledge in managing and directing people, processes and priorities for a project team from start to finish."}
                </div>
              </div>
              <div className="mt-auto pt-8">
                <Link
                  href="https://www.pmi.org/certifications/project-management-pmp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-white text-white hover:bg-white hover:text-[#301168] rounded-full font-medium px-6 py-2 w-max text-center transition-colors text-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* PgMP Card */}
            <div className="bg-gradient-to-b from-[#fdf5eb] to-[#dfc4a8] rounded-[20px] p-5 sm:p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden isolate">
              {/* Top Right Graphic */}
              <div
                className="absolute top-4 right-4 w-28 h-28 bg-gradient-to-br from-[#c8b29c] to-[#a38a74] -z-10"
                style={{
                  clipPath:
                    "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
                }}
              >
                {/* Simulated 3D fold */}
                <div
                  className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"
                  style={{ clipPath: "polygon(50% 0%, 100% 38%, 50% 50%)" }}
                ></div>
              </div>

              <div className="mb-6">
                <span className="inline-block border border-[#2a0e5b]/30 text-[#2a0e5b] text-[11px] font-medium px-4 py-1.5 rounded-full mb-12">
                  Certification
                </span>
                <div className="text-[28px] font-bold text-[#2a0e5b] mb-4">
                  PgMP®
                </div>
                <h3 className="text-[22px] font-bold text-[#2a0e5b] mb-6 leading-snug">
                  Program Management Professional (PgMP)®
                </h3>
                <div className="text-[#2a0e5b] text-sm font-bold mb-6">
                  {lang === "ne"
                    ? "४-७ वर्षको अनुभव"
                    : "4-7 years of experience"}
                </div>
                <div className="text-[#2a0e5b]/80 text-md text-left tracking-tighter">
                  {lang === "ne"
                    ? "PgMP प्रमाणीकरणले समन्वयात्मक रूपमा धेरै परियोजनाहरू व्यवस्थापन गर्ने विशेषज्ञताको उन्नत स्तर प्रदर्शन गर्दछ।"
                    : "The PgMP certification demonstrates an advanced level of expertise through managing multiple projects in a coordinated way. PgMP certification verifies that as a program management professional, you have the experience to navigate complexity and align to strategic objectives."}
                </div>
              </div>
              <div className="mt-auto pt-8">
                <Link
                  href="https://www.pmi.org/certifications/program-management-pgmp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-[#2a0e5b] text-white hover:bg-[#1a083b] rounded-full font-medium px-6 py-2 w-max text-center transition-colors text-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* CAPM Card */}
            <div className="bg-[#062433] text-white rounded-[20px] p-5 sm:p-6 flex flex-col h-full hover:-translate-y-1 transition-transform duration-300 relative overflow-hidden isolate">
              {/* Top Right Graphic */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#00d4ff] to-[#005c99] rounded-bl-full -z-10 translate-x-4 -translate-y-4">
                {/* 3D shading */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-bl-full"></div>
                <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-transparent to-white/50 -rotate-12"></div>
              </div>

              <div className="mb-6">
                <span className="inline-block border border-white/30 text-white/90 text-[11px] font-medium px-4 py-1.5 rounded-full mb-12">
                  Certification
                </span>
                <div className="text-[28px] font-bold text-[#00d4ff] mb-4">
                  CAPM®
                </div>
                <h3 className="text-[22px] font-bold text-white mb-6 leading-snug">
                  Certified Associate in Project Management (CAPM)®
                </h3>
                <div className="text-white text-sm font-bold mb-6">
                  {lang === "ne"
                    ? "कुनै अनुभव आवश्यक छैन"
                    : "No experience required"}
                </div>
                <div className="text-white/80 text-md text-left tracking-tighter">
                  {lang === "ne"
                    ? "यस प्रमाणीकरणले आधारभूत परियोजना व्यवस्थापन सीपहरूको बुझाइ प्रदर्शन गर्दछ जुन परियोजना टोलीहरूले माग गर्छन्।"
                    : "This certification demonstrates an understanding of the foundational project management skills that project teams demand."}
                </div>
              </div>
              <div className="mt-auto pt-8">
                <Link
                  href="https://www.pmi.org/certifications/certified-associate-capm"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block border border-white text-white hover:bg-white hover:text-[#062433] rounded-full font-medium px-6 py-2 w-max text-center transition-colors text-sm"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="https://www.pmi.org/certifications"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#4f17a8] font-bold hover:underline"
            >
              {lang === "ne"
                ? "सबै प्रमाणीकरणहरू हेर्नुहोस्"
                : "View All Certifications"}{" "}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Chapter Initiatives Section */}
      <section className="py-10 sm:py-14 lg:py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-14 lg:space-y-24">
          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-3xl sm:text-[36px] font-extrabold text-[#111111] mb-5 lg:mb-6">
                {lang === "ne"
                  ? "जोडिनुहोस् र नेटवर्क बनाउनुहोस्"
                  : "Connect and network"}
              </h2>
              <p className="text-lg text-gray-600 w-[95%] mb-8">
                {lang === "ne"
                  ? "हाम्रो च्याप्टर कार्यक्रमहरू, कार्यशालाहरू, र नेटवर्किङ सत्रहरू मार्फत नेपालको बढ्दो परियोजना व्यवस्थापन समुदायसँग जोडिनुहोस्। उद्योगका नेताहरूबाट अन्तर्दृष्टि प्राप्त गर्नुहोस्, विचारहरू आदानप्रदान गर्नुहोस्, र तपाईंको व्यावसायिक नेटवर्क विस्तार गर्नुहोस्।"
                  : "Engage with Nepal's growing project management community through our chapter events, workshops, and networking sessions. Gain insights from industry leaders, exchange ideas, and expand your professional network."}
              </p>
              <Link
                href="/events"
                className="inline-flex items-center gap-2 text-[#4f17a8] font-bold hover:underline"
              >
                {lang === "ne"
                  ? "कार्यक्रमहरू अन्वेषण गर्नुहोस्"
                  : "Explore Events"}{" "}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <Image
                width={800}
                height={600}
                src="/connect.png"
                alt="Connect and network"
                className="w-full shadow-xl"
              />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-[36px] font-extrabold text-[#111111] mb-6">
                {lang === "ne"
                  ? "PMI® नेपाल च्याप्टरसँग स्वयम्सेवा गर्नुहोस्"
                  : "Volunteer with PMI® Nepal Chapter"}
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                {lang === "ne"
                  ? "व्यावसायिक कार्यक्रमहरू र च्याप्टर पहलहरूमा स्वयम्सेवा गरेर आफ्नो सीपहरू योगदान गर्नुहोस् र आफ्नो प्रभाव बढाउनुहोस्। नेतृत्व अनुभव निर्माण गर्नुहोस्, साथीहरूसँग सहकार्य गर्नुहोस्, र नेपालमा परियोजना व्यवस्थापन समुदायलाई बलियो बनाउन सक्रिय भूमिका आह्वान गर्नुहोस्।"
                  : "Contribute your skills and grow your impact by volunteering in professional events and chapter initiatives. Build leadership experience, collaborate with peers, and play an active role in strengthening the project management community in Nepal."}
              </p>
              {!isBuildInProgressPath("/open-roles") && (
                <Link
                  href="/open-roles"
                  className="inline-flex items-center gap-2 text-[#4f17a8] font-bold hover:underline"
                >
                  {lang === "ne"
                    ? "स्वयम्सेवा भूमिका हेर्नुहोस्"
                    : "View Volunteer Roles"}{" "}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              )}
            </div>
            <div className="lg:w-1/2 w-full">
              <Image
                width={800}
                height={600}
                src="/volunteer.png"
                alt="Volunteer"
                className="w-full shadow-xl"
              />
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-[36px] font-extrabold text-[#111111] mb-6">
                {lang === "ne"
                  ? "मेन्टर वा मेन्टी बन्नुहोस्"
                  : "Become a Mentor or Mentee"}
              </h2>
              <p className="text-lg w-[95%]text-gray-600 leading-relaxed mb-8">
                {lang === "ne"
                  ? "हाम्रो मार्गदर्शन कार्यक्रम मार्फत तपाईंको व्यावसायिक वृद्धिलाई गति दिनुहोस्। चाहे तपाईं अरूलाई मार्गदर्शन गर्दै हुनुहुन्छ वा अनुभवी पेशेवरहरूबाट सिक्दै हुनुहुन्छ, यस कार्यक्रमले तपाईंलाई सीप विकास गर्न, स्पष्टता प्राप्त गर्न, र परियोजना व्यवस्थापनमा तपाईंको क्यारियर अगाडि बढाउन मद्दत गर्दछ।"
                  : "Accelerate your professional growth through our mentorship program. Whether you're guiding others or learning from experienced professionals, this program helps you develop skills, gain clarity, and advance your career in project management."}
              </p>
              <Link
                href="/mentorship"
                className="inline-flex items-center gap-2 text-[#4f17a8] font-bold hover:underline"
              >
                {lang === "ne"
                  ? "कार्यक्रममा सामेल हुनुहोस्"
                  : "Join the Program"}{" "}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
            <div className="lg:w-1/2 w-full">
              <Image
                width={800}
                height={600}
                src="/mentor.png"
                alt="Mentorship"
                className="w-full shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final Banner */}
      <section className="bg-transparent py-10 sm:py-14 lg:py-20 text-center">
        <div className="max-w-[1400px] mx-auto rounded-3xl bg-[linear-gradient(135deg,#100522_0%,#4f17a8_60%,#ff6f00_100%)] px-4 py-12 text-white sm:px-6 lg:px-8 lg:py-20">
          <h2 className="text-[40px] font-extrabold mb-6">
            {lang === "ne"
              ? "PMI® नेपाल च्याप्टरको सदस्य बन्नुहोस्"
              : "Become a Member of PMI® Nepal Chapter"}
          </h2>
          <p className="text-xl text-center font-medium mb-10 leading-relaxed opacity-90">
            {lang === "ne"
              ? "आफ्नो नेटवर्क विस्तार गर्नुहोस्, विशेष कार्यक्रमहरूमा पहुँच प्राप्त गर्नुहोस्, र नेपालको अग्रणी परियोजना व्यवस्थापन समुदायको साथ आफ्नो करियरलाई गति दिनुहोस्।"
              : "Expand your network, access exclusive events, and accelerate your career with the leading project management community in Nepal."}
          </p>
          <Link
            href="https://www.pmi.org/shop/tc/p-/membership/pmi-membership/memb-b-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-[#100522] hover:bg-gray-200 rounded-full font-bold px-10 py-4 transition-colors"
          >
            {lang === "ne" ? "सहभागी हुनुहोस्" : "Get Involved"}{" "}
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
