import Link from "next/link";
import { CreditCard, Recycle, Settings as SettingsIcon, ShieldCheck } from "lucide-react";

export default function SettingsAdminPage() {
  return (
    <div className="w-full space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-[#111111]">Platform Settings</h1>
        <p className="mt-1 font-medium text-gray-500">Manage platform tools, integrations, and data safely.</p>
      </div>

      <section className="grid gap-5 md:grid-cols-2">
        <Link href="/admin/dashboard/payments" className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#005E9E]/30 hover:shadow-md">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#005E9E]/10 text-[#005E9E]"><CreditCard className="h-6 w-6" /></div>
          <h2 className="text-lg font-bold text-gray-900">Payment APIs</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">Configure eSewa credentials and QR payments used for course enrollments.</p>
          <span className="mt-5 inline-block text-sm font-bold text-[#005E9E] group-hover:underline">Manage payments →</span>
        </Link>
        <Link href="/admin/dashboard/recycle-bin" className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-[#005E9E]/30 hover:shadow-md">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-600"><Recycle className="h-6 w-6" /></div>
          <h2 className="text-lg font-bold text-gray-900">Recycle Bin</h2>
          <p className="mt-2 text-sm leading-6 text-gray-500">Review deleted records and restore them before permanently removing them.</p>
          <span className="mt-5 inline-block text-sm font-bold text-[#005E9E] group-hover:underline">Open recycle bin →</span>
        </Link>
      </section>

      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#005E9E]/10 text-[#005E9E]"><ShieldCheck className="h-5 w-5" /></div>
          <div>
            <h2 className="text-lg font-bold text-gray-900">Environment-managed configuration</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-500">Sensitive platform credentials remain managed through server environment variables. Use the tools above for operational settings and content recovery.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
