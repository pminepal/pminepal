/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @next/next/no-img-element */
"use client";

import { useActionState, useState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { Upload, X, User } from "lucide-react";
import React, { startTransition } from "react";
import { compressImage } from "@/lib/imageCompression";

interface BoardMemberData {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  message: string | null;
  imageUrl: string | null;
  email: string | null;
  linkedinUrl: string | null;
  expertise: string | null;
  yearsOfExperience: string | null;
  certifications: string | null;
  order: number;
}

type ActionResult = { success: boolean; message?: string; error?: string };

interface EditBoardMemberFormProps {
  initialData: BoardMemberData;
  updateAction: (id: string, formData: FormData) => Promise<ActionResult>;
}

export function EditBoardMemberForm({
  initialData,
  updateAction,
}: EditBoardMemberFormProps) {
  const [preview, setPreview] = useState<string | null>(initialData.imageUrl);

  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await updateAction(initialData.id, formData);
      if (res.success) {
        toast.success(res.message || "Board member updated successfully");
        redirect("/admin/dashboard/board");
      } else {
        toast.error(res.error || "Failed to update board member");
        return { error: res.error };
      }
    },
    null,
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const imageFile = formData.get("image") as File;
    if (imageFile && imageFile.size > 0) {
      const compressedFile = await compressImage(imageFile);
      formData.set("image", compressedFile);
    }
    startTransition(() => {
      formAction(formData);
    });
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <form
      action={formAction}
      onSubmit={handleSubmit}
      className="flex flex-col md:flex-row gap-6"
    >
      <div className="flex-1 space-y-4">
        <div>
          <input
            type="text"
            name="name"
            defaultValue={initialData.name}
            placeholder="Full Name"
            required
            disabled={isPending}
            className="w-full text-2xl font-bold border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-[#005E9E]/20 focus:border-[#005E9E] outline-none transition-all placeholder:text-gray-400 placeholder:font-normal disabled:opacity-50"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
            Biography / Executive Profile
          </label>
          <RichTextEditor
            name="bio"
            value={initialData.bio || ""}
            disabled={isPending}
          />
        </div>
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">Message for About page</label>
          <textarea name="message" defaultValue={initialData.message || ""} rows={5} disabled={isPending} placeholder="Optional message shown in the About page slider" className="w-full rounded-xl border border-gray-300 p-4 text-sm outline-none transition-all focus:border-[#005E9E] focus:ring-2 focus:ring-[#005E9E]/20 disabled:opacity-50" />
        </div>
      </div>

      <div className="w-full md:w-[320px] flex-shrink-0 space-y-6">
        {/* Photo Upload */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3">
            Profile Photo
          </h2>
          <div className="space-y-3">
            <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-gray-100 border-2 border-dashed border-gray-200 flex items-center justify-center relative group">
              {preview ? (
                <>
                  <img
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setPreview(null)}
                    className="absolute top-1 right-1 bg-black/60 text-white p-1 rounded-full hover:bg-black"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </>
              ) : (
                <div className="text-center text-gray-400">
                  <User className="w-10 h-10 mx-auto opacity-40" />
                  <span className="text-[10px] block mt-1">Upload Photo</span>
                </div>
              )}
            </div>

            <div>
              <label className="cursor-pointer block text-center bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs font-bold py-2.5 px-4 rounded-xl border border-gray-200 transition-colors">
                <Upload className="w-3.5 h-3.5 inline mr-1.5" />
                Change Image File
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleImageChange}
                  disabled={isPending}
                  className="hidden"
                />
              </label>
              {initialData.imageUrl && (
                <input type="hidden" name="imageUrl" value={preview || ""} />
              )}
              <p className="text-[11px] text-gray-400 text-center mt-1">
                Saved directly to Supabase storage bucket
              </p>
            </div>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3">
            Details
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Role / Title
              </label>
              <input
                type="text"
                name="role"
                defaultValue={initialData.role}
                required
                disabled={isPending}
                className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                defaultValue={initialData.email || ""}
                placeholder="e.g., info@PMInepal.org"
                disabled={isPending}
                className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                LinkedIn Profile URL
              </label>
              <input
                type="url"
                name="linkedinUrl"
                defaultValue={initialData.linkedinUrl || ""}
                placeholder="https://linkedin.com/in/..."
                disabled={isPending}
                className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Areas of Expertise
              </label>
              <input
                type="text"
                name="expertise"
                defaultValue={initialData.expertise || ""}
                placeholder="e.g., Agile, SCRUM, Risk Management"
                disabled={isPending}
                className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Experience (Yrs)
                </label>
                <input
                  type="text"
                  name="yearsOfExperience"
                  defaultValue={initialData.yearsOfExperience || ""}
                  placeholder="e.g., 15"
                  disabled={isPending}
                  className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                  Certifications
                </label>
                <input
                  type="text"
                  name="certifications"
                  defaultValue={initialData.certifications || ""}
                  placeholder="e.g., PMP, CSM"
                  disabled={isPending}
                  className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-600 mb-1">
                Display Order (1, 2, 3...)
              </label>
              <input
                type="number"
                name="order"
                defaultValue={initialData.order}
                required
                disabled={isPending}
                className="w-full border border-gray-300 p-2.5 text-sm rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50"
              />
            </div>
          </div>
        </div>

        {/* Actions Card */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="w-full bg-[#005E9E] text-white px-6 py-3 rounded-xl font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed text-sm shadow-md"
          >
            {isPending ? "Updating..." : "Update Member"}
          </button>

          <button
            type="button"
            onClick={() => window.history.back()}
            disabled={isPending}
            className="w-full bg-gray-100 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors text-sm"
          >
            Cancel
          </button>
        </div>
      </div>
    </form>
  );
}
