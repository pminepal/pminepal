"use client";

import { useState, useEffect } from "react";
import { z } from "zod";
import { X, CheckCircle2, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { submitCourseEnrollment } from "@/app/actions/enrollments";

interface PaymentSettings {
  esewaActive: boolean;
  esewaMerchantId: string | null;
  qrActive: boolean;
  qrImageUrl: string | null;
}

const studentDetailsSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  contact: z.string().trim().regex(/^(?:\+977[- ]?)?(?:98|97)[0-9]{8}$|^0[1-9][0-9]{6,7}$/, "Please enter a valid Nepali mobile or landline number")
});

interface CourseEnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: {
    id: string;
    title: string;
    description: string;
    price: number;
  };
  paymentSettings: PaymentSettings | null;
}

export function CourseEnrollModal({ isOpen, onClose, course, paymentSettings }: CourseEnrollModalProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  
  const [paymentMethod, setPaymentMethod] = useState<"ESEWA" | "QR">("QR");
  const [paymentReference, setPaymentReference] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleResetAndClose = () => {
    setIsSuccess(false);
    setStep(0);
    setName("");
    setContact("");
    setEmail("");
    setPaymentReference("");
    onClose();
  };

  const generateEsewaSignature = async (totalAmount: number, transactionId: string) => {
    const res = await fetch("/api/esewa/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: totalAmount, transactionId }),
    });
    return res.json();
  };

  const handleNextStep = () => {
    try {
      studentDetailsSchema.parse({ name, email, contact });
    } catch (err) {
      if (err instanceof z.ZodError) {
        toast.error(err.issues[0].message);
        return;
      }
    }
    
    if (!paymentSettings?.esewaActive && !paymentSettings?.qrActive) {
      toast.error("No active payment methods found. Contact administration.");
      return;
    }
    
    // Auto select active method
    if (!paymentSettings?.qrActive) setPaymentMethod("ESEWA");
    if (!paymentSettings?.esewaActive) setPaymentMethod("QR");
    
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === "QR" && !paymentReference) {
      toast.error("Please provide a payment reference number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Submit the enrollment first
      const enrollRes = await submitCourseEnrollment({
        name,
        contact,
        email,
        courseId: course.id,
        paymentMethod,
        paymentReference: paymentMethod === "QR" ? paymentReference : undefined,
      });

      if (!enrollRes.success) {
        throw new Error(enrollRes.error || "Failed to submit enrollment");
      }

      // 2. Handle Payment Redirects
      if (paymentMethod === "ESEWA") {
        const transactionId = enrollRes.enrollmentId as string;
        const sigData = await generateEsewaSignature(course.price, transactionId);
        
        if (!sigData.success) {
          throw new Error("Failed to generate payment signature");
        }

        const form = document.createElement("form");
        form.setAttribute("method", "POST");
        form.setAttribute("action", "https://rc-epay.esewa.com.np/api/epay/main/v2/form");

        const fields = {
          amount: course.price,
          tax_amount: "0",
          total_amount: course.price,
          transaction_uuid: transactionId,
          product_code: paymentSettings?.esewaMerchantId || "EPAYTEST",
          product_service_charge: "0",
          product_delivery_charge: "0",
          success_url: `${window.location.origin}/courses?status=success&transaction_id=${transactionId}`,
          failure_url: `${window.location.origin}/courses?status=failure`,
          signed_field_names: "total_amount,transaction_uuid,product_code",
          signature: sigData.signature,
        };

        for (const [key, value] of Object.entries(fields)) {
          const hiddenField = document.createElement("input");
          hiddenField.setAttribute("type", "hidden");
          hiddenField.setAttribute("name", key);
          hiddenField.setAttribute("value", String(value));
          form.appendChild(hiddenField);
        }

        document.body.appendChild(form);
        form.submit();
        return;
      }

      setIsSuccess(true);
      toast.success("Enrollment request submitted!");
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={handleResetAndClose} />

      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden my-8 z-10 animate-fade-in-up">
        <div className="bg-gradient-to-r from-[#4f17a8] via-[#004b80] to-[#002B49] text-white p-6 sm:p-8 relative">
          <button onClick={handleResetAndClose} className="absolute top-6 right-6 text-white/80 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors">
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 text-[#F37021] font-bold text-xs uppercase tracking-widest mb-2">
            <Sparkles className="w-4 h-4" /> Enroll in Course
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{course.title}</h2>
          <div className="mt-4 flex items-center gap-4">
            <div className="bg-white/10 px-4 py-2 rounded-xl text-lg font-bold border border-white/20">
              Rs. {course.price}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8">
          {isSuccess ? (
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 bg-green-50 text-green-600 rounded-3xl mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Enrollment Requested</h3>
                <p className="text-gray-600 text-sm">
                  Your enrollment for <strong className="text-[#4f17a8]">{course.title}</strong> has been received. Our team will verify the payment and confirm your registration soon.
                </p>
              </div>
              <button onClick={handleResetAndClose} className="bg-[#4f17a8] text-white px-8 py-3 rounded-xl font-bold w-full hover:bg-[#004b80]">
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={step === 1 ? (e) => { e.preventDefault(); handleNextStep(); } : handleSubmit} className="space-y-6">
              {step === 0 && (
                <div className="space-y-6">
                  <div 
                    className="prose prose-sm max-w-none text-gray-700"
                    dangerouslySetInnerHTML={{ __html: course.description }}
                  />
                  
                  <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={handleResetAndClose} className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors w-1/3">
                      Close
                    </button>
                    <button type="button" onClick={() => setStep(1)} className="flex-1 bg-[#4f17a8] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#3a0f7e] transition-colors shadow-md">
                      Enroll Now
                    </button>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Full Name *</label>
                    <input type="text" required value={name} onChange={e => setName(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10" placeholder="Aarav Sharma" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Email Address *</label>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10" placeholder="aarav@example.com" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5">Phone / Contact *</label>
                    <input type="tel" required value={contact} onChange={e => setContact(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-[#4f17a8] focus:ring-2 focus:ring-[#4f17a8]/10" placeholder="+977 98XXXXXXXX" />
                  </div>
                  
                  <div className="pt-4 flex justify-end gap-3">
                    <button type="button" onClick={() => setStep(0)} className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors w-1/3">
                      Back
                    </button>
                    <button type="submit" className="flex-1 bg-[#4f17a8] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#3a0f7e] transition-colors shadow-md">
                      Continue to Payment
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-2">Select Payment Method</label>
                    <div className="grid grid-cols-2 gap-3">
                      {paymentSettings?.esewaActive && (
                        <button type="button" onClick={() => setPaymentMethod("ESEWA")} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === "ESEWA" ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 hover:border-green-200 text-gray-600"}`}>
                          <span className="font-bold">eSewa</span>
                        </button>
                      )}
                      {paymentSettings?.qrActive && (
                        <button type="button" onClick={() => setPaymentMethod("QR")} className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center justify-center gap-2 ${paymentMethod === "QR" ? "border-[#4f17a8] bg-[#4f17a8]/5 text-[#4f17a8]" : "border-gray-200 hover:border-[#4f17a8]/30 text-gray-600"}`}>
                          <span className="font-bold">Scan QR Code</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {paymentMethod === "QR" && (
                    <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 space-y-4">
                      {paymentSettings?.qrImageUrl ? (
                        <div className="text-center">
                          <p className="text-sm text-gray-600 mb-4">Please scan the QR code below using your banking app or eSewa to make a payment of <strong className="text-[#F37021]">Rs. {course.price}</strong>.</p>
                          <div className="bg-white p-2 rounded-xl shadow-sm inline-block border border-gray-100 mb-4">
                            <img src={paymentSettings.qrImageUrl} alt="Payment QR" className="w-48 h-48 object-contain" />
                          </div>
                          <div>
                            <label className="block text-xs font-bold uppercase tracking-wider text-gray-700 mb-1.5 text-left">Transaction Reference Number *</label>
                            <input type="text" required value={paymentReference} onChange={e => setPaymentReference(e.target.value)} className="w-full px-4 py-3 rounded-xl border border-gray-300 text-sm focus:outline-none focus:border-[#4f17a8]" placeholder="Enter ref / trace number" />
                          </div>
                        </div>
                      ) : (
                        <div className="text-center text-red-500 text-sm flex items-center justify-center gap-2">
                          <AlertCircle className="w-4 h-4" /> QR Code not configured by admin.
                        </div>
                      )}
                    </div>
                  )}

                  {paymentMethod === "ESEWA" && (
                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100 text-center">
                      <p className="text-sm text-green-800 font-medium">You will be securely redirected to eSewa to complete your payment of <strong>Rs. {course.price}</strong>.</p>
                    </div>
                  )}

                  <div className="pt-2 flex gap-3">
                    <button type="button" onClick={() => setStep(1)} className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-semibold hover:bg-gray-50 transition-colors w-1/3">
                      Back
                    </button>
                    <button type="submit" disabled={isSubmitting || (paymentMethod === "QR" && !paymentSettings?.qrImageUrl)} className="flex-1 bg-[#4f17a8] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#3a0f7e] transition-colors shadow-md disabled:opacity-50 flex items-center justify-center gap-2">
                      {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</> : paymentMethod === "ESEWA" ? "Pay with eSewa" : "Submit Enrollment"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
