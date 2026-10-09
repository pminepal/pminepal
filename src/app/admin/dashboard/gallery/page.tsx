import { Image as ImageIcon, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import { getGalleryImages, createGalleryImage, deleteGalleryImage } from "@/app/actions/dynamic";
import { GalleryUploadForm } from "@/components/admin/GalleryUploadForm";
import { promises as fs } from "fs";
import path from "path";
import crypto from "crypto";

export const revalidate = 0;

export default async function GalleryAdminPage() {
  const { images, error } = await getGalleryImages();

  async function handleUpload(formData: FormData) {
    "use server";
    const file = formData.get("file") as File | null;
    const url = formData.get("url") as string;
    const caption = formData.get("caption") as string;

    let finalUrl = url?.trim();

    if (file && file.size > 0) {
      const bytes = await file.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const ext = path.extname(file.name) || ".jpg";
      const filename = `${crypto.randomUUID()}${ext}`;
      const filepath = path.join(process.cwd(), "public", "uploads", filename);
      await fs.writeFile(filepath, buffer);
      finalUrl = `/uploads/${filename}`;
    }

    if (finalUrl) {
      await createGalleryImage({ url: finalUrl, caption: caption?.trim() });
    }
  }

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    if (id) {
      await deleteGalleryImage(id);
    }
  }

  if (error) {
    return (
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#111111]">Media Library</h1>
            <p className="text-gray-500 font-medium mt-1">Manage gallery images and assets.</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-red-500 font-medium">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">Media Library</h1>
          <p className="text-gray-500 font-medium mt-1">Manage gallery images and assets.</p>
        </div>
      </div>

      {/* Upload Form */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-[#005E9E]" /> Add Media
        </h2>
        <GalleryUploadForm uploadAction={handleUpload} />
      </div>

      {images?.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center">
          <ImageIcon className="w-12 h-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No media found</h3>
          <p className="text-gray-500 mb-6">Upload some images using the form above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {images?.map((img) => (
            <div key={img.id} className="group relative bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden aspect-square">
              {img.url.includes("youtube.com") || img.url.includes("youtu.be") ? (
                <div className="absolute inset-0 flex items-center justify-center bg-black text-white text-sm font-bold">YouTube video</div>
              ) : <Image src={img.url} alt={img.caption || "Gallery Image"} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <p className="text-white text-sm font-medium line-clamp-2 mb-3">{img.caption || "No caption"}</p>
                <form action={handleDelete}>
                  <input type="hidden" name="id" value={img.id} />
                  <button type="submit" className="bg-red-500 hover:bg-red-600 text-white w-full py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5">
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
