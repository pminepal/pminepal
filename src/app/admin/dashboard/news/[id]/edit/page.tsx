import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateNews } from "@/app/actions/dynamic";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditNewsForm } from "@/components/admin/EditNewsForm";

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.news.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();

  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/news" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Edit News Article</h1>
      </div>

      <EditNewsForm initialData={item} updateAction={updateNews} />
    </div>
  );
}
