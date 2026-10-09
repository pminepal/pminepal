"use client";

import { useState } from "react";
import { Check, X, Search, Clock, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { updateEventRegistrationStatus } from "@/app/actions/eventRegistrations";

type Registration = {
  id: string; name: string; email: string; phone: string | null; paymentReference: string | null;
  paymentStatus: string; createdAt: Date; event: { title: string; date: Date; price: number };
};

export function EventRegistrationsTable({ initialRegistrations }: { initialRegistrations: Registration[] }) {
  const [registrations, setRegistrations] = useState(initialRegistrations);
  const [searchTerm, setSearchTerm] = useState("");

  const updateStatus = async (id: string, paymentStatus: "SUCCESS" | "FAILURE") => {
    const result = await updateEventRegistrationStatus(id, paymentStatus);
    if (!result.success) { toast.error(result.error || "Failed to update registration"); return; }
    setRegistrations((items) => items.map((item) => item.id === id ? { ...item, paymentStatus } : item));
    toast.success(`Registration ${paymentStatus === "SUCCESS" ? "accepted" : "rejected"}`);
  };

  const query = searchTerm.toLowerCase();
  const filtered = registrations.filter((item) => [item.name, item.email, item.phone || "", item.event.title, item.paymentReference || ""].some((value) => value.toLowerCase().includes(query)));

  return <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
    <div className="border-b border-gray-100 p-4"><div className="relative w-full max-w-md"><Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search attendees, events, references..." className="w-full rounded-xl border border-gray-200 py-2 pl-10 pr-4 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#005E9E]" /></div></div>
    <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase text-gray-500"><tr>{["Attendee", "Event", "Payment", "Submitted", "Status", "Actions"].map((heading) => <th key={heading} className="px-6 py-4 font-bold tracking-wider">{heading}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-100">{filtered.map((item) => <tr key={item.id} className="transition-colors hover:bg-gray-50/50">
        <td className="px-6 py-4"><p className="font-bold text-gray-900">{item.name}</p><p className="text-xs text-gray-500">{item.email}</p><p className="text-xs text-gray-500">{item.phone}</p></td>
        <td className="px-6 py-4"><p className="font-medium text-gray-700">{item.event.title}</p><p className="text-xs text-gray-500">Rs. {item.event.price.toLocaleString()}</p></td>
        <td className="px-6 py-4"><span className="rounded bg-purple-50 px-2 py-1 text-xs font-bold text-purple-700">QR PAYMENT</span><p className="mt-2 rounded bg-gray-100 px-2 py-1 font-mono text-xs text-gray-600">{item.paymentReference || "No reference"}</p></td>
        <td className="px-6 py-4 text-gray-500">{new Date(item.createdAt).toLocaleDateString()}</td>
        <td className="px-6 py-4">{item.paymentStatus === "SUCCESS" ? <span className="flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-600"><CheckCircle2 className="h-3 w-3" /> Accepted</span> : item.paymentStatus === "FAILURE" ? <span className="flex items-center gap-1 rounded-full bg-red-50 px-2.5 py-1 text-xs font-bold text-red-600"><XCircle className="h-3 w-3" /> Rejected</span> : <span className="flex items-center gap-1 rounded-full bg-orange-50 px-2.5 py-1 text-xs font-bold text-orange-600"><Clock className="h-3 w-3" /> Pending</span>}</td>
        <td className="px-6 py-4 text-right">{item.paymentStatus === "PENDING" && <div className="flex justify-end gap-2"><button onClick={() => updateStatus(item.id, "SUCCESS")} className="rounded-lg border border-green-200 bg-green-50 p-1.5 text-green-600 hover:bg-green-100" title="Accept"><Check className="h-4 w-4" /></button><button onClick={() => updateStatus(item.id, "FAILURE")} className="rounded-lg border border-red-200 bg-red-50 p-1.5 text-red-600 hover:bg-red-100" title="Reject"><X className="h-4 w-4" /></button></div>}</td>
      </tr>)}{filtered.length === 0 && <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">No event registrations found.</td></tr>}</tbody>
    </table></div>
  </div>;
}
