import React from "react";
import { ShieldCheck } from "lucide-react";

export default function PrivacyPolicyPage() {
  return (
    <div className="font-sans text-[#333333] bg-[#f9f9fa] min-h-screen">
      {/* Top Hero Section */}
      <section className="bg-white py-24 text-center border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#f0f6fa] text-[#4f17a8] flex items-center justify-center mb-6">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <span className="text-[#F37021] font-bold text-sm tracking-widest uppercase mb-4 block">
            Legal
          </span>
          <h1 className="text-[44px] md:text-[56px] font-extrabold text-[#4f17a8] mb-6 leading-tight">
            Privacy Policy
          </h1>
          <p className="text-gray-500 text-lg">
            Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 bg-[#f9f9fa]">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.04)] p-10 md:p-16 border border-gray-50">
            <div className="space-y-12 text-gray-700 text-lg leading-relaxed">
              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  1. Introduction
                </h2>
                <p>
                  Welcome to the Project Management Institute (PMI®) Nepal
                  Chapter. We are committed to protecting your personal
                  information and your right to privacy. If you have any
                  questions or concerns about this privacy notice, or our
                  practices with regards to your personal information, please
                  contact us.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  2. Information We Collect
                </h2>
                <p>
                  We collect personal information that you voluntarily provide
                  to us when you register on the website, express an interest in
                  obtaining information about us or our products and Services,
                  when you participate in activities on the Website or otherwise
                  when you contact us.
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>
                    Names and Contact Data (Email addresses, phone numbers)
                  </li>
                  <li>Professional Information (Certifications, Job Titles)</li>
                  <li>
                    Payment Data (processed securely by our payment partners)
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  3. How We Use Your Information
                </h2>
                <p>
                  We use personal information collected via our Website for a
                  variety of business purposes described below:
                </p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>To facilitate account creation and logon process.</li>
                  <li>
                    To send you chapter updates, event notifications, and
                    newsletters.
                  </li>
                  <li>To process memberships and event registrations.</li>
                  <li>
                    To request feedback and contact you about your use of our
                    Website.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  4. Sharing Your Information
                </h2>
                <p>
                  We only share information with your consent, to comply with
                  laws, to provide you with services, to protect your rights, or
                  to fulfill business obligations. We do not sell your personal
                  information to third parties.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  5. Security
                </h2>
                <p>
                  We have implemented appropriate technical and organizational
                  security measures designed to protect the security of any
                  personal information we process. However, despite our
                  safeguards and efforts to secure your information, no
                  electronic transmission over the Internet or information
                  storage technology can be guaranteed to be 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  6. Contact Us
                </h2>
                <p>
                  If you have questions or comments about this notice, you may
                  email us at{" "}
                  <a
                    href="mailto:info@pminepalchapter.org"
                    className="text-[#F37021] font-bold hover:underline"
                  >
                    info@pminepalchapter.org
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
