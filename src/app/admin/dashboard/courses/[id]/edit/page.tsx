import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateCourse } from "@/app/actions/courses";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditCourseForm } from "@/components/admin/EditCourseForm";

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.course.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <Link href="/admin/dashboard/courses" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-normal text-[#1d2327]">Edit Course</h1>
      </div>

      <EditCourseForm initialData={item} updateAction={updateCourse} />
    </div>
  );
}
