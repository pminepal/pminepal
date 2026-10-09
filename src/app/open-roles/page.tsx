import { Briefcase } from "lucide-react";
import { VolunteerRolesList } from "@/components/volunteers/VolunteerRolesList";

export const revalidate = 60;

export default async function OpenRolesPage() {
  // Roles are intentionally disabled until volunteer opportunities are ready.
  /*
  const roles = await prisma.volunteerRole.findMany({
    where: { status: "OPEN" },
    orderBy: { createdAt: "desc" },
  });
  */
  const roles: never[] = [];

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#F37021] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Briefcase className="w-8 h-8 text-white" />
          </div>
          <span className="text-PMIbd-light font-bold tracking-widest uppercase text-sm mb-4 block">
            Volunteering
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Apply for Open Roles
          </h1>
          <p className="text-xl text-center leading-relaxed mb-8">
            Make an impact in the project management community. Discover current
            volunteer opportunities with the PMI® Nepal Chapter.
          </p>
        </div>
      </section>

      {/* Roles List */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold mb-12 text-center">
            Current Opportunities
          </h2>
          <VolunteerRolesList roles={roles} />
        </div>
      </section>
    </div>
  );
}
