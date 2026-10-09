import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateEvent } from "@/app/actions/events";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditEventForm } from "@/components/admin/EditEventForm";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.event.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  // Convert Date to string for the form component
  const formData = {
    ...item,
    date: item.date ? item.date.toISOString() : "",
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <Link href="/admin/dashboard/events" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-normal text-[#1d2327]">Edit Event</h1>
      </div>

      <EditEventForm initialData={formData} updateAction={updateEvent} />
    </div>
  );
}
