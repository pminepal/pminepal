import { getSpeakers, deleteSpeaker } from "@/app/actions/dynamic";
import { Plus, Trash2, Edit } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";

export default async function SpeakersAdminPage() {
  const { speakers, error } = await getSpeakers();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteSpeaker(id);
    revalidatePath("/admin/dashboard/speakers");
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h2 className="text-xl font-bold">Speaker Opportunities</h2>
            <p className="text-sm text-gray-500">Manage calls for speakers</p>
          </div>
          <Link href="/admin/dashboard/speakers/new" className="bg-[#005E9E] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#004a7c] transition-colors">
            <Plus className="w-4 h-4" /> Add Opportunity
          </Link>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center text-red-500 font-medium">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold">Speaker Opportunities</h2>
          <p className="text-sm text-gray-500">Manage calls for speakers</p>
        </div>
        <Link href="/admin/dashboard/speakers/new" className="bg-[#005E9E] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#004a7c] transition-colors">
          <Plus className="w-4 h-4" /> Add Opportunity
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Event</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {speakers?.map((speaker) => (
              <tr key={speaker.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <div className="font-semibold text-gray-900">{speaker.title}</div>
                </td>
                <td className="p-4">
                  <div className="text-sm text-gray-700">{speaker.eventName}</div>
                </td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${speaker.status === 'OPEN' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'}`}>
                    {speaker.status}
                  </span>
                </td>
                <td className="p-4 text-right flex justify-end gap-2">
                  <Link href={`/admin/dashboard/speakers/${speaker.id}/edit`} className="p-2 text-gray-400 hover:text-[#005E9E] hover:bg-blue-50 rounded-lg transition-colors inline-block">
                    <Edit className="w-4 h-4" />
                  </Link>
                  <form action={handleDelete}>
                    <input type="hidden" name="id" value={speaker.id} />
                    <button type="submit" className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-block">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
            {speakers?.length === 0 && (
              <tr>
                <td colSpan={4} className="p-8 text-center text-gray-500">No opportunities found. Add one to get started.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
