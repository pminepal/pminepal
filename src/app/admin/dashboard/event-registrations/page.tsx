import { getEventRegistrations } from "@/app/actions/eventRegistrations";
import { EventRegistrationsTable } from "@/components/admin/EventRegistrationsTable";

export const revalidate = 0;

export default async function EventRegistrationsPage() {
  const { registrations } = await getEventRegistrations();

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Event Registrations</h2>
        <p className="mt-1 text-sm text-gray-500">Review attendee details and verify QR payments for events.</p>
      </div>
      <EventRegistrationsTable initialRegistrations={registrations} />
    </div>
  );
}
