import { BookOpen, Users, Tags, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function WhyJoinPage() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#F37021] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <span className="text-PMIbd-light font-bold tracking-widest uppercase text-sm mb-4 block">
            About PMI® Membership
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Good things happen when you get involved with PMI®
          </h1>
          <p className="text-xl text-center leading-relaxed mb-8">
            Step into a world of opportunity with the PMI® Nepal Chapter.
            <br></br>Access world-class PM resources, connect with industry
            leaders, and accelerate your professional journey.
          </p>
          <Link
            href="https://www.PMI.org/membership"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#F37021] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#d35f18] transition-colors shadow-lg"
          >
            Become a Chapter Member
          </Link>
        </div>
      </section>

      {/* Why Join */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center animate-fade-in-up">
          <div className="w-full">
            <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
              Engage. Learn. Lead.
            </span>
            <h2 className="text-3xl font-extrabold mb-6">
              Why Join PMI® Nepal?
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              PMI® membership signifies that you are serious about your project
              management career and your professional development. It highlights
              this dedication to employers, colleagues, and stakeholders, giving
              you an edge in the job market.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              It also provides you with access to valuable knowledge, networks,
              and resources that help you improve and advance. Whether you are
              just starting out or a seasoned professional, membership opens
              doors that experience alone cannot.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed italic border-l-4 border-[#F37021] pl-4">
              You do not need to be certified as a PMP to join PMI® — that is an
              optional certification. Membership is open to all.
            </p>
          </div>
        </div>
      </section>

      {/* Member Perks */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[#F37021] font-bold tracking-widest uppercase text-sm mb-4 block">
            Member Perks
          </span>
          <h2 className="text-3xl font-extrabold mb-12">
            Why Membership Matters
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fade-in-up"
              style={{ animationDelay: "100ms", animationFillMode: "both" }}
            >
              <div className="w-14 h-14 bg-[#4f17a8]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BookOpen className="w-7 h-7 text-[#4f17a8]" />
              </div>
              <h3 className="text-xl font-bold mb-4">
                Global Standards & Knowledge
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Free access to the PMBOK Guide, Agile Practice Guide, and the
                full PMI® digital library — the world&apos;s most comprehensive
                project management knowledge base.
              </p>
            </div>
            <div
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fade-in-up"
              style={{ animationDelay: "200ms", animationFillMode: "both" }}
            >
              <div className="w-14 h-14 bg-[#4f17a8]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users className="w-7 h-7 text-[#4f17a8]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Networking & Community</h3>
              <p className="text-gray-600 leading-relaxed">
                Connect with 700,000+ professionals worldwide through
                ProjectManagement.com and with your local PM community through
                chapter events, symposiums, and mentorship.
              </p>
            </div>
            <div
              className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 animate-fade-in-up"
              style={{ animationDelay: "300ms", animationFillMode: "both" }}
            >
              <div className="w-14 h-14 bg-[#4f17a8]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Tags className="w-7 h-7 text-[#4f17a8]" />
              </div>
              <h3 className="text-xl font-bold mb-4">Certification Savings</h3>
              <p className="text-gray-600 leading-relaxed">
                Member discounts apply across PMP, CAPM, PMI®-ACP, PMI®-CP
                certifications and more — your membership pays for itself in the
                first month.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h2 className="text-3xl font-extrabold mb-12 text-center">
            How to Join PMI® Nepal Chapter
          </h2>
          <div className="space-y-8 relative before:absolute before:inset-0 before:ml-[1.1rem] before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-gray-200 before:to-transparent">
            {[
              {
                title: "Create your PMI® account",
                desc: "Visit PMI®.org and sign up for a free account if you don't have one already.",
              },
              {
                title: "Select your membership type",
                desc: "Choose from Individual, Student, or Retiree based on your eligibility.",
              },
              {
                title: "Add the Nepal Chapter",
                desc: "During checkout, select PMI® Nepal Chapter as your local chapter to access chapter-exclusive events and resources.",
              },
              {
                title: "Complete your registration",
                desc: "Pay the membership fee and you're in! Your membership activates immediately.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-[#F37021] text-white font-bold shadow flex-shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  {i + 1}
                </div>
                <div className="w-[calc(100%-3rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-gray-50 border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-lg mb-2 text-[#4f17a8]">
                    {step.title}
                  </h3>
                  <p className="text-gray-600">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <a
              href="https://www.PMI.org/membership"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#4f17a8] font-bold hover:underline"
            >
              Go to PMI® Membership Portal <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
