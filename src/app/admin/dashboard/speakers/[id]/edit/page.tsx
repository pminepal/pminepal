import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateSpeaker } from "@/app/actions/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditSpeakerForm } from "@/components/admin/EditSpeakerForm";

export default async function EditSpeakerPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.speakerOpportunity.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  // Convert Date to string for the form component
  const formData = {
    ...item,
    date: item.date ? item.date.toISOString() : null,
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/speakers" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Edit Speaker Opportunity</h1>
      </div>

      <EditSpeakerForm initialData={formData} updateAction={updateSpeaker} />
    </div>
  );
}
