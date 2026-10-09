"use client";

import NextLink, { type LinkProps } from "next/link";
import { Search, ChevronDown, Menu, X } from "lucide-react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import Image from "next/image";
import { Suspense, useState, useEffect, useRef } from "react";
import { searchablePages } from "@/lib/searchData";
import { isBuildInProgressPath } from "@/lib/buildStatus";

function Link({ href, ...props }: LinkProps & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const path = href;
  if (isBuildInProgressPath(path)) return null;
  return <NextLink href={href} {...props} />;
}

function HeaderContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [lang, setLang] = useState("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [dynamicSearchResults, setDynamicSearchResults] = useState<typeof searchablePages>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    // Check google translate cookie to determine current language
    const isNepali = document.cookie.includes("googtrans=/en/ne");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLang(isNepali ? "ne" : "en");

    // Sync search input if already on search page
    const query = searchParams.get("q");
    if (query) {
      setSearchQuery(query);
    }
  }, [searchParams]);

  useEffect(() => {
    const query = searchQuery.trim();
    if (!query) {
      setDynamicSearchResults([]);
      return;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal });
        if (response.ok) setDynamicSearchResults(await response.json());
      } catch (error) {
        if ((error as Error).name !== "AbortError") console.error("Search failed", error);
      }
    }, 150);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [searchQuery]);

  // Close mobile menu on route change & handle body scroll lock
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const quickResults = searchQuery.trim()
    ? [...dynamicSearchResults, ...searchablePages]
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.snippet.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        .filter((item, index, all) => all.findIndex((candidate) => candidate.title === item.title && candidate.path === item.path) === index)
        .slice(0, 4)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setMobileMenuOpen(false);
    setShowDropdown(false);
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  };

  const toggleLanguage = (newLang: string) => {
    if (newLang === "ne") {
      document.cookie = "googtrans=/en/ne; path=/";
      document.cookie =
        "googtrans=/en/ne; path=/; domain=" + window.location.hostname;
    } else {
      // Clear cookie to revert to English
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
      document.cookie =
        "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" +
        window.location.hostname;
    }
    window.location.reload();
  };

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <>
      {/* Top utility bar */}
      <header className="bg-white border-b border-gray-100 py-4 hidden lg:block relative z-[60]">
        <div className="max-w-[1400px] mx-auto px-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <Image
                src="/logo.png"
                alt="PMI® Nepal Chapter Logo"
                width={260}
                height={98}
                className="h-16 w-auto object-contain hover:opacity-95 transition-opacity"
                priority
              />
            </Link>
          </div>
          {/* Utility Links + Search + Language */}
          <div className="flex items-center gap-6 text-[15px] font-semibold text-gray-700">
            <nav className="flex items-center gap-6">
              <Link href="/" className="hover:text-[#4f17a8] transition-colors">
                {lang === "ne" ? "गृहपृष्ठ" : "Home"}
              </Link>
              <Link
                href="/about"
                className="hover:text-[#4f17a8] transition-colors"
              >
                {lang === "ne" ? "PMI® नेपाल बारे" : "About PMI® Nepal"}
              </Link>
              <Link
                href="/contact"
                className="hover:text-[#4f17a8] transition-colors"
              >
                {lang === "ne" ? "सम्पर्क" : "Contact"}
              </Link>
              <Link
                href="https://www.PMI.org/shop/tc/p-/membership/PMI®-membership/memb-b-01"
                target="_blank"
                className="hover:text-[#4f17a8] transition-colors"
              >
                {lang === "ne" ? "सदस्य बन्नुहोस्" : "Become a Member"}
              </Link>
            </nav>

            <div
              className="relative border-l border-gray-300 pl-6"
              ref={searchRef}
            >
              <form
                onSubmit={handleSearchSubmit}
                className="relative flex items-center"
              >
                <Search className="w-4 h-4 absolute left-2 text-gray-400 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setShowDropdown(true)}
                  placeholder={lang === "ne" ? "खोज्नुहोस्..." : "Search…"}
                  className="pl-8 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:border-[#4f17a8] w-48 transition-all"
                />
              </form>

              {showDropdown && searchQuery.trim() && (
                <div className="absolute top-full right-0 mt-2 w-72 bg-white rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.1)] border border-gray-100 overflow-hidden z-50">
                  {quickResults.length > 0 ? (
                    <div className="flex flex-col">
                      {quickResults.map((result, i) => (
                        <Link
                          key={i}
                          href={result.path}
                          onClick={() => {
                            setShowDropdown(false);
                            setSearchQuery("");
                            setMobileMenuOpen(false);
                          }}
                          className="px-4 py-3 hover:bg-gray-50 border-b border-gray-50 last:border-0 transition-colors flex flex-col gap-1"
                        >
                          <span className="text-[10px] font-bold text-[#F37021] tracking-wider">
                            {result.category}
                          </span>
                          <span className="text-sm font-semibold text-gray-900 line-clamp-1">
                            {result.title}
                          </span>
                          <span className="text-xs text-gray-500 line-clamp-1">
                            {result.snippet}
                          </span>
                        </Link>
                      ))}
                      <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 text-center">
                        <Link
                          href={`/search?q=${encodeURIComponent(searchQuery)}`}
                          onClick={() => {
                            setShowDropdown(false);
                            setMobileMenuOpen(false);
                          }}
                          className="text-xs font-bold text-[#4f17a8] hover:underline"
                        >
                          View all results
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <div className="px-4 py-6 text-center text-sm text-gray-500">
                      No results found for &quot;{searchQuery}&quot;
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex bg-gray-100 p-1 rounded-md border border-gray-200">
              <button
                onClick={() => toggleLanguage("en")}
                className={`px-4 py-1 text-sm font-bold rounded transition-colors ${lang === "en" ? "bg-white shadow-sm text-[#4f17a8]" : "text-gray-500 hover:text-gray-700"}`}
              >
                EN
              </button>
              <button
                onClick={() => toggleLanguage("ne")}
                className={`px-4 py-1 text-sm font-bold rounded transition-colors ${lang === "ne" ? "bg-white shadow-sm text-[#4f17a8]" : "text-gray-500 hover:text-gray-700"}`}
              >
                नेपा
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4">
          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center justify-start gap-8 h-[60px] relative">
            {/* Our Chapter Mega Menu */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne" ? "हाम्रो शाखा" : "Our Chapter"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "च्याप्टर" : "The Chapter"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/about"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne" ? "PMI® नेपाल बारे" : "About PMI® Nepal"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/board"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "सञ्चालक समिति"
                            : "Board of Directors"}
                        </Link>
                      </li>
                      <li className="hidden">
                        <Link
                          href="/past-presidents"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "पूर्व अध्यक्षहरू"
                            : "Past Presidents"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div className="hidden">
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "मान्यता" : "Recognition"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/ten-year-club"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "दश-वर्षीय सदस्यता क्लब"
                            : "Ten-Year Membership Club"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/awards"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "च्याप्टर पुरस्कार र उपलब्धिहरू"
                            : "Chapter Awards & Achievements"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Professional Development */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne"
                  ? "व्यावसायिक विकास"
                  : "Professional Development"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "प्रमाणीकरण" : "Certifications"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="https://www.PMI.org/certifications"
                          target="_blank"
                          className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
                        >
                          {lang === "ne"
                            ? "PMI® प्रमाणीकरण"
                            : " PMI® Certifications"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="https://www.PMI.org/-/media/PMI®/documents/public/pdf/certifications/generic-certification-handbook.pdf"
                          target="_blank"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "PMI® प्रमाणीकरण गाइड"
                            : "PMI® Certifications Guide"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="https://www.PMI.org/certifications/certification-resources/maintain/earn-pdus"
                          target="_blank"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne" ? "PDU दावी गर्नुहोस्" : "Claim PDUs"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "स्रोतहरू" : "Resources"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="https://www.PMI.org/standards"
                          target="_blank"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "PMI® मानक पुस्तकालय"
                            : "PMI® Standards Library"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="https://www.projectmanagement.com/"
                          target="_blank"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          ProjectManagement.com
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Mentorship */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne" ? "मार्गदर्शन" : "Mentorship"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne"
                        ? "मार्गदर्शन कार्यक्रम"
                        : "Mentorship Program"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/mentorship"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "मेन्टर/मेन्टी बन्नुहोस्"
                            : "Become a Mentor/Mentee"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/mentor-directory"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "मेन्टर डाइरेक्टरी"
                            : "Mentor Directory"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Membership */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne" ? "सदस्यता" : "Membership"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "सदस्यको मूल्य" : "Member Value"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/why-join"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "PMI® सदस्यता बारे"
                            : "About PMI® Membership"}
                        </Link>
                      </li>
                      <li className="hidden">
                        <Link
                          href="/why-join"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "किन PMI® नेपालमा जोडिने?"
                            : "Why Join PMI® Nepal?"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Volunteering */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne" ? "स्वयम्सेवा" : "Volunteering"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "सहभागी हुनुहोस्" : "Get Involved"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/open-roles"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "च्याप्टर स्वयंसेवक बन्नुहोस्"
                            : "Become a Chapter Volunteer"}
                        </Link>
                      </li>
                      <li className="hidden">
                        <Link
                          href="/open-roles"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "खुला भूमिकाहरूको लागि आवेदन दिनुहोस्"
                            : "Apply for Open Roles"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Events */}
            <div className="group h-full flex items-center">
              <button className="flex items-center gap-1.5 font-bold text-[15px] text-[#111111] hover:text-[#4f17a8] h-full border-b-4 border-transparent hover:border-[#4f17a8] transition-all">
                {lang === "ne" ? "कार्यक्रमहरू" : "Events"}{" "}
                <ChevronDown className="w-4 h-4 text-gray-400 group-hover:text-[#4f17a8]" />
              </button>
              <div className="absolute left-0 top-full w-full bg-white border-b border-gray-200 shadow-lg hidden group-hover:block transition-all opacity-0 group-hover:opacity-100 z-50">
                <div className="max-w-[1400px] mx-auto px-4 py-8 grid grid-cols-4 gap-8">
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne"
                        ? "अन्वेषण गर्नुहोस् र सिक्नुहोस्"
                        : "Explore & Learn"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/events"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "कार्यक्रम क्यालेन्डर"
                            : "Event Calendar"}
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/survey"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne" ? "सर्वेक्षण" : "Community Survey"}
                        </Link>
                      </li>
                      <li className="hidden">
                        <Link
                          href="/past-events"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "विगतका कार्यक्रमहरू र मिडिया ग्यालेरी"
                            : "Past Events & Media Gallery"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#4f17a8] mb-4 text-sm uppercase tracking-wider">
                      {lang === "ne" ? "आगामी कार्यक्रमहरू" : "Upcoming Events"}
                    </h4>
                    <ul className="space-y-3">
                      <li>
                        <Link
                          href="/events?filter=upcoming"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "आगामी कार्यक्रमहरू अन्वेषण गर्नुहोस्"
                            : "Explore Upcoming Events"}
                        </Link>
                      </li>                      
                      <li>
                        <Link
                          href="/speaker-opportunities"
                          className="text-gray-600 hover:text-[#4f17a8] text-sm font-medium"
                        >
                          {lang === "ne"
                            ? "वक्ता अवसरहरू"
                            : "Speaker Opportunities"}
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Menu Header */}
          <div className="lg:hidden h-[70px] flex items-center justify-between">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <Image
                src="/logo.png"
                alt="PMI® Nepal Chapter Logo"
                width={160}
                height={60}
                className="h-10 w-auto object-contain hover:opacity-95 transition-opacity"
                priority
              />
            </Link>

            <div className="flex items-center gap-4">
              <div className="flex bg-gray-100 p-0.5 rounded-md border border-gray-200 scale-90">
                <button
                  onClick={() => toggleLanguage("en")}
                  className={`px-3 py-1 text-xs font-bold rounded transition-colors ${lang === "en" ? "bg-white shadow-sm text-[#4f17a8]" : "text-gray-500"}`}
                >
                  EN
                </button>
                <button
                  onClick={() => toggleLanguage("ne")}
                  className={`px-3 py-1 text-xs font-bold rounded transition-colors ${lang === "ne" ? "bg-white shadow-sm text-[#4f17a8]" : "text-gray-500"}`}
                >
                  नेपा
                </button>
              </div>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#111111] p-1 focus:outline-none z-50 relative"
                aria-label="Toggle Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-7 h-7" />
                ) : (
                  <Menu className="w-7 h-7" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer / Dropdown Menu (Full Screen White Overlay) */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 bg-white z-40 overflow-y-auto px-6 pt-24 pb-12 space-y-6 text-[#111111]">
          {/* Search Bar inside Mobile Menu */}
          <form
            onSubmit={handleSearchSubmit}
            className="relative flex items-center"
          >
            <Search className="w-4 h-4 absolute left-3 text-gray-400 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={lang === "ne" ? "खोज्नुहोस्..." : "Search…"}
              className="w-full pl-9 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#4f17a8] bg-gray-50 text-[#111111]"
            />
          </form>

          {/* Quick Links Section */}
          <div>
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Quick Links
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/"
                className="font-semibold text-gray-800 hover:text-[#4f17a8] py-2 px-3 rounded-lg bg-gray-50 text-sm"
              >
                {lang === "ne" ? "गृहपृष्ठ" : "Home"}
              </Link>
              <Link
                href="/news"
                className="font-semibold text-gray-800 hover:text-[#4f17a8] py-2 px-3 rounded-lg bg-gray-50 text-sm"
              >
                {lang === "ne" ? "समाचार र ब्लग" : "News & Blogs"}
              </Link>
              <Link
                href="/contact"
                className="font-semibold text-gray-800 hover:text-[#4f17a8] py-2 px-3 rounded-lg bg-gray-50 text-sm"
              >
                {lang === "ne" ? "सम्पर्क" : "Contact"}
              </Link>
              <Link
                href="https://pmjobs.PMI.org/"
                target="_blank"
                className="font-semibold text-gray-800 hover:text-[#4f17a8] py-2 px-3 rounded-lg bg-gray-50 text-sm"
              >
                {lang === "ne" ? "रोजगारी" : "Jobs"}
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100"></div>

          {/* Our Chapter Section */}
          <div>
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Our Chapter
            </div>
            <div className="flex flex-col space-y-3">
              <Link
                href="/about"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "PMI® नेपाल बारे" : "About PMI® Nepal"}
              </Link>
              <Link
                href="/board"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "सञ्चालक समिति" : "Board of Directors"}
              </Link>
              <Link
                href="/past-presidents"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "पूर्व अध्यक्षहरू" : "Past Presidents"}
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100"></div>

          {/* Professional Development */}
          <div>
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Professional Development
            </div>
            <div className="flex flex-col space-y-3">
              <Link
                href="https://www.PMI.org/certifications"
                target="_blank"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "PMI® प्रमाणीकरण" : " PMI® Certifications"}
              </Link>
              <Link
                href="https://www.PMI.org/-/media/PMI®/documents/public/pdf/certifications/generic-certification-handbook.pdf"
                target="_blank"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "PMI® प्रमाणीकरण गाइड" : "Certifications Guide"}
              </Link>
              <Link
                href="https://www.PMI.org/certifications/certification-resources/maintain/earn-pdus"
                target="_blank"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "PDU दावी गर्नुहोस्" : "Claim PDUs"}
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100"></div>

          {/* Mentorship Section */}
          <div>
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Mentorship
            </div>
            <div className="flex flex-col space-y-3">
              <Link
                href="/mentorship"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne"
                  ? "मेन्टर/मेन्टी बन्नुहोस्"
                  : "Become a Mentor/Mentee"}
              </Link>
              <Link
                href="/mentor-directory"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "मेन्टर डाइरेक्टरी" : "Mentor Directory"}
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100"></div>

          {/* Membership & Volunteering */}
          <div>
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Membership & Volunteering
            </div>
            <div className="flex flex-col space-y-3">
              <Link
                href="/why-join"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne"
                  ? "किन PMI® नेपालमा जोडिने?"
                  : "Why Join PMI® Nepal?"}
              </Link>
              <Link
                href="/open-roles"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne"
                  ? "च्याप्टर स्वयंसेवक बन्नुहोस्"
                  : "Become a Chapter Volunteer"}
              </Link>
            </div>
          </div>

          <div className="border-t border-gray-100"></div>

          {/* Events Section */}
          <div className="pb-12">
            <div className="text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-3">
              Events
            </div>
            <div className="flex flex-col space-y-3">
              <Link
                href="/events"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "कार्यक्रम क्यालेन्डर" : "Event Calendar"}
              </Link>
              <Link
                href="/past-events"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "विगतका कार्यक्रमहरू" : "Past Events"}
              </Link>
              <Link
                href="/survey"
                className="text-sm font-medium text-gray-700 hover:text-[#4f17a8] py-1"
              >
                {lang === "ne" ? "सर्वेक्षण" : "Community Survey"}
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function Header() {
  return (
    <Suspense
      fallback={
        <div className="h-[120px] bg-white border-b border-gray-100 animate-pulse" />
      }
    >
      <HeaderContent />
    </Suspense>
  );
}
