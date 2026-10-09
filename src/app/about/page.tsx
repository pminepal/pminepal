import Link from "next/link";
import { ChevronRight, Globe, Target, BookOpen } from "lucide-react";
import Image from "next/image";
import { getBoardMembers } from "@/app/actions/board";
import { BoardMemberSlider } from "@/components/BoardMemberSlider";

export default async function AboutPage() {
  const { members } = await getBoardMembers();

  return (
    <div className="font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white bg-white">
      {/* 1. Top Hero Section */}
      <section className="pt-24 pb-20 bg-gray-50 border-b border-gray-100 relative overflow-hidden text-center">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#4f17a8]/5 to-[#F37021]/5 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Image
            src="/logo.png"
            alt="PMI® Nepal Chapter"
            width={350}
            height={132}
            className="mx-auto mb-10 object-contain drop-shadow-xl"
          />
          <h1 className="text-[40px] md:text-[56px] font-extrabold text-[#4f17a8] mb-8 leading-tight tracking-tight">
            About PMI® Nepal Chapter
          </h1>
          <div className="space-y-6 text-lg text-gray-700 leading-relaxed tracking-tighter max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-gray-100 ">
            <p>
              <strong>PMI® Nepal Chapter</strong> is a chartered component of the{" "}
              <strong>Project Management Institute(PMI®), USA</strong>,
              established in <strong>2026</strong> to advance the project
              management profession in Nepal. The Chapter is registered as a{" "}
              <strong>
                non-profit organization with the Office of the Company Registrar
                (OCR), Government of Nepal
              </strong>
              , under Registration No. <strong>386804/82/83</strong>, and is
              affiliated with the <strong>Social Welfare Council (SWC)</strong>{" "}
              under Affiliation No. <strong>59146</strong>.
            </p>
            <p>
              <strong>PMI® Nepal Chapter</strong> is dedicated to advancing the
              science, practice, and profession of project management in Nepal.
              The Chapter provides a platform for professional development,
              knowledge sharing, networking, collaboration, and the promotion of
              globally recognized project management standards and practices.
            </p>
            <p>
              Through its activities and initiatives,{" "}
              <strong>PMI® Nepal Chapter</strong> seeks to strengthen project
              management capabilities across{" "}
              <strong>
                government, private sector, development organizations, academia,
                and industries
              </strong>
              , while contributing to successful project delivery and
              sustainable development in Nepal.
            </p>
            <p>
              <strong>Project Management Institute(PMI®)</strong> is a leading
              global professional association for the project management
              profession. <strong>PMI®</strong> supports project professionals
              and organizations through globally recognized standards,
              certifications, research, professional development, and a
              worldwide community of project practitioners.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Who We Are & Chapter Details Section */}
      <section className="py-24 bg-[#f8f5f0]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#F37021] font-bold text-xs tracking-[0.2em] uppercase mb-4 block">
              Our Story
            </span>
            <h2 className="text-[40px] font-extrabold text-[#111111] leading-tight mb-4">
              Who We Are
            </h2>
            <div className="w-12 h-1 bg-[#4f17a8] mx-auto"></div>
          </div>

          <div className="bg-white p-8 md:p-12 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h3 className="text-2xl font-bold text-[#111111] mb-8 border-b border-gray-100 pb-4">
              Chapter Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 text-gray-700">
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  Official Name
                </span>{" "}
                <span className="font-medium text-lg">
                  Project Management Institute(PMI®) Nepal Chapter
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  Other Names
                </span>{" "}
                <span className="font-medium text-lg">
                  PMI® Nepal Chapter, PMI®-NP
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  Year of Establishment
                </span>{" "}
                <span className="font-medium text-lg">2026</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  Legal Status
                </span>{" "}
                <span className="font-medium text-lg">
                  Non-Profit Organization
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  OCR Registration No.
                </span>{" "}
                <span className="font-medium text-lg">386804/82/83</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  SWC Affiliation No.
                </span>{" "}
                <span className="font-medium text-lg">59146</span>
              </div>
              <div className="flex flex-col md:col-span-2">
                <span className="text-[#4f17a8] font-bold text-sm uppercase tracking-wide mb-1">
                  Country of Operation
                </span>{" "}
                <span className="font-medium text-lg">Nepal</span>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100 space-y-4 text-gray-700 leading-relaxed bg-gray-50 p-6 rounded-2xl">
              <p>
                The <strong>PMI® Nepal Chapter</strong> serves project management
                professionals, <strong>PMI® members</strong>, aspiring project
                managers, students, organizations, and other stakeholders
                interested in advancing project management knowledge, standards,
                and practices throughout Nepal.
              </p>
              <h4 className="font-bold text-[#111111] pt-2 text-lg">
                Geographic Scope
              </h4>
              <p>
                <strong>PMI® Nepal Chapter operates across Nepal</strong>,
                serving project management professionals, organizations,
                institutions, academic communities, and other stakeholders
                throughout the country. The Chapter seeks to build a strong
                national project management community by connecting
                professionals across different sectors, industries,
                organizations, and geographical regions of Nepal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Mission and Vision Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#F37021] font-bold text-xs tracking-[0.2em] uppercase mb-4 block">
              Purpose
            </span>
            <h2 className="text-[40px] font-extrabold text-[#111111] leading-tight mb-4">
              Our Mission and Vision
            </h2>
            <div className="w-12 h-1 bg-[#4f17a8] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Vision */}
            <div className="bg-gray-50 p-10 rounded-[2rem] border-t-4 border-[#F37021]">
              <h3 className="text-2xl font-extrabold text-[#111111] mb-6 flex items-center gap-3">
                <Globe className="w-8 h-8 text-[#F37021]" /> Vision
              </h3>
              <p
                className="text-lg text-gray-700 leading-relaxed tracking-tighter hyphens-auto"
                lang="en"
              >
                To advance project management excellence in Nepal by fostering
                professionalism, knowledge, collaboration, and the global
                application of best practices for successful projects and the
                benefit of society.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-gray-50 p-10 rounded-[2rem] border-t-4 border-[#05c0e1]">
              <h3 className="text-2xl font-extrabold text-[#111111] mb-6 flex items-center gap-3">
                <Target className="w-8 h-8 text-[#05c0e1]" /> Mission
              </h3>
              <p className="text-gray-700 mb-4 text-lg tracking-tighter">
                The <strong>PMI® Nepal Chapter</strong> is committed:
              </p>
              <ul className="space-y-4">
                {[
                  "To foster professionalism in the management of projects.",
                  "To contribute to the quality and scope of project management.",
                  "To stimulate appropriate global application of project management for the benefit of the general public.",
                  "To provide a recognized forum for the free exchange of ideas, applications, and solutions to project management issues among its members and others interested and involved in project management.",
                  "To identify and promote the fundamentals of project management and advance the body of knowledge for managing projects successfully.",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-4 text-gray-700 leading-relaxed text-lg tracking-tighter hyphens-auto"
                    lang="en"
                  >
                    <div className="w-2 h-2 rounded-full bg-[#05c0e1] mt-2 flex-shrink-0"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Our Purpose */}
          <div className="bg-white border-2 border-gray-100 p-10 md:p-12 rounded-[2rem]">
            <h3 className="text-2xl font-extrabold text-[#111111] mb-8 flex items-center gap-3 justify-center text-center">
              <BookOpen className="w-8 h-8 text-[#4f17a8]" /> Our Purpose
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
              {[
                "Promote project management as a recognized professional discipline in Nepal.",
                "Foster professionalism and ethical practices in project management.",
                "Support the professional development and continuous learning of project management practitioners.",
                "Facilitate networking, collaboration, and knowledge sharing among project professionals.",
                "Encourage the adoption and appropriate application of globally recognized project management standards and best practices.",
                "Provide a recognized platform for the exchange of ideas, experiences, applications, and solutions related to project management.",
                "Support students and aspiring professionals entering the project management profession.",
                "Build stronger connections between project management professionals, organizations, academia, government, and industry.",
                "Advance the body of knowledge and contribute to the quality and scope of project management.",
                "Organize professional development programs, conferences, seminars, workshops, and other activities that strengthen project management capability.",
                "Promote the successful application of project management for the benefit of the general public and society.",
                "Contribute to the advancement of Nepal's project management capability and sustainable development.",
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 text-gray-700 leading-relaxed bg-gray-50/50 p-4 rounded-xl text-lg tracking-tighter hyphens-auto"
                  lang="en"
                >
                  <div className="w-6 h-6 rounded-full bg-[#4f17a8]/10 text-[#4f17a8] flex items-center justify-center flex-shrink-0 font-bold text-lg mt-0.5">
                    {i + 1}
                  </div>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Board Members Message Section */}
      <section className="bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white relative py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] mix-blend-overlay"></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8 relative z-10">
          <BoardMemberSlider members={members.filter((member: { message?: string | null }) => member.message?.trim())} />
        </div>
      </section>

      {/* 5. Be Part of the Community */}
      <section className="py-24 bg-[#f8f5f0] text-center border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8">
          <h2 className="text-[32px] md:text-[48px] font-extrabold text-[#111111] leading-tight mb-6">
            Be Part of the PMI® Nepal Community
          </h2>
          <p className="text-lg text-center text-gray-700 mb-10 leading-relaxed tracking-tighter">
            Unlock exclusive resources, massive certification savings, and real
            career growth.<br></br>Together, we can strengthen the project
            management profession and help deliver better projects for a better
            Nepal.
          </p>
          <Link
            href="https://www.PMI.org/shop/tc/p-/membership/PMI®-membership/memb-b-01"
            target="_blank"
            className="inline-flex items-center justify-center gap-2 bg-[#4f17a8] text-white font-bold px-10 py-4 rounded-xl hover:bg-[#F37021] transition-colors shadow-lg text-lg"
          >
            Explore Membership Benefits <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
