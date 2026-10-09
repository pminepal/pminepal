import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { updateBoardMember } from "@/app/actions/board";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { EditBoardMemberForm } from "@/components/admin/EditBoardMemberForm";

export default async function EditBoardMemberPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const item = await prisma.boardMember.findUnique({ where: { id: resolvedParams.id } });
  if (!item) notFound();
  const messageRows = await prisma.$queryRaw<Array<{ message: string | null }>>`SELECT "message" FROM "BoardMember" WHERE "id" = ${resolvedParams.id}`;
  const itemWithMessage = { ...item, message: messageRows[0]?.message ?? null };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <Link href="/admin/dashboard/board" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-normal text-[#1d2327]">Edit Board Member</h1>
      </div>

      <EditBoardMemberForm initialData={itemWithMessage} updateAction={updateBoardMember} />
    </div>
  );
}
