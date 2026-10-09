import { createBoardMember } from "@/app/actions/board";
import { CreateBoardMemberForm } from "@/components/admin/CreateBoardMemberForm";

export default function NewBoardMemberPage() {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-2xl font-normal text-[#1d2327]">Add Board Member</h1>
      </div>

      <CreateBoardMemberForm createAction={createBoardMember} />
    </div>
  );
}
