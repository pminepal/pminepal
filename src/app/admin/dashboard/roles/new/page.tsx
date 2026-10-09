import { createRole } from "@/app/actions/dynamic";
import { CreateRoleForm } from "@/components/admin/CreateRoleForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewRolePage() {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/roles" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Add Volunteer Role</h1>
      </div>

      <CreateRoleForm createAction={createRole} />
    </div>
  );
}
