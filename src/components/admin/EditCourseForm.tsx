"use client";

import { useActionState } from "react";
import { redirect } from "next/navigation";
import { toast } from "sonner";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import React from "react";

interface CourseData {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  price: number;
  isPublished: boolean;
}

type ActionResult = { success: boolean; message?: string; error?: string };

interface EditCourseFormProps {
  initialData: CourseData;
  updateAction: (id: string, formData: FormData) => Promise<ActionResult>;
}

export function EditCourseForm({ initialData, updateAction }: EditCourseFormProps) {
  const [state, formAction, isPending] = useActionState(
    async (prevState: any, formData: FormData) => {
      const res = await updateAction(initialData.id, formData);
      if (res.success) {
        toast.success(res.message || "Course updated successfully");
        redirect("/admin/dashboard/courses");
      } else {
        toast.error(res.error || "Failed to update course");
        return { error: res.error };
      }
    },
    null
  );

  return (
    <form action={formAction} className="flex flex-col md:flex-row gap-6">
      <div className="flex-1 space-y-4">
        <div>
          <input 
            type="text" 
            name="title" 
            defaultValue={initialData.title}
            placeholder="Add course title" 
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
                {isPending ? "Updating..." : "Update Course"}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-bold text-lg text-gray-800 border-b border-gray-100 pb-3">Course Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1">Instructor</label>
              <input type="text" name="instructor" defaultValue={initialData.instructor} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
            </div>
            <div>
              <label className="block text-gray-600 mb-1">Duration (e.g., 4 weeks, 2 hours)</label>
              <input type="text" name="duration" defaultValue={initialData.duration} required disabled={isPending} className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-1 focus:ring-[#005E9E] outline-none disabled:opacity-50" />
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