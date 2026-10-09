"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function getEventRegistrations() {
  try {
    const registrations = await prisma.eventRegistration.findMany({
      orderBy: { createdAt: "desc" },
      include: { event: { select: { title: true, date: true, price: true } } },
    });
    return { registrations };
  } catch (error) {
    console.error("Error fetching event registrations:", error);
    return { registrations: [] };
  }
}

export async function updateEventRegistrationStatus(id: string, paymentStatus: "SUCCESS" | "FAILURE") {
  try {
    await prisma.eventRegistration.update({ where: { id }, data: { paymentStatus } });
    revalidatePath("/admin/dashboard/event-registrations");
    return { success: true };
  } catch (error) {
    console.error("Error updating event registration status:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to update status" };
  }
}
