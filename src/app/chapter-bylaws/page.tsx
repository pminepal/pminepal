import { FileText, Download, Eye, ScrollText } from "lucide-react";
import { getChapterDocuments } from "@/app/actions/chapterDocuments";
import { downloadUrl, fileLabel, formatFileSize, viewUrl } from "@/lib/chapterDocuments";

export const revalidate = 0;

export const metadata = {
  title: "Chapter By Laws | PMI® Nepal Chapter",
  description: "Read and download the PMI® Nepal Chapter by laws and governing documents.",
};

export default async function ChapterBylawsPage() {
  // Falls back to an empty list if the database is unavailable, so the page never errors.
  const { documents } = await getChapterDocuments();

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-[#111111] selection:bg-[#4f17a8] selection:text-white">
      <section className="pt-24 pb-16 bg-[linear-gradient(135deg,#00284a_0%,#1a0a3d_49%,#4f17a8_77%,#ff6f00_100%)] text-white border-b border-[#004a7c] text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#F37021]/20 to-transparent rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3"></div>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in-up">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
            <ScrollText className="w-8 h-8 text-[#F37021]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight">Chapter By Laws</h1>
          <p className="text-xl text-white/80 text-center leading-relaxed max-w-2xl mx-auto">
            The by laws and governing documents of the PMI® Nepal Chapter.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          {documents.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-500 text-center">No documents published yet</h3>
              <p className="text-gray-400 mt-2 text-center">Please check back later.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {documents.map((doc) => (
                <div
                  key={doc.id}
                  className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-shadow p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#4f17a8]/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-7 h-7 text-[#4f17a8]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h2 className="text-lg font-bold text-[#111111] leading-snug">{doc.title}</h2>
                    <p className="text-sm text-gray-500 mt-1">
                      {fileLabel(doc.fileType, doc.fileName)}
                      {doc.fileSize ? ` · ${formatFileSize(doc.fileSize)}` : ""} · Updated{" "}
                      {doc.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <a
                      href={viewUrl(doc.url, doc.fileType, doc.fileName)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#4f17a8] text-[#4f17a8] font-bold text-sm hover:bg-[#4f17a8] hover:text-white transition-colors"
                    >
                      <Eye className="w-4 h-4" /> View
                    </a>
                    <a
                      href={downloadUrl(doc.url, doc.fileName)}
                      download={doc.fileName}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4f17a8] text-white font-bold text-sm hover:bg-[#3d1185] transition-colors"
                    >
                      <Download className="w-4 h-4" /> Download
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
