/* eslint-disable @typescript-eslint/no-explicit-any */
import { getBoardMembers } from "@/app/actions/board";
import Link from "next/link";
import { Users, Mail, Award, Briefcase, Clock } from "lucide-react";
import Image from "next/image";
import { BoardMemberBio } from "@/components/BoardMemberBio";

export default async function BoardPage() {
  const { members, error } = await getBoardMembers();

  return (
    <div className="font-sans text-[#333333] bg-[#f9f9fa] min-h-screen">
      {/* Top Hero Section (Board of Directors Content, New Centered UI) */}
      <section className="bg-white py-24 text-center border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#f0f6fa] text-[#4f17a8] flex items-center justify-center mb-6">
            <Users className="w-8 h-8" />
          </div>
          <span className="text-[#F37021] font-bold text-sm tracking-widest uppercase mb-4 block">
            Chapter Leadership
          </span>
          <h1 className="text-[44px] md:text-[56px] font-extrabold text-[#4f17a8] mb-6 leading-tight">
            Leading the Future of Project Management in Nepal
          </h1>
          <div className="text-gray-600 text-lg md:text-xl leading-relaxed space-y-4 w-full">
            <p>
              The PMI® Nepal Chapter Board of Directors is a dedicated team of
              elected volunteer leaders committed to advancing the project
              management profession and serving the needs of the chapter’s
              members and stakeholders.
            </p>
            <p>
              As the governing body of the chapter, the Board provides strategic
              direction, leadership, and oversight to ensure that the chapter
              operates in alignment with the vision, mission, values, and
              policies of the Project Management Institute(PMI®).
            </p>
          </div>
          <p className="mt-8 font-bold text-xl text-[#111111] bg-[#f9f9fa] px-6 py-3 rounded-full">
            Meet the people guiding our mission.
          </p>
        </div>
      </section>

      {/* Board Members List Section (Past Presidents UI applied) */}
      <section className="py-20 bg-[#f9f9fa]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-[32px] md:text-[40px] font-extrabold text-[#111111] mb-6">
              Board of Directors
            </h2>
            <p className="text-gray-600 text-lg max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 leading-relaxed">
              The Executive Committee provides overall leadership and management
              of the chapter, comprising elected officers and functional leaders
              who oversee operations, programs, and strategic initiatives.
            </p>
          </div>

          {/* Cards Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {error && (
              <p className="text-red-500 py-4 font-bold text-center md:col-span-2 lg:col-span-3">
                {error}
              </p>
            )}

            {members && members.length === 0 && (
              <p className="text-gray-500 italic py-8 text-center md:col-span-2 lg:col-span-3">
                No board members found. Add some from the admin dashboard.
              </p>
            )}

            {/* Individual Grid Cards */}
            {members
              ?.sort((a: any, b: any) => {
                if (a.name === "Utrist Shrestha") return -1;
                if (b.name === "Utrist Shrestha") return 1;
                return 0;
              })
              .map((member: any) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-8 flex flex-col items-center text-center transition-transform hover:-translate-y-2 duration-300 border border-gray-50 relative group overflow-hidden"
              >
                {/* Top color bar */}
                <div className="absolute top-0 inset-x-0 h-2 bg-[linear-gradient(90deg,#4f17a8_0%,#05c0e1_50%,#ffc107_100%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>

                {/* Circular Photo */}
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden flex-shrink-0 shadow-md bg-gray-100 mb-6 border-4 border-white group-hover:border-[#f0f6fa] transition-colors">
                  {member.imageUrl ? (
                    <Image
                      src={member.imageUrl}
                      alt={member.name}
                      width={160}
                      height={160}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-200 font-bold text-5xl">
                      {member.name.charAt(0)}
                    </div>
                  )}
                </div>

                {/* Text Content */}
                <div className="flex-1 flex flex-col items-center w-full">
                  <span className="inline-block bg-[#EAF2F8] text-[#4f17a8] font-bold text-xs px-4 py-1.5 rounded-full tracking-wide mb-4">
                    {member.role}
                  </span>

                  <h3 className="text-2xl font-extrabold text-[#111111] mb-3">
                    {member.name}
                  </h3>

                  {/* Additional info tags */}
                  <div className="flex flex-wrap items-center justify-center gap-3 mb-4 text-xs text-gray-500 font-medium">
                    {member.certifications && (
                      <div
                        className="flex items-center gap-1"
                        title="Certifications"
                      >
                        <Award className="w-3.5 h-3.5 text-[#4f17a8]" />
                        {member.certifications}
                      </div>
                    )}
                    {member.yearsOfExperience && (
                      <div
                        className="flex items-center gap-1"
                        title="Years of Experience"
                      >
                        <Clock className="w-3.5 h-3.5 text-[#4f17a8]" />
                        {member.yearsOfExperience} Yrs Exp.
                      </div>
                    )}
                  </div>

                  {member.expertise && (
                    <div className="flex items-center justify-center gap-1.5 mb-5 text-sm text-gray-600 bg-gray-50 px-3 py-1.5 rounded-lg w-full">
                      <Briefcase className="w-4 h-4 text-[#F37021] flex-shrink-0" />
                      <span className="truncate">{member.expertise}</span>
                    </div>
                  )}

                  <BoardMemberBio
                    bio={member.bio || "No biography provided."}
                    name={member.name}
                    role={member.role}
                    imageUrl={member.imageUrl}
                    linkedinUrl={member.linkedinUrl}
                    email={member.email}
                  />

                  <div className="mt-auto flex items-center justify-center gap-4 pt-4 border-t border-gray-100 w-full">
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#0077b5] transition-colors p-2 hover:bg-gray-50 rounded-full"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                        </svg>
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="text-gray-400 hover:text-[#F37021] transition-colors p-2 hover:bg-gray-50 rounded-full"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] py-24 text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <h2 className="text-[36px] md:text-[44px] font-extrabold mb-6">
            Become a Member of PMI® Nepal Chapter
          </h2>
          <p className="text-xl text-center font-medium mb-12 opacity-90 leading-relaxed max-w-2xl mx-auto">
            Join the leading project management community in Nepal.<br></br>{" "}
            Access exclusive events, resources, and grow your career.
          </p>
          <Link
            href="https://www.PMI.org/shop/tc/p-/membership/PMI®-membership/memb-b-01"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-white text-[#4f17a8] hover:bg-gray-100 font-bold px-12 py-4 rounded transition-colors text-lg"
          >
            Join PMI® Nepal
          </Link>
        </div>
      </section>
    </div>
  );
}
