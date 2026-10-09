/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { CourseEnrollModal } from "@/components/courses/CourseEnrollModal";

interface CourseCardClientProps {
  course: {
    id: string;
    title: string;
    description: string;
    instructor: string;
    duration: string;
    price: number;
    imageUrl: string | null;
  };
  index: number;
  paymentSettings: any;
}

export function CourseCardClient({ course, index, paymentSettings }: CourseCardClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const gradients = [
    { bg: "bg-[#11052C]", text: "text-white", border: "border-transparent", btnBorder: "border-white", btnHover: "hover:bg-white hover:text-[#11052C]", highlight: "text-[#c084fc]" },
    { bg: "bg-[#F9F7F5]", text: "text-[#111111]", border: "border-[#E5E0DB]", btnBorder: "border-[#111111]", btnHover: "hover:bg-[#111111] hover:text-white", highlight: "text-[#4f17a8]" },
    { bg: "bg-[#015C6B]", text: "text-white", border: "border-transparent", btnBorder: "border-white", btnHover: "hover:bg-white hover:text-[#015C6B]", highlight: "text-[#4DE1FE]" },
  ];
  const theme = gradients[index % gradients.length];

  return (
    <>
      <div className={`${theme.bg} rounded-3xl shadow-xl flex flex-col group relative overflow-hidden transition-transform hover:-translate-y-1 ${theme.border} border`}>
        {/* Background gradient effects for dark cards */}
        {index % 3 !== 1 && (
          <div className="absolute inset-0 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] pointer-events-none" />
        )}
        
        <div className="p-8 flex-1 flex flex-col relative z-10">
          <div className="mb-8">
            <span className={`inline-block px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase border ${theme.btnBorder} ${theme.text}`}>
              COURSE
            </span>
          </div>

          <h2 className={`text-4xl font-extrabold mb-4 ${theme.text} group-hover:${theme.highlight} transition-colors`}>
            {course.title}
          </h2>
          <h3 className={`text-xl font-bold mb-4 ${theme.text}`}>
            {course.instructor}
          </h3>

          <div className={`text-sm font-semibold mb-6 opacity-90 ${theme.text}`}>
            {course.duration}
          </div>

          <div 
            className={`[&_strong]:text-current [&_p]:text-current [&_h1]:text-current [&_h2]:text-current [&_h3]:text-current [&_li]:text-current prose prose-sm max-w-none flex-1 mb-10 line-clamp-4 ${theme.text} opacity-80 text-justify tracking-tighter`}
            dangerouslySetInnerHTML={{ __html: course.description }}
          />

          <div className="mt-auto">
            <button
              onClick={() => setIsModalOpen(true)}
              className={`w-full py-4 rounded-full font-bold transition-colors border-2 ${theme.btnBorder} ${theme.text} ${theme.btnHover}`}
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      <CourseEnrollModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        course={course} 
        paymentSettings={paymentSettings} 
      />
    </>
  );
}
