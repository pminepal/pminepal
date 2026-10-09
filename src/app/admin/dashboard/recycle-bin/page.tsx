import { getRecycleBinItems, permanentlyDeleteRecycleBinItem, restoreRecycleBinItem } from "@/app/actions/recycleBin";
import { RecycleBinList } from "@/components/admin/RecycleBinList";

export const revalidate = 0;

export default async function RecycleBinPage() {
  const items = await getRecycleBinItems();
  return <div><div className="mb-8"><h1 className="text-2xl font-extrabold">Recycle Bin</h1><p className="mt-1 font-medium text-gray-500">Restore deleted records or permanently remove them.</p></div><RecycleBinList items={items} restoreAction={restoreRecycleBinItem} deleteAction={permanentlyDeleteRecycleBinItem} /></div>;
}
