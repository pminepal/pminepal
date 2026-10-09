import { getContactMessages, deleteContactMessage } from "@/app/actions/dynamic";
import { ContactMessagesTable } from "@/components/admin/ContactMessagesTable";

export const revalidate = 0; // Disable cache

export default async function ContactsAdminPage() {
  const { messages, error } = await getContactMessages();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    if (id) await deleteContactMessage(id);
  }

  if (error) {
    return (
      <div>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-extrabold text-[#111111]">Contact Messages</h1>
            <p className="text-gray-500 font-medium mt-1">View messages from the website contact form.</p>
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
          <h1 className="text-2xl font-extrabold text-[#111111]">Contact Messages</h1>
          <p className="text-gray-500 font-medium mt-1">View messages from the website contact form.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <ContactMessagesTable messages={messages ?? []} deleteAction={handleDelete} />
      </div>
    </div>
  );
}
