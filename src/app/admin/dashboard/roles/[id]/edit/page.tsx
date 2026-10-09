import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateRole } from "@/app/actions/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditRoleForm } from "@/components/admin/EditRoleForm";

export default async function EditRolePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.volunteerRole.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/roles" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Edit Volunteer Role</h1>
      </div>

      <EditRoleForm initialData={item} updateAction={updateRole} />
    </div>
  );
}
