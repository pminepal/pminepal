import { createCourse } from "@/app/actions/courses";
import { CreateCourseForm } from "@/components/admin/CreateCourseForm";

export default function NewCoursePage() {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-2xl font-normal text-[#1d2327]">Add New Course</h1>
      </div>

      <CreateCourseForm createAction={createCourse} />
    </div>
  );
}
