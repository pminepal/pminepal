"use client";

import { Mail, Phone, MapPin, Loader2, MessageSquare } from "lucide-react";
import { useActionState } from "react";
import { toast } from "sonner";
import { submitContactForm } from "@/app/actions/contact";

export default function ContactPage() {
  const [, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      const res = await submitContactForm(prevState, formData);
      if (res.success) {
        toast.success(res.message);
        // Clear form by returning empty state to trigger re-render or handle differently
      } else {
        toast.error(res.error);
      }
      return res;
    },
    null,
  );
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#F37021] selection:text-white">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white text-center">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            Get in Touch
          </h1>
          <p className="text-xl text-center leading-relaxed mb-8">
            We would love to hear from you. Whether you have a question about
            membership, an upcoming event, certifications, or just want to
            <br></br>
            connect — our team is here to help.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-12 animate-fade-in-up">
          {/* Info Side */}
          <div className="lg:w-1/3">
            <h2 className="text-2xl font-bold mb-8">Contact Information</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Reach out through any of the channels below. Our team typically
              responds within 1–2 business days.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#4f17a8]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#4f17a8]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">General Inquiries</h3>
                  <a
                    href="mailto:info@pminepalchapter.org"
                    className="text-[#4f17a8] hover:underline block mb-1"
                  >
                    info@pminepalchapter.org
                  </a>
                  <p className="text-sm text-gray-500">
                    Membership, chapter info, general questions
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#4f17a8]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#4f17a8]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Events & Programs</h3>
                  <a
                    href="mailto:events@PMInepalchapter.org"
                    className="text-[#4f17a8] hover:underline block mb-1"
                  >
                    events@PMInepalchapter.org
                  </a>
                  <p className="text-sm text-gray-500">
                    Symposium, workshops, speaker inquiries
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F37021]/10 rounded-xl flex items-center justify-center flex-shrink-0 text-[#F37021]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Phone</h3>
                  <a
                    href="tel:+9779744556683"
                    className="text-gray-800 hover:text-[#F37021] block mb-1"
                  >
                    +9779744556683
                  </a>
                  <p className="text-sm text-gray-500">
                    Sun – Thu, 9:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center flex-shrink-0 text-gray-600">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold mb-1">Address</h3>
                  <p className="text-gray-600 leading-relaxed mb-1">
                    Na Tole Lalitpur 20
                    <br />
                    (Meetings by appointment)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100">
              <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
              <form action={formAction} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all"
                      required
                      disabled={isPending}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all"
                      required
                      disabled={isPending}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all"
                      required
                      disabled={isPending}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all"
                      disabled={isPending}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Topic *
                  </label>
                  <select
                    name="topic"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all bg-white"
                    required
                    disabled={isPending}
                  >
                    <option value="">Select a topic...</option>
                    <option>Membership</option>
                    <option>Events & Programs</option>
                    <option>Certifications & PDUs</option>
                    <option>Mentorship Program</option>
                    <option>Volunteering</option>
                    <option>Sponsorship & Partnerships</option>
                    <option>Media & Press</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all"
                    required
                    disabled={isPending}
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4f17a8] focus:border-transparent transition-all resize-y"
                    required
                    disabled={isPending}
                  ></textarea>
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    id="consent"
                    className="mt-1"
                    required
                    disabled={isPending}
                  />
                  <label htmlFor="consent" className="text-sm text-gray-600">
                    I agree to the Privacy Policy and consent to PMI® Nepal
                    Chapter storing my submitted information to respond to my
                    inquiry.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="flex items-center justify-center gap-2 bg-[#4f17a8] text-white px-8 py-4 rounded-xl font-bold hover:bg-[#004a7c] transition-colors w-full md:w-auto shadow-md disabled:opacity-50"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Common Topics */}
      <section className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl font-bold mb-4">
              Not sure who to contact?
            </h2>
            <div className="text-gray-600 text-lg">
              Browse common topics to find the right team quickly.
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              className="bg-white p-6 rounded-2xl border border-gray-100 text-center animate-fade-in-up"
              style={{ animationDelay: "100ms", animationFillMode: "both" }}
            >
              <h3 className="font-bold text-[#4f17a8] mb-2">Membership</h3>
              <div className="text-sm text-gray-600">
                Join, renew, or learn about member benefits and types.
              </div>
            </div>
            <div
              className="bg-white p-6 rounded-2xl border border-gray-100 text-center animate-fade-in-up"
              style={{ animationDelay: "150ms", animationFillMode: "both" }}
            >
              <h3 className="font-bold text-[#4f17a8] mb-2">
                Events & Symposium
              </h3>
              <div className="text-sm text-gray-600">
                Register for events, workshops, and the annual Symposium.
              </div>
            </div>
            <div
              className="bg-white p-6 rounded-2xl border border-gray-100 text-center animate-fade-in-up"
              style={{ animationDelay: "200ms", animationFillMode: "both" }}
            >
              <h3 className="font-bold text-[#4f17a8] mb-2">Certifications</h3>
              <div className="text-sm text-gray-600">
                PMP, CAPM, PMI®-ACP guidance and PDU claims.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
