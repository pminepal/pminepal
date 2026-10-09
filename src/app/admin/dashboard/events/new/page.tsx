import { createEvent } from "@/app/actions/events";
import { CreateEventForm } from "@/components/admin/CreateEventForm";

export default function NewEventPage() {
  return (
    <div className="w-full space-y-4">
      <div className="flex items-center gap-4 mb-4">
        <h1 className="text-2xl font-normal text-[#1d2327]">Add New Event</h1>
      </div>

      <CreateEventForm createAction={createEvent} />
    </div>
  );
}
