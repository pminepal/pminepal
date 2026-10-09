import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateMentor } from "@/app/actions/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditMentorForm } from "@/components/admin/EditMentorForm";

export default async function EditMentorPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.mentor.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/mentors" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Edit Mentor</h1>
      </div>

      <EditMentorForm initialData={item} updateAction={updateMentor} />
    </div>
  );
}
