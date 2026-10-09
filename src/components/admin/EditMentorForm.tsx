"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React from "react";
import { ImageUploadPreview } from "@/components/admin/ImageUploadPreview";

interface MentorData {
  id: string;
  name: string;
  title: string;
  company: string | null;
  bio: string | null;
  expertise: string | null;
  linkedinUrl: string | null;
  imageUrl: string | null;
  isActive: boolean;
}

type ActionResult = { success: boolean; message?: string; error?: string };

interface EditMentorFormProps {
  initialData: MentorData;
  updateAction: (id: string, formData: FormData) => Promise<ActionResult>;
}

export function EditMentorForm({ initialData, updateAction }: EditMentorFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await updateAction(initialData.id, formData);
      if (res.success) {
        toast.success(res.message || "Mentor updated successfully");
        redirect("/admin/dashboard/mentors");
      } else {
        toast.error(res.error || "Failed to update mentor");
        return { error: res.error };
      }
    },
    null
  );

  return (
    <form action={formAction} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Name</label>
          <input type="text" name="name" defaultValue={initialData.name} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Job Title</label>
          <input type="text" name="title" defaultValue={initialData.title} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Company</label>
          <input type="text" name="company" defaultValue={initialData.company || ""} disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Expertise (comma separated)</label>
          <input type="text" name="expertise" defaultValue={initialData.expertise || ""} disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">LinkedIn URL</label>
          <input type="url" name="linkedinUrl" defaultValue={initialData.linkedinUrl || ""} disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1">Replace profile image</label>
          <ImageUploadPreview name="file" currentUrl={initialData.imageUrl} disabled={isPending} />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Bio</label>
        <RichTextEditor name="bio" value={initialData.bio || ""} disabled={isPending} />
      </div>

      <div className="flex items-center gap-2">
        <input type="checkbox" name="isActive" value="true" defaultChecked={initialData.isActive} id="isActive" disabled={isPending} className="w-4 h-4 rounded border-gray-300 text-[#005E9E]" />
        <label htmlFor="isActive" className="text-sm font-semibold text-gray-700">Active Mentor</label>
      </div>
      
      <div className="pt-4">
        <button 
          type="submit" 
          disabled={isPending}
          className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Updating..." : "Update Mentor"}
        </button>
      </div>
    </form>
  );
}
