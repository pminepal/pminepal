"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Target,
  ArrowRight,
  Users,
  Calendar,
  Clock,
  BookOpen,
  TrendingUp,
  Network,
  Award,
  Heart,
  RefreshCw,
  ChevronDown,
  CalendarX,
  Sparkles,
} from "lucide-react";
import { ApplyModal } from "@/components/mentorship/ApplyModal";
import Image from "next/image";

export default function MentorshipPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<
    "MENTOR" | "MENTEE" | "VOLUNTEER"
  >("MENTOR");

  const openModal = (role: "MENTOR" | "MENTEE" | "VOLUNTEER" = "MENTOR") => {
    setSelectedRole(role);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      {/* Application Popup Modal */}
      <ApplyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialRole={selectedRole}
      />

      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
            Mentorship Programme
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Become a Mentor or Mentee
          </h1>
          <p className="text-xl text-center leading-relaxed mb-10 max-w-3xl mx-auto">
            Accelerate your career, expand your network, and develop your
            leadership skills through the PMI® Nepal Chapter Mentorship
            Programme.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button
              onClick={() => openModal("MENTOR")}
              className="bg-[#F37021] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#d35f18] transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Apply as Mentor <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => openModal("MENTEE")}
              className="bg-white text-[#4f17a8] px-8 py-4 rounded-xl font-bold hover:bg-PMIbd-light/20 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Apply as Mentee <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Hero Stats */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-bold uppercase tracking-wide">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#F37021]" /> 16-Week Programme
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#F37021]" /> 2 Hours per month
              (Approx)
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#F37021]" /> Up to 20 PDU
              Potential
            </div>
          </div>
        </div>
      </section>

      {/* About Section (A 4-month journey) */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <span className="text-[#F37021] font-bold text-sm tracking-wider uppercase mb-4 block">
              About the Programme
            </span>
            <h2 className="text-4xl font-extrabold mb-6 text-[#111111] leading-tight">
              A small journey,
              <br />
              hundreds of hours of impact.
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              The PMI® Nepal Chapter Mentorship Programme brings together
              experienced project managers (Mentors) with aspiring professionals
              (Mentees) for a structured 16-week journey.
              <br />
              <br />
              Through regular meetings, goal setting, and shared experiences,
              participants build lasting professional relationships that elevate
              careers and strengthen the local project management community.
            </p>
            <div className="bg-gray-50 border-l-4 border-[#4f17a8] p-6 rounded-r-xl italic text-gray-700">
              &quot;The mentorship programme was a turning point in my career.
              The guidance I received helped me navigate complex project
              challenges and ultimately secure my next promotion.&quot;
            </div>
          </div>
          <div className="lg:w-1/2 w-full relative">
            <div className="bg-gray-200 rounded-3xl overflow-hidden shadow-xl relative">
              <Image
                width={800}
                height={800}
                src="/mentorship.jpg"
                alt="Become a Mentee or Mentor"
                className="w-full h-auto"
              />
            </div>
            {/* Floating Stats */}
            <div className="hidden absolute -bottom-8 left-1/2 -translate-x-1/2 flex gap-4 w-full justify-center px-4">
              <div className="bg-white px-6 py-4 rounded-xl shadow-lg border border-gray-100 text-center flex-1 max-w-[150px]">
                <div className="text-[#4f17a8] font-extrabold text-2xl">
                  100+
                </div>
                <div className="text-xs text-gray-500 font-bold uppercase mt-1">
                  Participants
                </div>
              </div>
              <div className="bg-white px-6 py-4 rounded-xl shadow-lg border border-gray-100 text-center flex-1 max-w-[150px]">
                <div className="text-[#4f17a8] font-extrabold text-2xl">4</div>
                <div className="text-xs text-gray-500 font-bold uppercase mt-1">
                  Cohorts
                </div>
              </div>
              <div className="bg-white px-6 py-4 rounded-xl shadow-lg border border-gray-100 text-center flex-1 max-w-[150px]">
                <div className="text-[#4f17a8] font-extrabold text-2xl">
                  95%
                </div>
                <div className="text-xs text-gray-500 font-bold uppercase mt-1">
                  Satisfaction
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why join the programme (Highlights) */}
      <section id="why-join" className="py-24 bg-gray-50 mt-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#F37021] font-bold text-sm tracking-wider uppercase mb-4 block">
            Benefits
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-12">
            Why join the programme?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
            {[
              {
                title: "Career growth",
                for: "FOR MENTEES",
                icon: TrendingUp,
                color: "#4f17a8",
                desc: "Gain valuable insights, direction, and advice from experienced professionals to accelerate your career progression and achieve your goals.",
              },
              {
                title: "Expand network",
                for: "FOR MENTORS & MENTEES",
                icon: Network,
                color: "#F37021",
                desc: "Build meaningful relationships with peers and leaders in the project management community, expanding your professional circle.",
              },
              {
                title: "Earn PDUs",
                for: "FOR MENTORS & MENTEES",
                icon: Award,
                color: "#4f17a8",
                desc: "Earn Professional Development Units (PDUs) toward maintaining your PMI® certifications while learning and growing.",
              },
              {
                title: "Improve leadership",
                for: "FOR MENTORS",
                icon: Target,
                color: "#F37021",
                desc: "Enhance your coaching, listening, and leadership skills by guiding the next generation of project professionals.",
              },
              {
                title: "Give back",
                for: "FOR MENTORS",
                icon: Heart,
                color: "#4f17a8",
                desc: "Experience the profound satisfaction of sharing your knowledge and actively contributing to the success of others in your field.",
              },
              {
                title: "New perspectives",
                for: "FOR MENTORS & MENTEES",
                icon: RefreshCw,
                color: "#F37021",
                desc: "Engage in reverse mentoring. Discover new tools, trends, and fresh viewpoints from different generations and industries.",
              },
            ].map((item, i) => {
              const gradients = [
                {
                  bg: "bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white",
                  badgeBg: "bg-white/20 text-white",
                  title: "text-white",
                  desc: "text-white/80",
                  iconBg: "bg-white/10",
                  iconColor: "#c084fc",
                },
                {
                  bg: "bg-[#f8f5f0] text-[#111111]",
                  badgeBg: "bg-black/10 text-gray-700",
                  title: "text-[#111111]",
                  desc: "text-gray-600",
                  iconBg: "bg-black/5",
                  iconColor: item.color,
                },
                {
                  bg: "bg-[linear-gradient(135deg,#05c0e1_0%,#014552_100%)] text-white",
                  badgeBg: "bg-white/20 text-white",
                  title: "text-white",
                  desc: "text-white/80",
                  iconBg: "bg-white/10",
                  iconColor: "#fff",
                },
              ];
              const theme = gradients[i % gradients.length];
              return (
                <div
                  key={i}
                  className={`${theme.bg} p-8 rounded-3xl shadow-lg border-none flex flex-col hover:-translate-y-2 transition-transform duration-300`}
                >
                  <div className="flex justify-between items-start mb-6">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center ${theme.iconBg}`}
                    >
                      <item.icon
                        className="w-6 h-6"
                        style={{ color: theme.iconColor }}
                      />
                    </div>
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full tracking-widest ${theme.badgeBg}`}
                    >
                      {item.for}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold mb-3 ${theme.title}`}>
                    {item.title}
                  </h3>
                  <p
                    className={`leading-relaxed text-sm flex-grow ${theme.desc}`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How to Apply (Timeline) */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-[#F37021] font-bold text-sm tracking-wider uppercase mb-4 block">
              The Process
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-center">
              How to Apply
            </h2>
            <p className="text-gray-600 text-center">
              A simple and structured process to ensure the best mentorship
              pairings.
            </p>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gray-200">
            {[
              {
                title: "Submit Your Application",
                desc: "Complete the online application form as either a Mentor, Mentee, or Volunteer. Detail your experience, background, and goals.",
              },
              {
                title: "Application Review",
                desc: "Our Mentorship Committee carefully reviews all applications to ensure candidates meet the programme requirements and demonstrate commitment.",
              },
              {
                title: "Matching",
                desc: "We thoughtfully pair Mentees with Mentors based on career aspirations, industry background, and identified development goals.",
              },
              {
                title: "Programme Kickoff",
                desc: "Attend the mandatory orientation session to meet your partner, set expectations, and officially begin your mentorship journey.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#4f17a8] text-white font-bold shadow flex-shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {i + 1}
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-lg mb-2 text-[#4f17a8]">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Here Box */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Outer Card Wrapper */}
          <div className="bg-white rounded-[2rem] p-4 md:p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 text-center">
            {/* Top Inner Section */}
            <div className="border border-gray-100 rounded-[1.5rem] p-8 md:p-12 mb-6 relative overflow-hidden bg-gradient-to-b from-PMIbd-light/20/40 to-transparent">
              <span className="inline-block bg-[#EAF2F8] text-[#4f17a8] font-bold text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-full mb-8">
                PMI® Nepal Chapter · 2026 Mentorship Programme
              </span>

              <div className="w-16 h-16 bg-[#4f17a8] text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-md">
                <Users className="w-8 h-8" />
              </div>

              <h2 className="text-3xl md:text-4xl font-extrabold text-[#111111] mb-4">
                Apply Here
              </h2>

              <p className="text-gray-600 text-center mb-10 max-w-xl mx-auto leading-relaxed text-sm md:text-base">
                Tell us about yourself and what you would like to get out of the
                programme. Our committee reviews applications on a rolling
                basis.
              </p>

              <hr className="border-gray-100 mb-10" />

              <div className="flex flex-col sm:flex-row justify-center items-start sm:items-center gap-8 sm:gap-16 max-w-lg mx-auto">
                {/* Open Date */}
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 border border-green-100 flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      Status
                    </div>
                    <div className="text-sm font-extrabold text-green-600 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-ping"></span>
                      Open for Applications
                    </div>
                  </div>
                </div>

                {/* Close Date */}
                <div className="flex items-center gap-4 text-left">
                  <div className="w-12 h-12 rounded-xl bg-[#EAF2F8] text-[#4f17a8] border border-PMIbd-light/40 flex items-center justify-center flex-shrink-0">
                    <CalendarX className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">
                      Application Cycle
                    </div>
                    <div className="text-sm font-extrabold text-[#111111]">
                      Current Cohort 2026
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Application Actions */}
            <div className="bg-gradient-to-br from-[#4f17a8]/5 via-[#F37021]/5 to-transparent border border-gray-200/80 rounded-[1.5rem] p-8 md:p-10 text-center space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4f17a8] bg-PMIbd-light/20 px-3 py-1 rounded-full border border-PMIbd-light/40">
                <Sparkles className="w-3.5 h-3.5 text-[#F37021]" /> Online
                Application Form
              </div>
              <h3 className="text-2xl font-extrabold text-[#111111]">
                Submit Your Application Today
              </h3>
              <p className="text-gray-600 text-center text-sm max-w-md mx-auto leading-relaxed">
                Click below to launch the registration form. Upload your CV and
                specify your expertise.
              </p>
              <div className="flex flex-col sm:flex-row gap-3.5 justify-center pt-2">
                <button
                  onClick={() => openModal("MENTOR")}
                  className="bg-[#4f17a8] hover:bg-[#004a7c] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Apply as Mentor <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => openModal("MENTEE")}
                  className="bg-[#F37021] hover:bg-[#d96118] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-md flex items-center justify-center gap-2"
                >
                  Apply as Mentee <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-10 text-center">
            Frequently asked questions
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "What is the Mentorship Programme?",
                a: "The PMI® Nepal Chapter Mentorship Programme is designed to connect experienced project management professionals with those seeking guidance and career development across a structured 16-week cycle.",
              },
              {
                q: "Who is the programme for?",
                a: "It is open to both seasoned project managers wishing to share wisdom (as Mentors) and professionals or early-career managers eager to accelerate their professional trajectory (as Mentees).",
              },
              {
                q: "Do I have to be a PMI® member?",
                a: "Preference is given to active PMI® Nepal Chapter members, but prospective members with relevant experience are also encouraged to apply.",
              },
              {
                q: "Is there a cost to participate?",
                a: "Participation in the mentorship program is complimentary for PMI® Nepal Chapter members as a member value initiative.",
              },
              {
                q: "How are Mentors and Mentees matched?",
                a: "The Mentorship Committee matches pairs based on specific industry backgrounds, stated learning objectives, years of experience, and career goals.",
              },
              {
                q: "What is the expected time commitment?",
                a: "Pairs typically meet for 1 to 2 hours every two weeks (approximately 2–4 hours per month) over the 16-week period.",
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-gray-50 border border-gray-200 rounded-xl overflow-hidden [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer font-bold text-[#111111] hover:text-[#4f17a8] transition-colors">
                  {faq.q}
                  <ChevronDown className="w-5 h-5 text-gray-400 group-open:-rotate-180 transition-transform duration-300" />
                </summary>
                <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 bg-white">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA (Not a member yet?) */}
      <section className="py-20 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Not a chapter member yet?
          </h2>
          <p className="text-xl text-center mb-10 leading-relaxed max-w-3xl mx-auto">
            Join the PMI® Nepal Chapter today <br></br>To unlock exclusive career
            resources, events, and networking opportunities.
          </p>
          <Link
            href="https://www.PMI.org/shop/tc/p-/membership/PMI®-membership/memb-b-01"
            target="_blank"
            className="inline-flex items-center gap-2 bg-white text-[#4f17a8] px-10 py-4 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition-colors"
          >
            Become a Member <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
