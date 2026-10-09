import { getCourseEnrollments } from "@/app/actions/enrollments";
import { EnrollmentsTable } from "@/components/admin/EnrollmentsTable";

export const revalidate = 0;

export default async function EnrollmentsPage() {
  const { enrollments } = await getCourseEnrollments();
  
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Course Enrollments</h2>
          <p className="text-gray-500 text-sm mt-1">Review and manage student course registrations and payments.</p>
        </div>
      </div>

      <EnrollmentsTable initialEnrollments={enrollments} />
    </div>
  );
}
