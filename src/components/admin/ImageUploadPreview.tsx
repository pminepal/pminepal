"use client";

import { useEffect, useState } from "react";

export function ImageUploadPreview({ name, currentUrl, disabled }: { name: string; currentUrl?: string | null; disabled?: boolean }) {
  const [preview, setPreview] = useState(currentUrl || "");
  useEffect(() => () => { if (preview.startsWith("blob:")) URL.revokeObjectURL(preview); }, [preview]);
  return <div className="space-y-3"><input type="file" name={name} accept="image/*" disabled={disabled} onChange={(event) => { const file = event.target.files?.[0]; if (file) setPreview(URL.createObjectURL(file)); }} className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2 disabled:opacity-50" />{preview && <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-50"><img src={preview} alt="Selected image preview" className="h-40 w-full object-cover" /></div>}</div>;
}
