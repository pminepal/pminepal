import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import RegistrationForm from "./RegistrationForm";
import { getPaymentSettings } from "@/app/actions/payments";

export default async function EventRegistrationPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const event = await prisma.event.findUnique({
    where: { id: params.id },
  });

  if (!event) notFound();

  const paymentSettings = await getPaymentSettings();

  return (
    <div className="min-h-screen bg-gray-50 py-8 sm:py-12 lg:py-16">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-br from-white to-purple-50/50 p-5 sm:p-8 lg:p-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#f37021]">Event registration</p>
            <h1 className="text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl lg:text-4xl">{event.title}</h1>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-gray-600">
              <div>Date: {new Date(event.date).toLocaleDateString()}</div>
              <div>Location: {event.location}</div>
              <div>Fee: <span className="font-bold text-[#4f17a8]">Rs. {event.price.toLocaleString()}</span></div>
            </div>
          </div>

          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:p-10">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-gray-900">Complete your registration</h2>
              <p className="mt-2 max-w-2xl text-justify text-sm leading-6 tracking-tight text-gray-600">
                Fill in your details and complete the payment using the QR code. Your registration will remain pending until our team verifies the payment. Please keep your payment confirmation available for reference.
              </p>
              <div className="mt-7"><RegistrationForm eventId={event.id} /></div>
            </div>

            <aside className="h-fit rounded-2xl border border-purple-100 bg-purple-50/60 p-5 text-center">
              <h2 className="text-lg font-bold tracking-tight text-[#230a49]">Pay by QR code</h2>
              <p className="mt-2 text-justify text-sm leading-6 tracking-tight text-gray-600">Scan the code with your banking app or supported wallet, then submit the form.</p>
              {paymentSettings?.qrImageUrl ? (
                <img src={paymentSettings.qrImageUrl} alt="Event payment QR code" className="mx-auto mt-5 aspect-square w-full max-w-[300px] rounded-xl bg-white object-contain p-3 shadow-sm" />
              ) : (
                <p className="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800">Payment QR code is currently unavailable. Please contact the chapter.</p>
              )}
              <p className="mt-4 text-xs leading-5 text-gray-500">After payment, your details will be reviewed by the PMI Nepal team.</p>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
