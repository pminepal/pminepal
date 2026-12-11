import { FileText, Plus, Trash2, Eye } from "lucide-react";
import { revalidatePath } from "next/cache";
import { getChapterDocuments, deleteChapterDocument } from "@/app/actions/chapterDocuments";
import { ChapterDocumentUploadForm } from "@/components/admin/ChapterDocumentUploadForm";
import { fileLabel, formatFileSize, viewUrl } from "@/lib/chapterDocuments";

export const revalidate = 0;

export default async function ChapterBylawsAdminPage() {
  const { documents, error } = await getChapterDocuments();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    if (id) {
      await deleteChapterDocument(id);
      revalidatePath("/admin/dashboard/bylaws");
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111]">Chapter By Laws</h1>
          <p className="text-gray-500 font-medium mt-1">
            Upload PDF or Word documents. They are listed on the public Chapter By Laws page.
          </p>
        </div>
        <a
          href="/chapter-bylaws"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm font-bold text-[#005E9E] hover:underline"
        >
          View public page
        </a>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Plus className="w-5 h-5 text-[#005E9E]" /> Add Document
        </h2>
        <ChapterDocumentUploadForm />
      </div>

      {error ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-red-500 font-medium">
          {error}
        </div>
      ) : documents.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center">
          <FileText className="w-12 h-12 text-gray-300 mb-4" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">No documents yet</h3>
          <p className="text-gray-500">Upload the chapter by laws using the form above.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 divide-y divide-gray-100">
          {documents.map((doc) => (
            <div key={doc.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5">
              <div className="w-11 h-11 rounded-xl bg-[#005E9E]/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-5 h-5 text-[#005E9E]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-[#111111] truncate">{doc.title}</p>
                <p className="text-sm text-gray-500 truncate">
                  {fileLabel(doc.fileType, doc.fileName)} · {formatFileSize(doc.fileSize)} · {doc.fileName} ·{" "}
                  {doc.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={viewUrl(doc.url, doc.fileType, doc.fileName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 flex items-center gap-1.5"
                >
                  <Eye className="w-4 h-4" /> View
                </a>
                <form action={handleDelete}>
                  <input type="hidden" name="id" value={doc.id} />
                  <button
                    type="submit"
                    className="px-3 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm font-bold flex items-center gap-1.5"
                  >
                    <Trash2 className="w-4 h-4" /> Delete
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
