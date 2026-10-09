import { getCourses } from "@/app/actions/courses";

import { BookOpen } from "lucide-react";
import { getPaymentSettings } from "../actions/payments";
import { CourseCardClient } from "./CourseCardClient";

// Course availability is managed from the admin dashboard. Do not serve a
// previously generated public page after a course is deleted or restored.
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const { courses } = await getCourses();
  const paymentSettings = await getPaymentSettings();

  return (
    <div className="min-h-screen bg-gray-50 pt-12 pb-24">
      <div className="max-w-[1400px] mx-auto px-4">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center max-w-2xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#002B49] mb-4">
              Professional Certification Courses
            </h1>
            <p className="text-lg text-center text-gray-600">
              Elevate your career with official PMI® curriculum and world-class
              instructors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses && courses.length > 0 ? (
              courses.map((course, i) => (
                <CourseCardClient
                  key={course.id}
                  course={course}
                  index={i}
                  paymentSettings={paymentSettings}
                />
              ))
            ) : (
              <div className="col-span-full text-center py-24 bg-white rounded-2xl border border-gray-100">
                <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-700 mb-2">
                  No Courses Available
                </h3>
                <p className="text-gray-500">
                  We are currently preparing new professional courses. Stay
                  tuned!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
