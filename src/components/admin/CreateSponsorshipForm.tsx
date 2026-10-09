"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React from "react";

type ActionResult = { success: boolean; message?: string; error?: string };

interface CreateSponsorshipFormProps {
  createAction: (formData: FormData) => Promise<ActionResult>;
}

export function CreateSponsorshipForm({ createAction }: CreateSponsorshipFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await createAction(formData);
      if (res.success) {
        toast.success(res.message || "Sponsorship package created successfully");
        redirect("/admin/dashboard/sponsorships");
      } else {
        toast.error(res.error || "Failed to create sponsorship package");
        return { error: res.error };
      }
    },
    null
  );

  return (
    <form action={formAction} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Package Name</label>
        <input type="text" name="name" required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Price (Rs.)</label>
        <input type="number" name="price" required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
        <RichTextEditor name="description" value="" disabled={isPending} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Benefits (Comma separated)</label>
        <RichTextEditor name="benefits" value="" disabled={isPending} />
      </div>
      
      <div className="flex items-center gap-2">
        <input type="checkbox" name="isAvailable" value="true" defaultChecked id="isAvailable" disabled={isPending} className="w-4 h-4 rounded border-gray-300 text-[#005E9E]" />
        <label htmlFor="isAvailable" className="text-sm font-semibold text-gray-700">Available for Purchase</label>
      </div>
      
      <div className="pt-4">
        <button 
          type="submit" 
          disabled={isPending}
          className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Saving..." : "Save Package"}
        </button>
      </div>
    </form>
  );
}