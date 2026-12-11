"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Upload } from "lucide-react";
import {
  createChapterDocumentUploadUrl,
  saveChapterDocument,
  uploadChapterDocumentLocally,
} from "@/app/actions/chapterDocuments";

const ACCEPT =
  ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

export function ChapterDocumentUploadForm() {
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, setIsPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const file = formData.get("file") as File | null;
    const title = ((formData.get("title") as string) || "").trim();

    if (!file || file.size === 0) {
      toast.error("Please choose a PDF or Word file");
      return;
    }

    setIsPending(true);
    try {
      const prep = await createChapterDocumentUploadUrl(file.name, file.size);
      if (!prep.success) throw new Error(prep.error);

      let res: { success: boolean; message?: string; error?: string };
      if (prep.mode === "signed") {
        // Upload straight to storage so large files skip the server body limit.
        const upload = await fetch(prep.signedUrl, {
          method: "PUT",
          headers: { "Content-Type": prep.contentType, "x-upsert": "false" },
          body: file,
        });
        if (!upload.ok) {
          const text = await upload.text().catch(() => "");
          throw new Error(`Upload failed (${upload.status}) ${text}`.trim());
        }
        res = await saveChapterDocument({ title, path: prep.path, fileName: file.name, fileSize: file.size });
      } else {
        res = await uploadChapterDocumentLocally(formData);
      }

      if (!res.success) throw new Error(res.error);
      toast.success(res.message || "Document uploaded");
      formRef.current?.reset();
      router.refresh();
    } catch (err) {
      toast.error((err as Error).message || "Upload failed");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
      <div className="flex-1 w-full">
        <label className="block text-sm font-semibold text-gray-700 mb-1">Document Title</label>
        <input
          type="text"
          name="title"
          placeholder="e.g. PMI Nepal Chapter By Laws 2026"
          disabled={isPending}
          className="w-full border border-gray-300 p-2.5 rounded-lg focus:border-[#005E9E] focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
        />
      </div>
      <div className="flex-1 w-full">
        <label className="block text-sm font-semibold text-gray-700 mb-1">File (PDF or Word, max 20MB)</label>
        <input
          type="file"
          name="file"
          accept={ACCEPT}
          required
          disabled={isPending}
          className="w-full border border-gray-300 p-2 rounded-lg bg-gray-50 focus:border-[#005E9E] outline-none disabled:opacity-50"
        />
      </div>
      <button
        type="submit"
        disabled={isPending}
        className="bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors whitespace-nowrap h-[46px] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        <Upload className="w-4 h-4" />
        {isPending ? "Uploading..." : "Upload"}
      </button>
    </form>
  );
}
