"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

const registrationSchema = z.object({
  eventId: z.string().trim().min(1, "Event ID is required"),
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Invalid email address"),
  phone: z.string().trim().min(1, "Phone number is required").regex(/^(?:\+977[- ]?)?(?:98|97)[0-9]{8}$|^0[1-9][0-9]{6,7}$/, "Invalid Nepali phone number"),
  paymentReference: z.string().trim().min(3, "Payment reference is required"),
});

export async function initiateRegistration(eventId: string, name: string, email: string, phone: string, paymentReference: string) {
  try {
    const parsedData = registrationSchema.parse({ eventId, name, email, phone, paymentReference });
    const event = await prisma.event.findUnique({ where: { id: parsedData.eventId } });
    if (!event) throw new Error("Event not found");

    // Create a pending registration
    const registration = await prisma.eventRegistration.create({
      data: {
        eventId: parsedData.eventId,
        name: parsedData.name,
        email: parsedData.email,
        phone: parsedData.phone,
        paymentReference: parsedData.paymentReference,
        paymentStatus: "PENDING",
      },
    });

    return { success: true, registrationId: registration.id };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }
    console.error("Failed to initiate registration:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to initiate registration" };
  }
}
