"use client";

import React, { useTransition } from "react";
import { compressImage } from "@/lib/imageCompression";
import { Plus } from "lucide-react";

export function GalleryUploadForm({ uploadAction }: { uploadAction: (formData: FormData) => Promise<void> }) {
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File;
    
    if (file && file.size > 0) {
      const compressed = await compressImage(file);
      formData.set("file", compressed);
    }
    
    startTransition(() => {
      uploadAction(formData);
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Image Upload</label>
        <input type="file" name="file" accept="image/*" disabled={isPending} className="w-full border border-gray-300 p-2 rounded-lg bg-gray-50 focus:border-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <div className="flex-1 w-full">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Caption (Optional)</label>
        <input type="text" name="caption" placeholder="Image description" disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:border-[#005E9E] focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
      </div>
      <button type="submit" disabled={isPending} className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors whitespace-nowrap h-[46px] disabled:opacity-50 disabled:cursor-not-allowed">
        {isPending ? "Uploading..." : "Upload"}
      </button>
    </form>
  );
}
