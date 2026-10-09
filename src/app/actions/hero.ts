"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { saveFileLocally } from "./upload";

export async function getHeroSettings() {
  try {
    const settings = await prisma.heroSettings.upsert({
      where: { id: "singleton" },
      update: {},
      create: {
        id: "singleton",
        imageUrls: [],
      }
    });
    
    return { success: true, settings };
  } catch (error) {
    console.error("Failed to fetch hero settings:", error);
    return { success: false, error: "Failed to fetch hero settings" };
  }
}

export async function updateHeroImages(formData: FormData) {
  try {
    const settings = await prisma.heroSettings.findUnique({ where: { id: "singleton" } });
    const currentUrls = settings?.imageUrls || [];
    
    // Check if we are deleting an image
    const deleteUrl = formData.get("deleteUrl") as string;
    if (deleteUrl) {
      const newUrls = currentUrls.filter(url => url !== deleteUrl);
      
      await prisma.heroSettings.update({
        where: { id: "singleton" },
        data: { imageUrls: newUrls },
      });
      
      revalidatePath("/");
      revalidatePath("/admin/dashboard/hero");
      return { success: true, message: "Image removed successfully" };
    }
    
    // Check if we are uploading a new image
    const imageFile = formData.get("image") as File;
    if (imageFile && imageFile.size > 0) {
      const url = await saveFileLocally(imageFile);
      if (!url) {
        return { success: false, error: "Failed to upload image" };
      }
      
      const newUrls = [...currentUrls, url];
      await prisma.heroSettings.upsert({
        where: { id: "singleton" },
        update: { imageUrls: newUrls },
        create: { id: "singleton", imageUrls: newUrls },
      });
      
      revalidatePath("/");
      revalidatePath("/admin/dashboard/hero");
      return { success: true, message: "Image added successfully" };
    }
    
    return { success: false, error: "No action provided" };
  } catch (error) {
    console.error("Failed to update hero images:", error);
    return { success: false, error: "Failed to update hero images" };
  }
}
