"use client";

import { useState, startTransition, useActionState } from "react";
import { toast } from "sonner";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { updateHeroImages } from "@/app/actions/hero";

export default function HeroSettingsClient({ initialUrls }: { initialUrls: string[] }) {
  const [urls, setUrls] = useState<string[]>(initialUrls);
  
  const [, formAction, isPending] = useActionState(
    async (prevState: unknown, formData: FormData) => {
      const res = await updateHeroImages(formData);
      if (res.success) {
        toast.success(res.message);
        // Refresh handled by revalidatePath in action
      } else {
        toast.error(res.error);
      }
      return res;
    },
    null
  );

  const handleUpload = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("image") as File;
    
    if (!file || file.size === 0) {
      toast.error("Please select an image first");
      return;
    }

    toast.loading("Preparing upload...", { id: "hero-upload" });
    try {
      formData.set("image", file);
      toast.loading("Uploading image...", { id: "hero-upload" });
      startTransition(() => {
        formAction(formData);
        toast.dismiss("hero-upload");
        form.reset();
      });
    } catch {
      toast.error("Failed to process image", { id: "hero-upload" });
    }
  };

  const handleDelete = (url: string) => {
    if (!confirm("Are you sure you want to remove this image?")) return;
    const formData = new FormData();
    formData.append("deleteUrl", url);
    startTransition(() => {
      formAction(formData);
      setUrls(prev => prev.filter(u => u !== url));
    });
  };

  return (
    <div className="flex justify-between gap-8">
      
      {/* Gallery Section */}
      <div className="bg-white p-6 w-full rounded-2xl shadow-sm border border-gray-100">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-bold text-lg">Current Images ({urls.length})</h2>
          <form onSubmit={handleUpload} className="shrink-0">
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#4f17a8] px-5 py-3 font-bold text-white transition-colors hover:bg-[#3a0f7e] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
              <Upload className="h-5 w-5" />
              <span>{isPending ? "Processing..." : "Upload Image"}</span>
              <input
                type="file"
                name="image"
                accept="image/*"
                required
                disabled={isPending}
                onChange={(event) => event.currentTarget.form?.requestSubmit()}
                className="sr-only"
              />
            </label>
          </form>
        </div>
        {urls.length === 0 ? (
          <div className="text-center py-10 text-gray-500 flex flex-col items-center">
            <ImageIcon className="w-12 h-12 text-gray-300 mb-3" />
            <p>No hero images found.</p>
            <p className="text-sm mt-1">Upload an image to get started.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {urls.map((url, i) => (
              <div key={url + i} className="relative group aspect-video rounded-lg overflow-hidden border border-gray-200 bg-gray-50">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Hero ${i+1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => handleDelete(url)}
                    disabled={isPending}
                    className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
