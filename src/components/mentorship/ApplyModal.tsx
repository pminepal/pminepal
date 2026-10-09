/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import {
  X,
  Upload,
  CheckCircle2,
  Loader2,
  Sparkles,
  FileText,
} from "lucide-react";
import { applicationSchema } from "@/lib/validations/application";
import { submitApplication } from "@/app/actions/applications";
import { toast } from "sonner";

export interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: "MENTOR" | "MENTEE" | "VOLUNTEER";
}

export function ApplyModal({
  isOpen,
  onClose,
  initialRole = "MENTOR",
}: ApplyModalProps) {
  const [roleType, setRoleType] = useState<"MENTOR" | "MENTEE" | "VOLUNTEER">(
    initialRole,
  );
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [expertise, setExpertise] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [hasPMIId, setHasPMIId] = useState(false);
  const [PMIId, setPMIId] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync initial role whenever it changes or modal opens
  useEffect(() => {
    if (initialRole) {
      setRoleType(initialRole);
    }
  }, [initialRole, isOpen]);

  // Handle ESC key and scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, cv: "File must be under 10MB" }));
        return;
      }
      setCvFile(file);
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy.cv;
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Client-side Zod Validation
    const validation = applicationSchema.safeParse({
      name,
      contact,
      email,
      roleType,
      expertise,
      yearsOfExperience,
      hasPMIId,
      PMIId: hasPMIId ? PMIId : undefined,
    });

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};
      validation.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      setErrors(fieldErrors);
      toast.error("Please fill all required fields correctly.");
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("contact", contact);
      formData.append("email", email);
      formData.append("roleType", roleType);
      formData.append("expertise", expertise);
      formData.append("yearsOfExperience", yearsOfExperience);
      formData.append("hasPMIId", hasPMIId ? "true" : "false");
      if (hasPMIId && PMIId) {
        formData.append("PMIId", PMIId);
      }
      if (cvFile) {
        formData.append("cv", cvFile);
      }

      const res = await submitApplication(formData);

      if (res.success) {
        setIsSuccess(true);
        toast.success("Application submitted successfully!");
      } else {
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
        }
        toast.error(res.error || "Failed to submit application.");
      }
    } catch (err: unknown) {
      console.error(err);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setName("");
    setContact("");
    setEmail("");
    setExpertise("");
    setYearsOfExperience("");
    setHasPMIId(false);
    setPMIId("");
    setCvFile(null);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#002B49]/60 backdrop-blur-sm transition-opacity"
        onClick={handleResetAndClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden my-8 z-10 animate-fade-in-up">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-[#4f17a8] via-[#004b80] to-[#002B49] text-white p-6 sm:p-8 relative">
          <button
            onClick={handleResetAndClose}
            className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 text-[#F37021] font-bold text-xs uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" /> PMI® Nepal Chapter
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isSuccess ? "Application Received" : "Join the Community"}
          </h2>
          <p className="text-PMIbd-light/40 text-sm mt-1 max-w-lg">
            {isSuccess
              ? "Thank you for stepping forward to lead, learn, and grow."
              : "Complete the form below to apply as a Mentor, Mentee, or Volunteer."}
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 max-h-[75vh] overflow-y-auto">
          {isSuccess ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 bg-green-50 text-green-600 rounded-3xl mx-auto flex items-center justify-center border border-green-100 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-gray-900">
                  Application Submitted!
                </h3>
                <p className="text-gray-600 text-sm max-w-md mx-auto leading-relaxed">
                  Thank you,{" "}
                  <span className="font-semibold text-[#4f17a8]">{name}</span>.
                  Your application to become a{" "}
                  <span className="font-semibold capitalize text-[#F37021]">
                    {roleType.toLowerCase()}
                  </span>{" "}
                  has been received. The PMI® Nepal Chapter committee will review
                  your profile and reach out within 5 business days.
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-4 text-xs text-gray-500 text-left max-w-md mx-auto border border-gray-200/60 space-y-1.5">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-700">Role:</span>
                  <span className="font-bold text-[#4f17a8] uppercase">
                    {roleType}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-700">Email:</span>
                  <span>{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-700">Status:</span>
                  <span className="text-amber-600 font-semibold">
                    Under Review
                  </span>
                </div>
              </div>

              <button
                onClick={handleResetAndClose}
                className="bg-[#4f17a8] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#004b80] transition-colors shadow-md"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Role Selection Tabs */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2.5">
                  I want to apply as <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2.5 p-1 bg-gray-100/80 rounded-2xl border border-gray-200">
                  <button
                    type="button"
                    onClick={() => setRoleType("MENTOR")}
                    className={`py-3 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      roleType === "MENTOR"
                        ? "bg-white text-[#4f17a8] shadow-sm ring-1 ring-black/5"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span>🌟</span> Mentor
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleType("MENTEE")}
                    className={`py-3 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      roleType === "MENTEE"
                        ? "bg-white text-[#4f17a8] shadow-sm ring-1 ring-black/5"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span>🚀</span> Mentee
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoleType("VOLUNTEER")}
                    className={`py-3 px-3 text-xs sm:text-sm font-bold rounded-xl transition-all flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
                      roleType === "VOLUNTEER"
                        ? "bg-white text-[#4f17a8] shadow-sm ring-1 ring-black/5"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span>🤝</span> Volunteer
                  </button>
                </div>
                {errors.roleType && (
                  <p className="text-red-500 text-xs mt-1.5 font-medium">
                    {errors.roleType}
                  </p>
                )}
              </div>

              {/* Name & Contact Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Aarav Sharma, PMP"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.name
                        ? "border-red-400 bg-red-50/20"
                        : "border-gray-200"
                    } text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10 transition-all`}
                  />
                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1 font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Phone / Contact <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="e.g., +977 98XXXXXXXX"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.contact
                        ? "border-red-400 bg-red-50/20"
                        : "border-gray-200"
                    } text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10 transition-all`}
                  />
                  {errors.contact && (
                    <p className="text-red-500 text-xs mt-1 font-medium">
                      {errors.contact}
                    </p>
                  )}
                </div>
              </div>

              {/* Email & Experience Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="aarav@example.com"
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.email
                        ? "border-red-400 bg-red-50/20"
                        : "border-gray-200"
                    } text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10 transition-all`}
                  />
                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1 font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                    Years of Experience <span className="text-red-500">*</span>
                  </label>
                  <select
                    required
                    value={yearsOfExperience}
                    onChange={(e) => setYearsOfExperience(e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${
                      errors.yearsOfExperience
                        ? "border-red-400 bg-red-50/20"
                        : "border-gray-200"
                    } text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10 transition-all bg-white`}
                  >
                    <option value="">Select experience level...</option>
                    <option value="Student / Entry Level (< 1 year)">
                      Student / Entry Level (&lt; 1 year)
                    </option>
                    <option value="1 - 3 years">1 - 3 years</option>
                    <option value="3 - 5 years">3 - 5 years</option>
                    <option value="5 - 10 years">5 - 10 years</option>
                    <option value="10+ years (Senior / Executive)">
                      10+ years (Senior / Executive)
                    </option>
                  </select>
                  {errors.yearsOfExperience && (
                    <p className="text-red-500 text-xs mt-1 font-medium">
                      {errors.yearsOfExperience}
                    </p>
                  )}
                </div>
              </div>

              {/* Areas of Expertise */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-bold uppercase tracking-wider text-gray-700">
                    {roleType === "MENTOR"
                      ? "Areas of Expertise"
                      : roleType === "MENTEE"
                        ? "Areas You Wish to Learn / Improve"
                        : "Skills & Areas of Interest"}{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <span className="text-[11px] text-gray-400">
                    e.g., Agile, Construction, Risk, IT
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={expertise}
                  onChange={(e) => setExpertise(e.target.value)}
                  placeholder="e.g., Agile/Scrum, PMP Preparation, IT Infrastructure, Stakeholder Management"
                  className={`w-full px-4 py-3 rounded-xl border ${
                    errors.expertise
                      ? "border-red-400 bg-red-50/20"
                      : "border-gray-200"
                  } text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10 transition-all`}
                />
                {errors.expertise && (
                  <p className="text-red-500 text-xs mt-1 font-medium">
                    {errors.expertise}
                  </p>
                )}
              </div>

              {/* Existing PMI® ID Question */}
              <div className="bg-gray-50/80 rounded-2xl p-4 sm:p-5 border border-gray-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-800 block">
                      Existing PMI® ID
                    </span>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Do you have an active or existing Project Management
                      Institute(PMI®) member ID?
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="PMI®-check"
                        checked={hasPMIId === false}
                        onChange={() => {
                          setHasPMIId(false);
                          setPMIId("");
                        }}
                        className="text-[#4f17a8] focus:ring-[#4f17a8]"
                      />
                      No
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-700 cursor-pointer">
                      <input
                        type="radio"
                        name="PMI®-check"
                        checked={hasPMIId === true}
                        onChange={() => setHasPMIId(true)}
                        className="text-[#4f17a8] focus:ring-[#4f17a8]"
                      />
                      Yes
                    </label>
                  </div>
                </div>

                {hasPMIId && (
                  <div className="pt-2 border-t border-gray-200/60 animate-fade-in-up">
                    <label className="block text-xs font-bold text-[#4f17a8] uppercase tracking-wider mb-1.5">
                      Enter Your PMI® ID Number{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required={hasPMIId}
                      value={PMIId}
                      onChange={(e) => setPMIId(e.target.value)}
                      placeholder="e.g., 7845129"
                      className={`w-full px-4 py-2.5 rounded-xl border ${
                        errors.PMIId
                          ? "border-red-400 bg-red-50/20"
                          : "border-gray-200"
                      } text-sm focus:outline-none focus:border-[#4f17a8] bg-white`}
                    />
                    {errors.PMIId && (
                      <p className="text-red-500 text-xs mt-1 font-medium">
                        {errors.PMIId}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* CV / Resume Upload */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">
                  Upload CV / Resume{" "}
                  <span className="text-gray-400 font-normal normal-case">
                    (PDF, DOC, DOCX — Max 10MB)
                  </span>
                </label>
                <div className="relative border-2 border-dashed border-gray-200 hover:border-[#4f17a8] rounded-2xl p-5 text-center transition-colors bg-gray-50/50 hover:bg-PMIbd-light/20/30">
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  {cvFile ? (
                    <div className="flex items-center justify-center gap-3 text-sm font-semibold text-[#4f17a8]">
                      <FileText className="w-5 h-5 text-[#F37021]" />
                      <span>{cvFile.name}</span>
                      <span className="text-xs text-gray-400 font-normal">
                        ({(cvFile.size / (1024 * 1024)).toFixed(2)} MB)
                      </span>
                    </div>
                  ) : (
                    <div className="space-y-1">
                      <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
                      <p className="text-sm font-semibold text-gray-700">
                        Click or drag your CV here to upload
                      </p>
                      <p className="text-xs text-gray-400">
                        PDF, DOCX, or DOC format
                      </p>
                    </div>
                  )}
                </div>
                {errors.cv && (
                  <p className="text-red-500 text-xs mt-1 font-medium">
                    {errors.cv}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="pt-2 flex flex-col-reverse sm:flex-row gap-3 justify-end">
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="px-6 py-3 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#4f17a8] hover:bg-[#004b80] text-white px-8 py-3 rounded-xl font-bold transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting Application...
                    </>
                  ) : (
                    <>Submit Application</>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
