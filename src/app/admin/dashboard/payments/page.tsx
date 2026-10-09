import { getPaymentSettings } from "@/app/actions/payments";
import { PaymentSettingsForm } from "@/components/admin/PaymentSettingsForm";

export default async function PaymentSettingsPage() {
  const settings = await getPaymentSettings();
  
  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Payment APIs</h2>
        <p className="text-gray-500 text-sm mt-1">Configure your eSewa Merchant credentials and QR Code settings for course enrollments.</p>
      </div>

      <PaymentSettingsForm initialSettings={settings} />
    </div>
  );
}
