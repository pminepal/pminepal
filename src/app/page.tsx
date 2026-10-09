import { Suspense } from "react";
import { getHeroSettings } from "@/app/actions/hero";
import { HomeContent } from "./HomeContent";

export default async function Home() {
  const { settings } = await getHeroSettings();
  
  return (
    <Suspense fallback={<div className="min-h-screen animate-pulse bg-gray-50" />}>
      <HomeContent heroImages={settings?.imageUrls || []} />
    </Suspense>
  );
}
