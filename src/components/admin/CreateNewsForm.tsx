"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React, { startTransition } from "react";
import { compressImage } from "@/lib/imageCompression";
import { ImageUploadPreview } from "@/components/admin/ImageUploadPreview";

type ActionResult = { success: boolean; message?: string; error?: string };

interface CreateNewsFormProps {
  createAction: (formData: FormData) => Promise<ActionResult>;
}

export function CreateNewsForm({ createAction }: CreateNewsFormProps) {

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const imageFile = formData.get("file") as File;
    if (imageFile && imageFile.size > 0) {
      const compressedFile = await compressImage(imageFile);
      formData.set("file", compressedFile);
    }
    startTransition(() => {
      formAction(formData);
    });
  };

  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await createAction(formData);
      if (res.success) {
        toast.success(res.message || "News article created successfully");
        redirect("/admin/dashboard/news");
      } else {
        toast.error(res.error || "Failed to create news article");
        return { error: res.error };
      }
    },
    null
  );

  return (
    <form action={formAction} onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-6">
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Title</label>
        <input type="text" name="title" required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Image Upload</label>
        <ImageUploadPreview name="file" disabled={isPending} />
      </div>
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Content</label>
        <RichTextEditor name="content" value="" disabled={isPending} />
      </div>
      <div className="flex items-center gap-2">
        <input type="checkbox" name="isPublished" value="true" defaultChecked id="publish" disabled={isPending} className="w-4 h-4 rounded border-gray-300 text-[#005E9E]" />
        <label htmlFor="publish" className="text-sm font-semibold text-gray-700">Publish immediately</label>
      </div>
      <div className="pt-4">
        <button 
          type="submit" 
          disabled={isPending}
          className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? "Saving..." : "Save Article"}
        </button>
      </div>
    </form>
  );
}
