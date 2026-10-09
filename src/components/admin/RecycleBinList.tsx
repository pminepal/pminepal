"use client";

import { RotateCcw, Trash2 } from "lucide-react";

type Item = { id: string; entity: string; recordId: string; data: unknown; deletedAt: Date };

export function RecycleBinList({ items, restoreAction, deleteAction }: { items: Item[]; restoreAction: (id: string) => Promise<{ success: boolean }>; deleteAction: (id: string) => Promise<{ success: boolean }> }) {
  if (!items.length) return <div className="rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center text-gray-500">The recycle bin is empty.</div>;
  return <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white"><div className="divide-y divide-gray-100">{items.map((item) => { const data = item.data as Record<string, unknown>; const title = String(data.title ?? data.name ?? data.label ?? item.entity); return <div key={item.id} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-bold text-gray-900">{title}</p><p className="mt-1 text-xs uppercase tracking-wider text-gray-500">{item.entity} · deleted {new Date(item.deletedAt).toLocaleDateString()}</p></div><div className="flex gap-2"><button onClick={() => restoreAction(item.id)} className="flex items-center gap-2 rounded-xl bg-[#005E9E] px-4 py-2.5 text-sm font-bold text-white"><RotateCcw className="h-4 w-4" />Restore</button><button onClick={() => deleteAction(item.id)} className="flex items-center gap-2 rounded-xl border border-red-100 px-4 py-2.5 text-sm font-bold text-red-600"><Trash2 className="h-4 w-4" />Delete forever</button></div></div>; })}</div></div>;
}
