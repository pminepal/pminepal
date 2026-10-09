"use client";

import { useState, useMemo } from "react";
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  ExternalLink,
  Trash2,
  Phone,
  Mail,
  Award,
  Briefcase,
  Sparkles,
  Filter,
  Eye,
  X,
  UserCheck,
  ChevronRight,
  AlertTriangle,
} from "lucide-react";
import {
  updateApplicationStatus,
  deleteApplication,
} from "@/app/actions/applications";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export interface ApplicationItem {
  id: string;
  name: string;
  contact: string;
  email: string;
  roleType: string; // MENTOR, MENTEE, VOLUNTEER
  cvUrl: string | null;
  expertise: string;
  yearsOfExperience: string;
  hasPMIId: boolean;
  PMIId: string | null;
  status: string; // PENDING, ACCEPTED, REJECTED
  adminNotes: string | null;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export function ApplicationsManager({
  initialApplications,
}: {
  initialApplications: ApplicationItem[];
}) {
  const router = useRouter();
  const [applications, setApplications] =
    useState<ApplicationItem[]>(initialApplications);
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [selectedApp, setSelectedApp] = useState<ApplicationItem | null>(null);
  const [isProcessing, setIsProcessing] = useState<string | null>(null);
  const [addToDirectory, setAddToDirectory] = useState(true);
  const [adminNotesInput, setAdminNotesInput] = useState("");

  // Filter logic
  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesRole = roleFilter === "ALL" || app.roleType === roleFilter;
      const matchesStatus =
        statusFilter === "ALL" || app.status === statusFilter;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        app.name.toLowerCase().includes(query) ||
        app.email.toLowerCase().includes(query) ||
        app.contact.toLowerCase().includes(query) ||
        app.expertise.toLowerCase().includes(query) ||
        (app.PMIId && app.PMIId.toLowerCase().includes(query));

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [applications, roleFilter, statusFilter, searchQuery]);

  // Statistics
  const stats = useMemo(() => {
    const total = applications.length;
    const pending = applications.filter((a) => a.status === "PENDING").length;
    const mentors = applications.filter((a) => a.roleType === "MENTOR").length;
    const mentees = applications.filter((a) => a.roleType === "MENTEE").length;
    const volunteers = applications.filter(
      (a) => a.roleType === "VOLUNTEER",
    ).length;
    return { total, pending, mentors, mentees, volunteers };
  }, [applications]);

  const handleStatusChange = async (
    id: string,
    status: "ACCEPTED" | "REJECTED" | "PENDING",
    options?: { addToDirectory?: boolean; notes?: string },
  ) => {
    setIsProcessing(id);
    try {
      const res = await updateApplicationStatus(id, status, {
        addToMentorDirectory: options?.addToDirectory,
        adminNotes: options?.notes,
      });

      if (res.success) {
        setApplications((prev) =>
          prev.map((app) =>
            app.id === id
              ? {
                  ...app,
                  status,
                  adminNotes:
                    options?.notes !== undefined
                      ? options.notes
                      : app.adminNotes,
                }
              : app,
          ),
        );
        if (selectedApp && selectedApp.id === id) {
          setSelectedApp((prev) =>
            prev
              ? {
                  ...prev,
                  status,
                  adminNotes:
                    options?.notes !== undefined
                      ? options.notes
                      : prev.adminNotes,
                }
              : null,
          );
        }
        toast.success(`Candidate marked as ${status.toLowerCase()}`);
        router.refresh();
      } else {
        toast.error(res.error || "Failed to update status");
      }
    } catch {
      toast.error("An error occurred while updating status");
    } finally {
      setIsProcessing(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (
      !confirm("Are you sure you want to permanently delete this application?")
    )
      return;
    setIsProcessing(id);
    try {
      const res = await deleteApplication(id);
      if (res.success) {
        setApplications((prev) => prev.filter((a) => a.id !== id));
        if (selectedApp?.id === id) setSelectedApp(null);
        toast.success("Application deleted successfully");
        router.refresh();
      } else {
        toast.error(res.error || "Failed to delete application");
      }
    } catch {
      toast.error("Error deleting application");
    } finally {
      setIsProcessing(null);
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "MENTOR":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#005E9E] border border-blue-100">
            <span>🌟</span> Mentor
          </span>
        );
      case "MENTEE":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-orange-50 text-[#F37021] border border-orange-100">
            <span>🚀</span> Mentee
          </span>
        );
      case "VOLUNTEER":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-purple-50 text-purple-700 border border-purple-100">
            <span>🤝</span> Volunteer
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
            {role}
          </span>
        );
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "ACCEPTED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200">
            <CheckCircle2 className="w-3.5 h-3.5" /> Accepted
          </span>
        );
      case "REJECTED":
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-200">
            <XCircle className="w-3.5 h-3.5" /> Rejected
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight">
            Mentor & Mentee Applications
          </h1>
          <p className="text-gray-500 font-medium text-sm mt-1">
            Review incoming submissions for Mentors, Mentees, and Volunteers.
            Accept candidates and optionally add approved mentors to the
            directory.
          </p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">
            Total Received
          </div>
          <div className="text-3xl font-extrabold text-gray-900">
            {stats.total}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-amber-200 bg-amber-50/20 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1">
            Pending Review
          </div>
          <div className="text-3xl font-extrabold text-amber-600">
            {stats.pending}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-blue-100 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-[#005E9E] mb-1">
            Mentors
          </div>
          <div className="text-3xl font-extrabold text-[#005E9E]">
            {stats.mentors}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-orange-100 shadow-sm">
          <div className="text-xs font-bold uppercase tracking-wider text-[#F37021] mb-1">
            Mentees
          </div>
          <div className="text-3xl font-extrabold text-[#F37021]">
            {stats.mentees}
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-purple-100 shadow-sm col-span-2 sm:col-span-1">
          <div className="text-xs font-bold uppercase tracking-wider text-purple-700 mb-1">
            Volunteers
          </div>
          <div className="text-3xl font-extrabold text-purple-700">
            {stats.volunteers}
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, email, phone, or expertise..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#005E9E] focus:ring-1 focus:ring-[#005E9E]"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Role Filter */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
            <Filter className="w-3.5 h-3.5" />
            <span>Role:</span>
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 bg-white focus:outline-none focus:border-[#005E9E]"
            >
              <option value="ALL">All Roles ({stats.total})</option>
              <option value="MENTOR">Mentors ({stats.mentors})</option>
              <option value="MENTEE">Mentees ({stats.mentees})</option>
              <option value="VOLUNTEER">Volunteers ({stats.volunteers})</option>
            </select>
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1.5 text-xs font-bold text-gray-500">
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 bg-white focus:outline-none focus:border-[#005E9E]"
            >
              <option value="ALL">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="ACCEPTED">Accepted</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
        {filteredApplications.length === 0 ? (
          <div className="text-center py-20 px-4">
            <div className="w-16 h-16 bg-gray-100 text-gray-400 rounded-3xl mx-auto flex items-center justify-center mb-4">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">
              No applications found
            </h3>
            <p className="text-sm text-gray-500 max-w-sm mx-auto">
              {searchQuery || roleFilter !== "ALL" || statusFilter !== "ALL"
                ? "Try adjusting your filters or search terms."
                : "Applications submitted via the mentorship and volunteer forms will appear here in real-time."}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100 text-xs uppercase tracking-wider text-gray-500 font-bold">
                  <th className="p-4 pl-6">Candidate</th>
                  <th className="p-4">Applied As</th>
                  <th className="p-4">Experience & Expertise</th>
                  <th className="p-4">PMI ID</th>
                  <th className="p-4">CV / Resume</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right pr-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {filteredApplications.map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-gray-50/60 transition-colors"
                  >
                    {/* Candidate */}
                    <td className="p-4 pl-6">
                      <div className="font-bold text-gray-900">{app.name}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                        <a
                          href={`mailto:${app.email}`}
                          className="hover:text-[#005E9E] flex items-center gap-1"
                        >
                          <Mail className="w-3 h-3" /> {app.email}
                        </a>
                        <span>•</span>
                        <a
                          href={`tel:${app.contact}`}
                          className="hover:text-[#005E9E] flex items-center gap-1"
                        >
                          <Phone className="w-3 h-3" /> {app.contact}
                        </a>
                      </div>
                      <div className="text-[11px] text-gray-400 mt-1">
                        Applied: {new Date(app.createdAt).toLocaleDateString()}
                      </div>
                    </td>

                    {/* Role */}
                    <td className="p-4">{getRoleBadge(app.roleType)}</td>

                    {/* Experience & Expertise */}
                    <td className="p-4 max-w-xs">
                      <div className="font-semibold text-xs text-gray-700">
                        {app.yearsOfExperience}
                      </div>
                      <div
                        className="text-xs text-gray-500 truncate mt-0.5"
                        title={app.expertise}
                      >
                        {app.expertise}
                      </div>
                    </td>

                    {/* PMI ID */}
                    <td className="p-4">
                      {app.hasPMIId && app.PMIId ? (
                        <div className="inline-flex items-center gap-1 text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                          <Award className="w-3 h-3 text-[#005E9E]" />#
                          {app.PMIId}
                        </div>
                      ) : (
                        <span className="text-xs text-gray-400 font-medium">
                          None
                        </span>
                      )}
                    </td>

                    {/* CV Link */}
                    <td className="p-4">
                      {app.cvUrl ? (
                        <a
                          href={app.cvUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005E9E] hover:text-[#004a7c] bg-blue-50 hover:bg-blue-100/70 px-3 py-1.5 rounded-xl transition-colors border border-blue-100"
                        >
                          <FileText className="w-3.5 h-3.5 text-[#F37021]" />
                          View CV{" "}
                          <ExternalLink className="w-3 h-3 opacity-60" />
                        </a>
                      ) : (
                        <span className="text-xs text-gray-400">No CV</span>
                      )}
                    </td>

                    {/* Status */}
                    <td className="p-4">{getStatusBadge(app.status)}</td>

                    {/* Actions */}
                    <td className="p-4 pr-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Open Details Drawer */}
                        <button
                          onClick={() => {
                            setSelectedApp(app);
                            setAdminNotesInput(app.adminNotes || "");
                          }}
                          className="p-2 text-gray-500 hover:text-[#005E9E] hover:bg-gray-100 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>

                        {/* Quick Accept */}
                        {app.status !== "ACCEPTED" && (
                          <button
                            disabled={isProcessing === app.id}
                            onClick={() =>
                              handleStatusChange(app.id, "ACCEPTED", {
                                addToDirectory: app.roleType === "MENTOR",
                              })
                            }
                            className="bg-green-600 hover:bg-green-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors shadow-sm disabled:opacity-50"
                            title="Accept Candidate"
                          >
                            Accept
                          </button>
                        )}

                        {/* Quick Reject */}
                        {app.status !== "REJECTED" && (
                          <button
                            disabled={isProcessing === app.id}
                            onClick={() =>
                              handleStatusChange(app.id, "REJECTED")
                            }
                            className="text-red-600 hover:bg-red-50 text-xs font-bold px-2.5 py-1.5 rounded-lg transition-colors disabled:opacity-50 border border-transparent hover:border-red-100"
                            title="Reject Candidate"
                          >
                            Reject
                          </button>
                        )}

                        {/* Delete */}
                        <button
                          disabled={isProcessing === app.id}
                          onClick={() => handleDelete(app.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Application"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detailed Inspection Drawer / Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedApp(null)}
          />

          {/* Drawer Container */}
          <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8 z-10 animate-fade-in-up">
            {/* Header */}
            <div className="p-6 bg-[#002B49] text-white flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-[#F37021] uppercase tracking-wider mb-1">
                  Application Details
                </div>
                <h3 className="text-xl font-extrabold">{selectedApp.name}</h3>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-2 text-white/80 hover:text-white rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Role & Status */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    Applied Role
                  </span>
                  {getRoleBadge(selectedApp.roleType)}
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider block mb-1">
                    Status
                  </span>
                  {getStatusBadge(selectedApp.status)}
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Contact Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <span className="text-xs text-gray-400 block mb-0.5">
                      Email Address
                    </span>
                    <a
                      href={`mailto:${selectedApp.email}`}
                      className="font-semibold text-[#005E9E] hover:underline"
                    >
                      {selectedApp.email}
                    </a>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <span className="text-xs text-gray-400 block mb-0.5">
                      Phone Number
                    </span>
                    <a
                      href={`tel:${selectedApp.contact}`}
                      className="font-semibold text-[#005E9E] hover:underline"
                    >
                      {selectedApp.contact}
                    </a>
                  </div>
                </div>
              </div>

              {/* Professional Profile */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Professional Background
                </h4>
                <div className="p-4 bg-gray-50 rounded-xl space-y-3 text-sm">
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">
                      Years of Experience
                    </span>
                    <span className="font-bold text-gray-900">
                      {selectedApp.yearsOfExperience}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">
                      Areas of Expertise / Interest
                    </span>
                    <p className="font-medium text-gray-800 leading-relaxed">
                      {selectedApp.expertise}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">
                      Existing PMI Member
                    </span>
                    <span className="font-semibold text-gray-900">
                      {selectedApp.hasPMIId && selectedApp.PMIId
                        ? `Yes (PMI ID: #${selectedApp.PMIId})`
                        : "No"}
                    </span>
                  </div>
                </div>
              </div>

              {/* CV Preview / Download */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400">
                  Curriculum Vitae (CV)
                </h4>
                {selectedApp.cvUrl ? (
                  <a
                    href={selectedApp.cvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full flex items-center justify-between p-4 bg-blue-50/60 hover:bg-blue-100/70 border border-blue-200 rounded-2xl text-[#005E9E] font-bold text-sm transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-[#F37021]" />
                      <span>Open Candidate&apos;s CV / Document</span>
                    </div>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                ) : (
                  <p className="text-xs text-gray-400 italic">
                    No CV document was uploaded with this application.
                  </p>
                )}
              </div>

              {/* If Mentor, option to add to directory */}
              {selectedApp.roleType === "MENTOR" && (
                <div className="p-4 bg-amber-50/80 border border-amber-200 rounded-2xl space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addToDirectory}
                      onChange={(e) => setAddToDirectory(e.target.checked)}
                      className="rounded text-[#005E9E] focus:ring-[#005E9E] w-4 h-4"
                    />
                    <span className="text-xs font-bold text-gray-800">
                      When accepted, automatically publish to the public Mentor
                      Directory
                    </span>
                  </label>
                  <p className="text-[11px] text-gray-500 pl-6">
                    This will list the candidate on the chapter&apos;s Mentor
                    Directory page so members can view their profile.
                  </p>
                </div>
              )}

              {/* Admin Notes */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1.5">
                  Internal Admin Notes
                </label>
                <textarea
                  rows={2}
                  value={adminNotesInput}
                  onChange={(e) => setAdminNotesInput(e.target.value)}
                  placeholder="Add notes e.g., 'Contacted on WhatsApp', 'Scheduled interview for Monday'..."
                  className="w-full p-3 text-xs rounded-xl border border-gray-200 focus:outline-none focus:border-[#005E9E]"
                />
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="p-6 bg-gray-50 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3">
              <button
                disabled={isProcessing === selectedApp.id}
                onClick={() => handleDelete(selectedApp.id)}
                className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
              >
                <Trash2 className="w-4 h-4" /> Delete
              </button>

              <div className="flex items-center gap-2.5">
                {selectedApp.status !== "REJECTED" && (
                  <button
                    disabled={isProcessing === selectedApp.id}
                    onClick={() =>
                      handleStatusChange(selectedApp.id, "REJECTED", {
                        notes: adminNotesInput,
                      })
                    }
                    className="px-4 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors"
                  >
                    Reject Application
                  </button>
                )}

                <button
                  disabled={isProcessing === selectedApp.id}
                  onClick={() =>
                    handleStatusChange(selectedApp.id, "ACCEPTED", {
                      addToDirectory:
                        selectedApp.roleType === "MENTOR" && addToDirectory,
                      notes: adminNotesInput,
                    })
                  }
                  className="bg-[#005E9E] hover:bg-[#004a7c] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition-colors shadow-md flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Accept Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
