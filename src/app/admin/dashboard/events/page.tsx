import Link from "next/link";
import { getEvents, deleteEvent } from "@/app/actions/events";
import { Plus, Trash2, Edit } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function AdminEventsPage() {
  const { events, error } = await getEvents();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteEvent(id);
    revalidatePath("/admin/dashboard/events");
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div>
          <h2 className="text-xl font-bold">Events Management</h2>
          <p className="text-sm text-gray-500">Create and manage chapter events</p>
        </div>
        <Link href="/admin/dashboard/events/new" className="bg-[#005E9E] text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-[#004a7c] transition-colors">
          <Plus className="w-4 h-4" /> Add Event
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {error ? (
          <div className="p-8 text-center text-red-500 font-medium">
            {error}
          </div>
        ) : (
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-500 uppercase tracking-wider">
                <th className="p-4 font-semibold">Event Name</th>
                <th className="p-4 font-semibold">Date & Location</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {events?.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-gray-900">{event.title}</div>
                    <div className="text-sm text-gray-500">Rs. {event.price}</div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-gray-900">
                      {new Date(event.date).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-gray-500">{event.location}</div>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${event.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                      {event.isPublished ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td className="p-4 text-right flex justify-end gap-2">
                    <Link href={`/admin/dashboard/events/${event.id}/edit`} className="p-2 text-gray-400 hover:text-[#005E9E] hover:bg-blue-50 rounded-lg transition-colors inline-block">
                      <Edit className="w-4 h-4" />
                    </Link>
                    <form action={handleDelete}>
                      <input type="hidden" name="id" value={event.id} />
                      <button type="submit" className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors inline-block">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {events?.length === 0 && (
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-500">No events found. Add one to get started.</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
