import { CheckCircle2, MessageSquare, Users } from "lucide-react";
import { SurveyForm } from "./SurveyForm";
import { getSurveyFields } from "@/app/actions/surveyFields";
import type { PublicSurveyField } from "./SurveyForm";

export const metadata = { title: "Community Survey | PMI® Nepal Chapter" };

export default async function SurveyPage() {
  const rawFields = await getSurveyFields();
  const fields: PublicSurveyField[] = rawFields.map((field) => ({ ...field, options: Array.isArray(field.options) ? field.options.filter((option): option is string => typeof option === "string") : [] }));
  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <section className="bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_52%,#4f17a8_100%)] px-4 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[1400px]">
          <span className="mb-4 text-center block text-sm font-bold uppercase tracking-[0.2em] text-[#F37021]">
            Shape the chapter
          </span>
          <h1 className="text-4xl text-center font-extrabold leading-tight md:text-6xl">
            Help us build better experiences for Nepal&apos;s project community.
          </h1>
          <p className="mt-6 text-center text-lg leading-relaxed text-white/80">
            Share a few thoughts about what you need, what inspires you, and how
            PMI® Nepal can serve you better.
          </p>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
        <div className="space-y-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#4f17a8]">
              Your voice matters
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#111111]">
              A stronger chapter starts with listening.
            </h2>
            <p className="mt-4 leading-7 text-gray-600">
              This short survey helps us understand the interests and priorities
              of our members, volunteers, students, and project professionals
              across Nepal.
            </p>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#F37021]" />
              <div>
                <h3 className="font-bold">Takes about 2 minutes</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  A few focused questions, with space to share what matters most
                  to you.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Users className="mt-1 h-5 w-5 shrink-0 text-[#F37021]" />
              <div>
                <h3 className="font-bold">For the whole community</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Whether you are a member, student, partner, or simply curious
                  about project management.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <MessageSquare className="mt-1 h-5 w-5 shrink-0 text-[#F37021]" />
              <div>
                <h3 className="font-bold">Used to guide our work</h3>
                <p className="mt-1 text-sm leading-6 text-gray-600">
                  Your input helps shape future events, mentorship, learning,
                  and volunteering opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl border border-gray-100 bg-[#fafafa] p-6 shadow-[0_8px_35px_rgba(32,15,59,0.06)] sm:p-10">
          <h2 className="mb-2 text-2xl font-extrabold">
            Tell us what you think
          </h2>
          <p className="mb-8 text-sm leading-6 text-gray-600">
            We appreciate your honest feedback. Fields marked with * are required.
          </p>
          <SurveyForm fields={fields} />
        </div>
      </section>
    </div>
  );
}
