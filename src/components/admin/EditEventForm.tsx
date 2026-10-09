"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React from "react";

interface EventData {
  id: string;
  title: string;
  description: string;
  date: string | Date;
  location: string;
  price: number;
  isPublished: boolean;
  imageUrl?: string | null;
}

type ActionResult = { success: boolean; message?: string; error?: string };

interface EditEventFormProps {
  initialData: EventData;
  updateAction: (id: string, formData: FormData) => Promise<ActionResult>;
}

export function EditEventForm({ initialData, updateAction }: EditEventFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await updateAction(initialData.id, formData);
      if (res.success) {
        toast.success(res.message || "Event updated successfully");
        redirect("/admin/dashboard/events");
      } else {
        toast.error(res.error || "Failed to update event");
        return { error: res.error };
      }
    },
    null
  );

  const dateValue = initialData.date ? new Date(initialData.date).toISOString().slice(0, 16) : "";

  return (
    <form action={formAction} className="w-full flex flex-col md:flex-row gap-6">
      <div className="min-w-0 flex-1 space-y-4">
        <div>
          <input 
            type="text" 
            name="title" 
            defaultValue={initialData.title}
            placeholder="Add title" 
            required
            disabled={isPending}
            className="w-full text-2xl font-bold border border-gray-300 p-4 rounded-xl focus:ring-2 focus:ring-[#005E9E]/20 focus:border-[#005E9E] outline-none transition-all placeholder:text-gray-400 placeholder:font-normal disabled:opacity-50"
          />
        </div>
        <div>
          <RichTextEditor name="description" value={initialData.description || ""} disabled={isPending} />
        </div>
      </div>

      <div className="w-full md:w-[280px] flex-shrink-0 space-y-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3">Publish</h2>
          <div className="space-y-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" name="isPublished" value="true" defaultChecked={initialData.isPublished} disabled={isPending} className="w-4 h-4 rounded border-gray-300 text-[#005E9E] mr-2" />
              Publish immediately
            </label>
            
            <div className="pt-4 border-t border-gray-100">
              <button 
                type="submit" 
                disabled={isPending}
                className="w-full bg-[#005E9E] text-white px-6 py-2.5 rounded-lg font-bold hover:bg-[#004a7c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? "Updating..." : "Update"}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3">Event Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1">Date</label>
              <input type="datetime-local" name="date" defaultValue={dateValue} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Location</label>
              <input type="text" name="location" defaultValue={initialData.location} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Price (Rs.)</label>
              <input type="number" name="price" defaultValue={initialData.price} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
