"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useMemo, useEffect, useState } from "react";
import { FileText, ChevronRight, Search as SearchIcon } from "lucide-react";

import { searchablePages } from "@/lib/searchData";

function SearchResultsContent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [dynamicResults, setDynamicResults] = useState<typeof searchablePages>([]);

  useEffect(() => {
    let active = true;
    fetch(`/api/search?q=${encodeURIComponent(query)}`).then((response) => response.json()).then((items) => { if (active) setDynamicResults(items as typeof searchablePages); });
    return () => { active = false; };
  }, [query]);
  
  // Compute results directly during render using useMemo instead of useEffect + setState
  const results = useMemo(() => {
    if (!query.trim()) {
      return searchablePages;
    }
    
    const searchTerm = query.toLowerCase();
    const staticResults = searchablePages.filter(page =>
      page.title.toLowerCase().includes(searchTerm) || 
      page.snippet.toLowerCase().includes(searchTerm) ||
      page.path.toLowerCase().includes(searchTerm)
    );
    return [...staticResults, ...dynamicResults].filter((item, index, all) => all.findIndex((candidate) => candidate.title === item.title && candidate.path === item.path) === index);
  }, [query, dynamicResults]);

  return (
    <div className="min-h-screen bg-[#f9f9fa] font-sans text-[#333333]">
      
      {/* Top Banner Header */}
      <section className="bg-gradient-to-r from-[#1a0b36] via-[#31115c] to-[#0f172a] py-20 text-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-[#F37021] font-bold text-xs tracking-widest uppercase mb-3 block">
            SITE SEARCH
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-3">
            Results for <span className="text-gray-300">&ldquo;{query}&rdquo;</span>
          </h1>
          <p className="text-gray-400 text-sm">
            {results.length} {results.length === 1 ? 'result' : 'results'} found
          </p>
        </div>
      </section>

      {/* Main Results Listing */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          
          <p className="text-sm text-gray-500 mb-8">
            Showing <span className="font-bold text-[#111111]">{results.length}</span> of <span className="font-bold text-[#111111]">{results.length}</span> results for <span className="font-semibold">&ldquo;{query}&rdquo;</span>
          </p>

          <div className="space-y-6">
            {results.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100 shadow-sm">
                <SearchIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-[#111111] mb-2">No matching pages found</h3>
                <p className="text-gray-500 text-sm mb-6">Try searching with a different keyword or check your spelling.</p>
                <Link href="/" className="inline-block bg-[#4f17a8] text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-[#004a7c] transition-colors">
                  Return to Home
                </Link>
              </div>
            ) : (
              results.map((item, index) => (
                <Link 
                  key={index} 
                  href={item.path}
                  className="bg-white rounded-2xl p-8 border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:border-[#4f17a8]/40 hover:-translate-y-0.5 transition-all group"
                >
                  <div className="flex items-start gap-5">
                    <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#6b21a8] flex items-center justify-center flex-shrink-0 mt-1">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="inline-block text-[10px] font-bold text-[#F37021] tracking-widest uppercase mb-1">
                        {item.category}
                      </span>
                      <h2 className="text-xl font-extrabold text-[#111111] group-hover:text-[#4f17a8] transition-colors mb-2">
                        {item.title}
                      </h2>
                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-2">
                        {item.snippet}
                      </p>
                    </div>
                  </div>

                  <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-[#4f17a8] group-hover:text-white transition-all flex-shrink-0 self-center md:self-auto">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </Link>
              ))
            )}
          </div>

        </div>
      </section>

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#f9f9fa] animate-pulse" />}>
      <SearchResultsContent />
    </Suspense>
  );
}
