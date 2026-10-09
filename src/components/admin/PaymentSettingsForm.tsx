"use client";

import { useState } from "react";
import { Save, Loader2, Image as ImageIcon } from "lucide-react";
import { toast } from "sonner";
import { updatePaymentSettings } from "@/app/actions/payments";
import { saveFileLocally as uploadImage } from "@/app/actions/upload";
import { compressImage } from "@/lib/imageCompression";
import Image from "next/image";

export function PaymentSettingsForm({ initialSettings }: { initialSettings: any }) {
  const [esewaActive, setEsewaActive] = useState(initialSettings?.esewaActive || false);
  const [esewaMerchantId, setEsewaMerchantId] = useState(initialSettings?.esewaMerchantId || "");
  const [esewaSecretKey, setEsewaSecretKey] = useState(initialSettings?.esewaSecretKey || "");
  
  const [qrActive, setQrActive] = useState(initialSettings?.qrActive || false);
  const [qrImageUrl, setQrImageUrl] = useState(initialSettings?.qrImageUrl || "");
  
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const compressedFile = await compressImage(file);
      
      const url = await uploadImage(compressedFile);
      if (url) {
        setQrImageUrl(url);
        toast.success("QR Code uploaded successfully");
      } else {
        toast.error("Failed to upload image");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error processing image");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    try {
      const res = await updatePaymentSettings({
        esewaActive,
        esewaMerchantId,
        esewaSecretKey,
        qrActive,
        qrImageUrl,
      });
      
      if (res.success) {
        toast.success("Payment settings updated successfully!");
      } else {
        toast.error("Failed to update settings.");
      }
    } catch (error) {
      toast.error("An error occurred");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-8">
      {/* eSewa Settings */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">eSewa Integration</h3>
            <p className="text-sm text-gray-500">Configure your eSewa merchant account for automatic payment processing.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={esewaActive} onChange={(e) => setEsewaActive(e.target.checked)} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#005E9E]"></div>
            <span className="ml-3 text-sm font-medium text-gray-900">{esewaActive ? 'Active' : 'Disabled'}</span>
          </label>
        </div>

        {esewaActive && (
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Merchant ID (Product Code)</label>
              <input type="text" value={esewaMerchantId} onChange={(e) => setEsewaMerchantId(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#005E9E] focus:border-transparent" placeholder="e.g. EPAYTEST" required={esewaActive} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Secret Key</label>
              <input type="password" value={esewaSecretKey} onChange={(e) => setEsewaSecretKey(e.target.value)} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#005E9E] focus:border-transparent" placeholder="Enter eSewa Secret Key" required={esewaActive} />
            </div>
          </div>
        )}
      </div>

      {/* QR Settings */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">QR Code Payments</h3>
            <p className="text-sm text-gray-500">Allow users to scan a QR code and upload a reference number.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input type="checkbox" checked={qrActive} onChange={(e) => setQrActive(e.target.checked)} className="sr-only peer" />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#005E9E]"></div>
            <span className="ml-3 text-sm font-medium text-gray-900">{qrActive ? 'Active' : 'Disabled'}</span>
          </label>
        </div>

        {qrActive && (
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-1">Bank or eSewa QR Image</label>
            <div className="flex items-start gap-6">
              {qrImageUrl ? (
                <div className="relative w-40 h-40 rounded-xl overflow-hidden border border-gray-200">
                  <Image src={qrImageUrl} alt="QR Code" fill className="object-contain" />
                </div>
              ) : (
                <div className="w-40 h-40 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex items-center justify-center flex-col text-gray-400">
                  <ImageIcon className="w-8 h-8 mb-2" />
                  <span className="text-xs font-medium">No QR Uploaded</span>
                </div>
              )}
              
              <div className="flex-1">
                <label className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer">
                  {isUploading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Uploading...</>
                  ) : (
                    "Upload New QR Image"
                  )}
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={isUploading} />
                </label>
                <p className="mt-2 text-xs text-gray-500">Max size: 5MB. Will be automatically compressed.</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-end">
        <button type="submit" disabled={isSaving} className="flex items-center gap-2 px-6 py-2.5 bg-[#005E9E] text-white rounded-xl font-medium hover:bg-[#004b80] transition-colors disabled:opacity-50">
          {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Settings
        </button>
      </div>
    </form>
  );
}
