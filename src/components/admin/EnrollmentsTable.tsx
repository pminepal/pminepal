"use client";

import { useState } from "react";

import { Check, X, Search, Clock, CheckCircle2, XCircle } from "lucide-react";
import { toast } from "sonner";
import { updateEnrollmentStatus } from "@/app/actions/enrollments";

export function EnrollmentsTable({ initialEnrollments }: { initialEnrollments: any[] }) {
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [searchTerm, setSearchTerm] = useState("");

  const handleUpdateStatus = async (id: string, status: "APPROVED" | "DENIED") => {
    try {
      const res = await updateEnrollmentStatus(id, status);
      if (res.success) {
        setEnrollments(prev => prev.map(e => e.id === id ? { ...e, status } : e));
        toast.success(`Enrollment marked as ${status.toLowerCase()}`);
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      toast.error("An error occurred");
    }
  };

  const filtered = enrollments.filter(e => 
    e.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.course?.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <div className="relative w-72">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search students, courses..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#005E9E] focus:border-transparent"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="text-xs text-gray-500 uppercase bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="px-6 py-4 font-bold tracking-wider">Student Details</th>
              <th className="px-6 py-4 font-bold tracking-wider">Course</th>
              <th className="px-6 py-4 font-bold tracking-wider">Payment Details</th>
              <th className="px-6 py-4 font-bold tracking-wider">Date</th>
              <th className="px-6 py-4 font-bold tracking-wider">Status</th>
              <th className="px-6 py-4 font-bold tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filtered.map((enrollment) => (
              <tr key={enrollment.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <p className="font-bold text-gray-900">{enrollment.name}</p>
                  <p className="text-gray-500 text-xs">{enrollment.email}</p>
                  <p className="text-gray-500 text-xs">{enrollment.contact}</p>
                </td>
                <td className="px-6 py-4">
                  <span className="font-medium text-gray-700">{enrollment.course?.title || "Unknown Course"}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold tracking-wider ${enrollment.paymentMethod === 'ESEWA' ? 'bg-green-100 text-green-700' : 'bg-[#4f17a8]/10 text-[#4f17a8]'}`}>
                      {enrollment.paymentMethod}
                    </span>
                  </div>
                  {enrollment.paymentReference ? (
                    <span className="text-xs font-mono text-gray-600 bg-gray-100 px-2 py-1 rounded">
                      Ref: {enrollment.paymentReference}
                    </span>
                  ) : (
                    <span className="text-xs text-gray-400">No Reference</span>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {new Date(enrollment.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5">
                    {enrollment.status === "APPROVED" && <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2.5 py-1 rounded-full"><CheckCircle2 className="w-3 h-3" /> Approved</span>}
                    {enrollment.status === "DENIED" && <span className="flex items-center gap-1 text-xs font-bold text-red-600 bg-red-50 px-2.5 py-1 rounded-full"><XCircle className="w-3 h-3" /> Denied</span>}
                    {enrollment.status === "PENDING" && <span className="flex items-center gap-1 text-xs font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded-full"><Clock className="w-3 h-3" /> Pending</span>}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  {enrollment.status === "PENDING" && (
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => handleUpdateStatus(enrollment.id, "APPROVED")}
                        className="p-1.5 bg-green-50 text-green-600 hover:bg-green-100 rounded-lg transition-colors border border-green-200"
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleUpdateStatus(enrollment.id, "DENIED")}
                        className="p-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg transition-colors border border-red-200"
                        title="Deny"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                  No enrollments found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
