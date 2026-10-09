import Link from "next/link";
import { getBoardMembers, deleteBoardMember } from "@/app/actions/board";
import { Plus, Trash2, Edit, Users, User } from "lucide-react";
import { revalidatePath } from "next/cache";

export const revalidate = 0;

export default async function AdminBoardPage() {
  const { members, error } = await getBoardMembers();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteBoardMember(id);
    revalidatePath("/admin/dashboard/board");
    revalidatePath("/board");
  }

  function stripHtml(html: string | null) {
    if (!html) return null;
    const stripped = html.replace(/<[^>]*>?/gm, '').trim();
    return stripped === '' ? null : stripped;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight">Board Members</h1>
          <p className="text-sm text-gray-500 font-medium mt-0.5">
            Manage Chapter Leadership and Executive Committee members displayed on the website.
          </p>
        </div>
        <Link
          href="/admin/dashboard/board/new"
          className="bg-[#005E9E] text-white px-5 py-2.5 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-[#004a7c] transition-colors shadow-sm text-sm"
        >
          <Plus className="w-4 h-4" /> Add Board Member
        </Link>
      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        {error ? (
          <div className="p-8 text-center text-red-500 font-medium">{error}</div>
        ) : members && members.length === 0 ? (
          <div className="text-center py-20 px-4">
            <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-3xl mx-auto flex items-center justify-center mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">No board members yet</h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto mb-6">
              Add the elected chapter board members to display them on the website.
            </p>
            <Link
              href="/admin/dashboard/board/new"
              className="inline-flex items-center gap-2 bg-[#005E9E] text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-[#004a7c] transition-colors"
            >
              <Plus className="w-4 h-4" /> Add First Board Member
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                  <th className="p-4 pl-6">Member</th>
                  <th className="p-4">Role / Title</th>
                  <th className="p-4">Order</th>
                  <th className="p-4">Bio Preview</th>
                  <th className="p-4 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {members?.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50/60 transition-colors">
                    <td className="p-4 pl-6">
                      <div className="flex items-center gap-3.5">
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-100 border border-gray-200 flex-shrink-0 flex items-center justify-center">
                          {member.imageUrl ? (
                            <img
                              src={member.imageUrl}
                              alt={member.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <User className="w-6 h-6 text-gray-400" />
                          )}
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{member.name}</div>
                          <div className="text-xs text-gray-400">ID: {member.id.slice(0, 8)}...</div>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-block bg-[#EAF2F8] text-[#005E9E] font-bold text-xs px-3 py-1 rounded-full">
                        {member.role}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-mono text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                        #{member.order}
                      </span>
                    </td>
                    <td className="p-4 max-w-xs">
                      <p className="text-xs text-gray-500 truncate" title={stripHtml(member.bio) || ""}>
                        {stripHtml(member.bio) || <span className="italic text-gray-300">No biography</span>}
                      </p>
                    </td>
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/admin/dashboard/board/${member.id}/edit`}
                          className="p-2 text-gray-400 hover:text-[#005E9E] hover:bg-blue-50 rounded-lg transition-colors inline-block"
                          title="Edit"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={member.id} />
                          <button
                            type="submit"
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-block"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
