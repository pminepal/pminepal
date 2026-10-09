"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, HeartHandshake } from "lucide-react";
import { ApplyModal } from "@/components/mentorship/ApplyModal";

interface RoleItem {
  id: string;
  title: string;
  description: string;
  requirements: string | null;
  status: string;
}

export function VolunteerRolesList({ roles }: { roles: RoleItem[] }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <ApplyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRole="VOLUNTEER"
      />

      {roles.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100 space-y-6">
          <div className="w-16 h-16 bg-[#4f17a8]/10 text-[#4f17a8] rounded-2xl mx-auto flex items-center justify-center">
            <HeartHandshake className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-center text-gray-900 mb-2">
              No Volunteer Roles Currently Available
            </h3>
            <p className="text-gray-500 max-w-md mx-auto text-sm text-center">
              There are currently no open volunteer roles. Please check back
              soon for new opportunities with the PMI® Nepal Chapter.
            </p>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-[#4f17a8] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#004a7c] transition-colors shadow-md"
          >
            Submit General Volunteer Application
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setModalOpen(true)}
              className="bg-[#F37021] text-white px-6 py-2.5 rounded-xl font-bold hover:bg-[#d96118] transition-colors text-sm shadow flex items-center gap-2"
            >
              General Volunteer Application <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {roles.map((role, i) => {
            const theme = i % 3 === 1
              ? { bg: "bg-[#F9F7F5]", text: "text-[#111111]", border: "border-[#E5E0DB]", button: "border-[#111111] hover:bg-[#111111] hover:text-white", status: "bg-green-50 text-green-700", requirements: "bg-white border border-gray-200", muted: "text-gray-700", check: "text-[#4f17a8]" }
              : { bg: "bg-[#11052C]", text: "text-white", border: "border-transparent", button: "border-white hover:bg-white hover:text-[#11052C]", status: "bg-white/20 text-white", requirements: "bg-white/10", muted: "text-white/85", check: "text-[#c084fc]" };
            return (
              <div
                key={role.id}
                className={`${theme.bg} ${theme.text} relative w-fit max-w-full min-h-[520px] overflow-hidden rounded-3xl border shadow-xl transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl animate-fade-in-up`}
                style={{
                  animationDelay: `${i * 100}ms`,
                  animationFillMode: "both",
                }}
              >
                {i % 3 !== 1 && <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] opacity-80" />}
                <div className="relative z-10 flex h-full flex-col p-8 md:p-10">
                  <div className="mb-8"><span className={`inline-block rounded-full border px-4 py-1 text-xs font-bold uppercase tracking-wider ${theme.button}`}>VOLUNTEER ROLE</span></div>
                  <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between"><div><h3 className="mb-3 text-4xl font-extrabold leading-tight">{role.title}</h3><span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${theme.status}`}><span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />Accepting Applications</span></div><button onClick={() => setModalOpen(true)} className={`flex shrink-0 items-center justify-center gap-2 rounded-full border-2 px-6 py-3 font-bold transition-colors ${theme.button}`}>Apply Now <ArrowRight className="h-4 w-4" /></button></div>
                  <p className={`mb-8 mt-8 flex-1 text-lg leading-relaxed ${theme.muted}`}>{role.description.replace(/<[^>]*>/g, "").trim()}</p>

                  {role.requirements && (
                    <div className={`rounded-2xl p-6 ${theme.requirements}`}>
                      <h4 className="mb-4 font-bold">
                        Requirements:
                      </h4>
                      <ul className="space-y-3">
                        {role.requirements
                          .split("\n")
                          .filter((r) => r.trim())
                          .map((req, idx) => (
                            <li
                              key={idx}
                              className={`flex items-start gap-3 ${theme.muted}`}
                            >
                              <CheckCircle2
                                className={`mt-0.5 h-5 w-5 flex-shrink-0 ${theme.check}`}
                              />
                              <span>{req.replace(/<[^>]*>/g, "").trim()}</span>
                            </li>
                          ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
