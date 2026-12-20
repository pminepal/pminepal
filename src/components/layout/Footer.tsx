"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

// Bill reimbursement claim form (Google Apps Script web app). Link to the
// form's start page only, never to a specific claim (no `rid=`), so no
// claim reference is published on the site.
const CLAIM_FORM_URL =
  "https://script.google.com/macros/s/AKfycby2gA23XNHo39mxbUTuBEG3gFJyEdDau3S74o8DAzc8PBlGFE4-2U-FLvqpmzHxrg4D/exec";

export function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-white border-t border-gray-200 pt-16 pb-8 font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8 flex flex-col lg:flex-row gap-12 lg:gap-24">
        {/* Left Section: Logo, Description, Socials */}
        <div className="lg:w-1/3 flex flex-col items-start">
          <Link href="/" className="inline-block mb-6">
            <Image
              src="/logo.png"
              alt="PMI® Nepal Chapter Logo"
              width={220}
              height={83}
              className="h-18 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </Link>
          <p className="text-lg text-gray-500 leading-relaxed font-mono mb-8 tracking-tighter">
            Advancing the practice, science, and profession of project
            management in Nepal.
          </p>
          <div className="flex gap-4">
            <Link
              href="https://www.linkedin.com/in/PMI®%C2%AE-nepal-chapter-2a6831365/"
              target="_blank"
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#4f17a8] hover:text-white transition-all shadow-sm border border-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </Link>
            <Link
              href="https://www.facebook.com/people/PMI®-Nepal-Chapter/61594408703701/"
              target="_blank"
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#4f17a8] hover:text-white transition-all shadow-sm border border-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </Link>
            <Link
              href="https://www.instagram.com/PMInepalchapter/"
              target="_blank"
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#4f17a8] hover:text-white transition-all shadow-sm border border-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </Link>
            <Link
              href="https://www.youtube.com/@PMInepalchapter"
              target="_blank"
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#4f17a8] hover:text-white transition-all shadow-sm border border-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                <path d="m10 15 5-3-5-3z" />
              </svg>
            </Link>
            <Link
              href="https://x.com/PMInepalchapter"
              target="_blank"
              className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#4f17a8] hover:text-white transition-all shadow-sm border border-gray-100"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                stroke="none"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right Section: Links Grid */}
        <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-10">
          <div>
            <h4 className="font-extrabold text-[#4f17a8] text-md tracking-wide uppercase mb-6">
              Quick Links
            </h4>
            <ul className="space-y-4 text-sm font-medium text-[#111111]">
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#F37021] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Events
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-[#4f17a8] text-md tracking-wide uppercase mb-6">
              Resources
            </h4>
            <ul className="space-y-4 text-sm font-medium text-[#111111]">
              <li>
                <Link
                  href="/board"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Board Members
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Media Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/chapter-bylaws"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Chapter By Laws
                </Link>
              </li>
              <li>
                <Link
                  href="/mentorship"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Become a Mentor
                </Link>
              </li>
              <li>
                <a
                  href={CLAIM_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  referrerPolicy="no-referrer"
                  className="hover:text-[#F37021] transition-colors"
                >
                  Submit a Claim
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-[#4f17a8] text-md tracking-wide uppercase mb-6">
              Connect
            </h4>
            <ul className="space-y-4 text-sm font-medium text-[#111111]">
              <li>Kathmandu, Nepal</li>
              <li>
                <a href="mailto:info@pminepalchapter.org" className="hover:text-[#F37021] transition-colors">
                  info@pminepalchapter.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 lg:px-8 mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-center items-center text-xs text-gray-500 font-medium relative">
        <div className="absolute left-4 lg:left-8 hidden md:block">
          &copy; {new Date().getFullYear()} PMI® Nepal Chapter
        </div>
        <div className="md:hidden mb-4">
          &copy; {new Date().getFullYear()} PMI® Nepal Chapter
        </div>

        <div className="flex gap-6">
          <Link
            href="/privacy"
            className="hover:text-[#4f17a8] transition-colors"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="hover:text-[#4f17a8] transition-colors"
          >
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}
