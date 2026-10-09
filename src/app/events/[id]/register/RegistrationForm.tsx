"use client";

import { useState } from "react";
import { initiateRegistration } from "@/app/actions/registration";
import { toast } from "sonner";
import { z } from "zod";

const registrationFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().min(1, "Phone number is required").regex(/^(?:\+977[- ]?)?(?:98|97)[0-9]{8}$|^0[1-9][0-9]{6,7}$/, "Please enter a valid Nepali phone number"),
  paymentReference: z.string().trim().min(3, "Payment reference is required"),
});

export default function RegistrationForm({ eventId }: { eventId: string }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setLoading(true);

    const formData = new FormData(form);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string;
    const paymentReference = formData.get("paymentReference") as string;

    const parsed = registrationFormSchema.safeParse({ name, email, phone, paymentReference });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      setLoading(false);
      return;
    }

    try {
      const res = await Promise.race([
        initiateRegistration(eventId, name, email, phone, paymentReference),
        new Promise<{ success: false; error: string }>((resolve) =>
          window.setTimeout(() => resolve({ success: false, error: "The server is taking too long to respond. Please try again." }), 15000)
        ),
      ]);

      if (res.success) {
        toast.success("Registration submitted. We will verify your payment and contact you soon.");
        form.reset();
      } else {
        toast.error(res.error || "Registration failed. Please try again.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Unable to submit registration. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-[#111111] mb-2">Full Name</label>
          <input type="text" name="name" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4f17a8] outline-none transition-all" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-[#111111] mb-2">Email Address</label>
          <input type="email" name="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4f17a8] outline-none transition-all" />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-semibold text-[#111111] mb-2">Phone Number</label>
        <input type="tel" name="phone" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#4f17a8] outline-none transition-all" />
      </div>

      <div className="pt-3">
        <div className="mb-5">
          <label className="mb-2 block text-sm font-semibold text-[#111111]">Payment reference number</label>
          <input type="text" name="paymentReference" required placeholder="Enter the reference shown after payment" className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition-all focus:ring-2 focus:ring-[#4f17a8]" />
          <p className="mt-2 text-xs leading-5 tracking-tight text-gray-500">Complete the QR payment first, then enter its transaction/reference number here.</p>
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full rounded-lg bg-[#4f17a8] py-3.5 text-base font-bold text-white shadow-md transition-all hover:bg-[#3d1086] disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit registration"}
        </button>
      </div>
      <div className="text-center text-xs text-gray-500 mt-4">
        Your registration will be confirmed after the QR payment is verified.
      </div>
    </form>
  );
}
