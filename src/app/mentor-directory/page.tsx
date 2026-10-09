import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { UserPlus, Briefcase, Search } from "lucide-react";
import { redirect } from "next/navigation";

export const revalidate = 60;
const BUILD_IN_PROGRESS = true;

export default async function MentorDirectoryPage() {
  if (BUILD_IN_PROGRESS) redirect("/404");

  /* Existing mentor directory page preserved for future activation. */
  const mentors = await prisma.mentor.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <UserPlus className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Mentor Directory
          </h1>
          <p className="text-xl text-center leading-relaxed mb-8">
            Connect with experienced project leaders and industry experts
            volunteering their time to guide the next generation of
            professionals.
          </p>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <h2 className="text-2xl font-bold">Meet Our Mentors</h2>
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, expertise..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent bg-gray-50"
              />
            </div>
          </div>

          {mentors.length === 0 ? (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
              <p className="text-xl text-center text-gray-500 font-medium">
                The directory is currently being updated. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mentors.map((mentor, i) => (
                <div
                  key={mentor.id}
                  className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300 animate-fade-in-up group"
                  style={{
                    animationDelay: `${(i % 3) * 100}ms`,
                    animationFillMode: "both",
                  }}
                >
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex-shrink-0 border-2 border-transparent group-hover:border-[#F37021] transition-colors">
                      {mentor.imageUrl ? (
                        <Image
                          width={800}
                          height={600}
                          src={mentor.imageUrl}
                          alt={mentor.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#4f17a8] text-white font-bold text-2xl">
                          {mentor.name.charAt(0)}
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-1">{mentor.name}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-gray-600 font-medium">
                        <Briefcase className="w-4 h-4 text-[#4f17a8]" />
                        {mentor.title}
                      </div>
                      {mentor.company && (
                        <div className="text-sm text-gray-500 mt-1">
                          {mentor.company}
                        </div>
                      )}
                    </div>
                  </div>

                  {mentor.bio && (
                    <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3">
                      {mentor.bio}
                    </p>
                  )}

                  {mentor.expertise && (
                    <div className="mb-6">
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-2">
                        Expertise
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {mentor.expertise.split(",").map((skill, idx) => (
                          <span
                            key={idx}
                            className="bg-PMIbd-light/20 text-[#4f17a8] text-xs font-bold px-2.5 py-1 rounded-full"
                          >
                            {skill.trim()}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between mt-auto">
                    {mentor.linkedinUrl ? (
                      <a
                        href={mentor.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-[#0077b5] transition-colors"
                      >
                        <svg
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </a>
                    ) : (
                      <div />
                    )}
                    <button className="text-[#F37021] font-bold text-sm hover:underline">
                      Request Mentorship
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
