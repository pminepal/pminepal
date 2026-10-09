import { createSpeaker } from "@/app/actions/dynamic";
import { CreateSpeakerForm } from "@/components/admin/CreateSpeakerForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewSpeakerPage() {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/speakers" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Add Speaker Opportunity</h1>
      </div>

      <CreateSpeakerForm createAction={createSpeaker} />
    </div>
  );
}
