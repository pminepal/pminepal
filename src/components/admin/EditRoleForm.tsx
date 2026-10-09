"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React from "react";

interface RoleData {
  id: string;
  title: string;
  description: string;
  requirements: string | null;
  status: string;
}

type ActionResult = { success: boolean; message?: string; error?: string };

interface EditRoleFormProps {
  initialData: RoleData;
  updateAction: (id: string, formData: FormData) => Promise<ActionResult>;
}

export function EditRoleForm({ initialData, updateAction }: EditRoleFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await updateAction(initialData.id, formData);
      if (res.success) {
        toast.success(res.message || "Volunteer role updated successfully");
        redirect("/admin/dashboard/roles");
      } else {
        toast.error(res.error || "Failed to update volunteer role");
        return { error: res.error };
      }
    },
    null
  );

  return (
    <form action={formAction} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Role Title</label>
        <input type="text" name="title" defaultValue={initialData.title} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
        <RichTextEditor name="description" value={initialData.description || ""} disabled={isPending} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Requirements (one per line)</label>
        <RichTextEditor name="requirements" value={initialData.requirements || ""} disabled={isPending} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Status</label>
        <select name="status" defaultValue={initialData.status} disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none bg-white disabled:opacity-50">
          <option value="OPEN">Open</option>
          <option value="CLOSED">Closed</option>
        </select>
      </div>
      <div className="pt-4">
        <button 
          type="submit" 
          disabled={isPending}
          className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Updating..." : "Update Role"}
        </button>
      </div>
    </form>
  );
}