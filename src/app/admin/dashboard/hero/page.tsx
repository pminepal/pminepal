import { getHeroSettings } from "@/app/actions/hero";
import HeroSettingsClient from "./HeroSettingsClient";

export const revalidate = 0;

export default async function HeroPage() {
  const { settings } = await getHeroSettings();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hero Section Images</h1>
        <p className="text-gray-500 text-sm mt-1">Manage the images displayed in the homepage hero slider.</p>
      </div>

      <HeroSettingsClient initialUrls={settings?.imageUrls || []} />
    </div>
  );
}
