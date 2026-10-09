import React from "react";
import { FileText } from "lucide-react";

export default function TermsOfUsePage() {
  return (
    <div className="font-sans text-[#333333] bg-[#f9f9fa] min-h-screen">
      {/* Top Hero Section */}
      <section className="bg-white py-24 text-center border-b border-gray-100">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#f0f6fa] text-[#4f17a8] flex items-center justify-center mb-6">
            <FileText className="w-8 h-8" />
          </div>
          <span className="text-[#F37021] font-bold text-sm tracking-widest uppercase mb-4 block">
            Legal
          </span>
          <h1 className="text-[44px] md:text-[56px] font-extrabold text-[#4f17a8] mb-6 leading-tight">
            Terms of Use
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
                  1. Agreement to Terms
                </h2>
                <p>
                  These Terms of Use constitute a legally binding agreement made
                  between you, whether personally or on behalf of an entity
                  (“you”) and the Project Management Institute (PMI®) Nepal
                  Chapter (we, us or our), concerning your access to and use of
                  our website as well as any other media form, media channel,
                  mobile website or mobile application related, linked, or
                  otherwise connected thereto.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  2. Intellectual Property Rights
                </h2>
                <p>
                  Unless otherwise indicated, the Site is our proprietary
                  property and all source code, databases, functionality,
                  software, website designs, audio, video, text, photographs,
                  and graphics on the Site (collectively, the “Content”) and the
                  trademarks, service marks, and logos contained therein (the
                  “Marks”) are owned or controlled by us or licensed to us, and
                  are protected by copyright and trademark laws.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  3. User Representations
                </h2>
                <p>
                  By using the Site, you represent and warrant that: (1) all
                  registration information you submit will be true, accurate,
                  current, and complete; (2) you will maintain the accuracy of
                  such information and promptly update such registration
                  information as necessary; (3) you have the legal capacity and
                  you agree to comply with these Terms of Use.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  4. Member Conduct
                </h2>
                <p>As a user of the Site, you agree not to:</p>
                <ul className="list-disc pl-6 mt-4 space-y-2">
                  <li>
                    Systematically retrieve data or other content from the Site
                    to create or compile, directly or indirectly, a collection,
                    compilation, database, or directory without written
                    permission from us.
                  </li>
                  <li>
                    Trick, defraud, or mislead us and other users, especially in
                    any attempt to learn sensitive account information such as
                    user passwords.
                  </li>
                  <li>
                    Interfere with, disrupt, or create an undue burden on the
                    Site or the networks or services connected to the Site.
                  </li>
                  <li>
                    Use any information obtained from the Site in order to
                    harass, abuse, or harm another person.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  5. Modifications and Interruptions
                </h2>
                <p>
                  We reserve the right to change, modify, or remove the contents
                  of the Site at any time or for any reason at our sole
                  discretion without notice. However, we have no obligation to
                  update any information on our Site. We will not be liable to
                  you or any third party for any modification, price change,
                  suspension, or discontinuance of the Site.
                </p>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#111111] mb-4">
                  6. Contact Us
                </h2>
                <p>
                  In order to resolve a complaint regarding the Site or to
                  receive further information regarding use of the Site, please
                  contact us at:{" "}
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
