"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getPaymentSettings() {
  try {
    let settings = await prisma.paymentSettings.findFirst();
    if (!settings) {
      settings = await prisma.paymentSettings.create({
        data: {
          id: "default",
          esewaActive: false,
          qrActive: false,
        }
      });
    }
    return settings;
  } catch (error) {
    console.error("Error fetching payment settings:", error);
    return null;
  }
}

export async function updatePaymentSettings(data: {
  esewaActive: boolean;
  esewaMerchantId?: string | null;
  esewaSecretKey?: string | null;
  qrActive: boolean;
  qrImageUrl?: string | null;
}) {
  try {
    let settings = await prisma.paymentSettings.findFirst();
    
    if (!settings) {
      settings = await prisma.paymentSettings.create({
        data: {
          id: "default",
          ...data,
        }
      });
    } else {
      settings = await prisma.paymentSettings.update({
        where: { id: settings.id },
        data,
      });
    }
    
    revalidatePath("/admin/dashboard/payments");
    revalidatePath("/courses");
    return { success: true, settings };
  } catch (error) {
    console.error("Error updating payment settings:", error);
    return { success: false };
  }
}
