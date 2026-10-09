import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateSponsorship } from "@/app/actions/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditSponsorshipForm } from "@/components/admin/EditSponsorshipForm";

export default async function EditSponsorshipPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.sponsorshipPackage.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/sponsorships" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Edit Sponsorship Package</h1>
      </div>

      <EditSponsorshipForm initialData={item} updateAction={updateSponsorship} />
    </div>
  );
}
