import { createMentor } from "@/app/actions/dynamic";
import { CreateMentorForm } from "@/components/admin/CreateMentorForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewMentorPage() {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/mentors" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Add Mentor</h1>
      </div>

      <CreateMentorForm createAction={createMentor} />
    </div>
  );
}
