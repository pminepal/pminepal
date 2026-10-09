"use client";

import { useActionState } from "react";
import { submitSurvey } from "@/app/actions/surveys";
import type { SurveyState } from "@/app/actions/surveys";

const initialState: SurveyState = { success: false, error: "", message: "" };
export type PublicSurveyField = { id: string; label: string; fieldKey: string; type: string; options: string[]; required: boolean };

export function SurveyForm({ fields }: { fields: PublicSurveyField[] }) {
  const [state, formAction, isPending] = useActionState(submitSurvey, initialState);

  if (state.success) return <div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-green-900"><p className="font-bold">{state.message}</p><p className="mt-1 text-sm">Your feedback helps us shape more useful events and professional development opportunities.</p></div>;

  return <form action={formAction} className="space-y-6">
    {state.error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{state.error}</div>}
    <div className="grid gap-5 sm:grid-cols-2">{fields.map((field) => { const label = <span>{field.label}{field.required && <span className="ml-1 text-[#F37021]">*</span>}</span>; if (field.type === "textarea") return <label key={field.id} className="block space-y-2 text-sm font-bold text-[#200f3b] sm:col-span-2">{label}<textarea name={field.fieldKey} required={field.required} rows={6} className="mt-1 w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#4f17a8]" /></label>; if (field.type === "select") return <label key={field.id} className="block space-y-2 text-sm font-bold text-[#200f3b]">{label}<select name={field.fieldKey} required={field.required} defaultValue="" className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#4f17a8]"><option value="">Select an option</option>{field.options.map((option) => <option key={option}>{option}</option>)}</select></label>; return <label key={field.id} className="block space-y-2 text-sm font-bold text-[#200f3b]">{label}<input name={field.fieldKey} type={field.type === "email" ? "email" : "text"} required={field.required} className="mt-1 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 font-normal outline-none focus:border-[#4f17a8]" /></label>; })}</div>
    {fields.length > 0 && <button disabled={isPending} className="w-full rounded-xl bg-[#F37021] px-6 py-3.5 font-bold text-white shadow-lg shadow-[#F37021]/20 transition hover:-translate-y-0.5 hover:bg-[#d35f18] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">{isPending ? "Sending..." : "Submit feedback"}</button>}
  </form>;
}
