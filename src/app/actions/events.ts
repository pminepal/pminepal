"use server";

import { prisma } from "@/lib/prisma";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const eventSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().min(1, "Description is required"),
  date: z.string().min(1, "Date is required").refine((val) => !isNaN(Date.parse(val)), "Invalid date format"),
  location: z.string().min(1, "Location is required").max(200, "Location too long"),
  price: z.number().min(0, "Price must be positive").default(0),
  isPublished: z.boolean().default(true),
});

const eventUpdateSchema = eventSchema.partial();

function parseEventFormData(formData: FormData) {
  return {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    date: formData.get("date") as string,
    location: formData.get("location") as string,
    price: parseFloat(formData.get("price") as string) || 0,
    isPublished: formData.get("isPublished") === "true",
  };
}

function parseEventUpdateFormData(formData: FormData) {
  const dateStr = formData.get("date") as string;
  const priceStr = formData.get("price") as string;
  return {
    title: formData.get("title") as string | undefined,
    description: formData.get("description") as string | undefined,
    date: dateStr ? new Date(dateStr) : undefined,
    location: formData.get("location") as string | undefined,
    price: priceStr ? parseFloat(priceStr) : undefined,
    isPublished: formData.get("isPublished") === "true",
  };
}

export async function getEvents() {
  try {
    const events = await prisma.event.findMany({
      orderBy: { date: "desc" },
    });
    return { events };
  } catch (error) {
    console.error("Failed to fetch events:", error);
    return { error: "Failed to fetch events" };
  }
}

export async function createEvent(formData: FormData) {
  try {
    const rawData = parseEventFormData(formData);
    const result = eventSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.event.create({
      data: {
        title: data.title,
        description: data.description,
        date: new Date(data.date),
        location: data.location,
        price: data.price,
        isPublished: data.isPublished,
      },
    });

    revalidatePath("/admin/dashboard/events");
    revalidatePath("/events");
    revalidatePath("/");
    
    return { success: true, message: "Event created successfully" };
  } catch (error) {
    console.error("Failed to create event:", error);
    return { success: false, error: "Failed to create event" };
  }
}

export async function deleteEvent(id: string) {
  try {
    await archiveBeforeDelete("Event", prisma.event, id);
    revalidatePath("/admin/dashboard/events");
    revalidatePath("/events");
    revalidatePath("/");
    return { success: true, message: "Event deleted successfully" };
  } catch (error) {
    console.error("Failed to delete event:", error);
    return { success: false, error: "Failed to delete event" };
  }
}

export async function updateEvent(id: string, formData: FormData) {
  try {
    const rawData = parseEventUpdateFormData(formData);
    const result = eventUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.event.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.date && { date: data.date }),
        ...(data.location && { location: data.location }),
        ...(data.price !== undefined && { price: data.price }),
        isPublished: data.isPublished,
      },
    });

    revalidatePath("/admin/dashboard/events");
    revalidatePath("/events");
    revalidatePath("/");
    
    return { success: true, message: "Event updated successfully" };
  } catch (error) {
    console.error("Failed to update event:", error);
    return { success: false, error: "Failed to update event" };
  }
}
