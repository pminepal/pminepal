import { createNews } from "@/app/actions/dynamic";
import { CreateNewsForm } from "@/components/admin/CreateNewsForm";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewNewsPage() {
  return (
    <div className="w-full">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/dashboard/news" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold">Add News Article</h1>
      </div>

      <CreateNewsForm createAction={createNews} />
    </div>
  );
}
