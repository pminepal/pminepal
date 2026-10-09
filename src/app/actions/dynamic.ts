"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { saveFileLocally } from "@/app/actions/upload";

// --- Zod Schemas ---

const newsSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  content: z.string().min(1, "Content is required"),
  imageUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  isPublished: z.boolean().default(true),
});

const newsUpdateSchema = newsSchema.partial();

const roleSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().min(1, "Description is required"),
  requirements: z.string().optional(),
  status: z.enum(["OPEN", "CLOSED"]).default("OPEN"),
});

const roleUpdateSchema = roleSchema.partial();

const mentorSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  company: z.string().max(100, "Company name too long").optional().or(z.literal("")),
  bio: z.string().optional(),
  expertise: z.string().max(500, "Expertise too long").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Invalid LinkedIn URL").optional().or(z.literal("")),
  imageUrl: z.string().url("Invalid image URL").optional().or(z.literal("")),
  isActive: z.boolean().default(true),
});

const mentorUpdateSchema = mentorSchema.partial();

const speakerSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  eventName: z.string().min(1, "Event name is required").max(200, "Event name too long"),
  date: z.string().optional().refine((val) => !val || !isNaN(Date.parse(val)), "Invalid date format"),
  description: z.string().min(1, "Description is required"),
  status: z.enum(["OPEN", "CLOSED"]).default("OPEN"),
});

const speakerUpdateSchema = speakerSchema.partial();

const sponsorshipSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name too long"),
  price: z.number().min(0, "Price must be positive").optional(),
  description: z.string().min(1, "Description is required"),
  benefits: z.string().optional(),
  isAvailable: z.boolean().default(true),
});

const sponsorshipUpdateSchema = sponsorshipSchema.partial();

const galleryImageSchema = z.object({
  url: z.string().min(1, "URL is required"),
  caption: z.string().optional(),
});

// --- Form Data Parsers ---

function parseNewsFormData(formData: FormData) {
  return {
    title: formData.get("title") as string,
    content: formData.get("content") as string,
    imageUrl: "",
    isPublished: formData.get("isPublished") === "true",
  };
}

function parseRoleFormData(formData: FormData) {
  return {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    requirements: formData.get("requirements") as string,
    status: formData.get("status") as string,
  };
}

function parseMentorFormData(formData: FormData) {
  return {
    name: formData.get("name") as string,
    title: formData.get("title") as string,
    company: formData.get("company") as string,
    bio: formData.get("bio") as string,
    expertise: formData.get("expertise") as string,
    linkedinUrl: formData.get("linkedinUrl") as string,
    imageUrl: "",
    isActive: formData.get("isActive") === "true",
  };
}

function parseSpeakerFormData(formData: FormData) {
  const dateStr = formData.get("date") as string;
  return {
    title: formData.get("title") as string,
    eventName: formData.get("eventName") as string,
    date: dateStr || undefined,
    description: formData.get("description") as string,
    status: formData.get("status") as string,
  };
}

function parseSponsorshipFormData(formData: FormData) {
  const priceStr = formData.get("price") as string;
  return {
    name: formData.get("name") as string,
    price: priceStr ? parseFloat(priceStr) : undefined,
    description: formData.get("description") as string,
    benefits: formData.get("benefits") as string,
    isAvailable: formData.get("isAvailable") === "true",
  };
}

// --- News ---

export async function getNews() {
  try {
    const news = await prisma.news.findMany({ orderBy: { publishedAt: "desc" } });
    return { news };
  } catch (error) {
    console.error("Failed to fetch news:", error);
    return { success: false, error: "Failed to fetch news" };
  }
}

export async function createNews(formData: FormData) {
  try {
    const rawData = parseNewsFormData(formData);
    const result = newsSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    const imageFile = formData.get("file") as File | null;
    const imageUrl = imageFile?.size ? await saveFileLocally(imageFile, true) : null;
    await prisma.news.create({ 
      data: {
        title: data.title,
        content: data.content,
        imageUrl,
        isPublished: data.isPublished,
      }
    });
    revalidatePath("/admin/dashboard/news");
    revalidatePath("/news");
    return { success: true, message: "News article created successfully" };
  } catch (error) {
    console.error("Failed to create news:", error);
    return { success: false, error: "Failed to create news" };
  }
}

export async function updateNews(id: string, formData: FormData) {
  try {
    const rawData = parseNewsFormData(formData);
    const result = newsUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    const imageFile = formData.get("file") as File | null;
    const imageUrl = imageFile?.size ? await saveFileLocally(imageFile, true) : undefined;
    await prisma.news.update({ 
      where: { id }, 
      data: {
        ...(data.title && { title: data.title }),
        ...(data.content && { content: data.content }),
        ...(imageUrl !== undefined && { imageUrl }),
        isPublished: data.isPublished,
      }
    });
    revalidatePath("/admin/dashboard/news");
    revalidatePath("/news");
    return { success: true, message: "News article updated successfully" };
  } catch (error) {
    console.error("Failed to update news:", error);
    return { success: false, error: "Failed to update news" };
  }
}

export async function deleteNews(id: string) {
  try {
    await archiveBeforeDelete("News", prisma.news, id);
    revalidatePath("/admin/dashboard/news");
    revalidatePath("/news");
    return { success: true, message: "News article deleted successfully" };
  } catch (error) {
    console.error("Failed to delete news:", error);
    return { success: false, error: "Failed to delete news" };
  }
}

// --- VolunteerRoles ---

export async function getRoles() {
  try {
    const roles = await prisma.volunteerRole.findMany({ orderBy: { createdAt: "desc" } });
    return { roles };
  } catch (error) {
    console.error("Failed to fetch roles:", error);
    return { success: false, error: "Failed to fetch roles" };
  }
}

export async function createRole(formData: FormData) {
  try {
    const rawData = parseRoleFormData(formData);
    const result = roleSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.volunteerRole.create({ data });
    revalidatePath("/admin/dashboard/roles");
    revalidatePath("/open-roles");
    return { success: true, message: "Volunteer role created successfully" };
  } catch (error) {
    console.error("Failed to create role:", error);
    return { success: false, error: "Failed to create role" };
  }
}

export async function updateRole(id: string, formData: FormData) {
  try {
    const rawData = parseRoleFormData(formData);
    const result = roleUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.volunteerRole.update({ where: { id }, data });
    revalidatePath("/admin/dashboard/roles");
    revalidatePath("/open-roles");
    return { success: true, message: "Volunteer role updated successfully" };
  } catch (error) {
    console.error("Failed to update role:", error);
    return { success: false, error: "Failed to update role" };
  }
}

export async function deleteRole(id: string) {
  try {
    await archiveBeforeDelete("VolunteerRole", prisma.volunteerRole, id);
    revalidatePath("/admin/dashboard/roles");
    revalidatePath("/open-roles");
    return { success: true, message: "Volunteer role deleted successfully" };
  } catch (error) {
    console.error("Failed to delete role:", error);
    return { success: false, error: "Failed to delete role" };
  }
}

// --- Mentors ---

export async function getMentors() {
  try {
    const mentors = await prisma.mentor.findMany({ orderBy: { createdAt: "desc" } });
    return { mentors };
  } catch (error) {
    console.error("Failed to fetch mentors:", error);
    return { success: false, error: "Failed to fetch mentors" };
  }
}

export async function createMentor(formData: FormData) {
  try {
    const rawData = parseMentorFormData(formData);
    const result = mentorSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    const file = formData.get("file") as File | null;
    const imageUrl = file?.size ? await saveFileLocally(file, true) : null;
    await prisma.mentor.create({ data: { ...data, imageUrl } });
    revalidatePath("/admin/dashboard/mentors");
    revalidatePath("/mentor-directory");
    return { success: true, message: "Mentor created successfully" };
  } catch (error) {
    console.error("Failed to create mentor:", error);
    return { success: false, error: "Failed to create mentor" };
  }
}

export async function updateMentor(id: string, formData: FormData) {
  try {
    const rawData = parseMentorFormData(formData);
    const result = mentorUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    const file = formData.get("file") as File | null;
    const imageUrl = file?.size ? await saveFileLocally(file, true) : undefined;
    await prisma.mentor.update({ where: { id }, data: { ...data, ...(imageUrl !== undefined && { imageUrl }) } });
    revalidatePath("/admin/dashboard/mentors");
    revalidatePath("/mentor-directory");
    return { success: true, message: "Mentor updated successfully" };
  } catch (error) {
    console.error("Failed to update mentor:", error);
    return { success: false, error: "Failed to update mentor" };
  }
}

export async function deleteMentor(id: string) {
  try {
    await archiveBeforeDelete("Mentor", prisma.mentor, id);
    revalidatePath("/admin/dashboard/mentors");
    revalidatePath("/mentor-directory");
    return { success: true, message: "Mentor deleted successfully" };
  } catch (error) {
    console.error("Failed to delete mentor:", error);
    return { success: false, error: "Failed to delete mentor" };
  }
}

// --- Speaker Opportunities ---

export async function getSpeakers() {
  try {
    const speakers = await prisma.speakerOpportunity.findMany({ orderBy: { createdAt: "desc" } });
    return { speakers };
  } catch (error) {
    console.error("Failed to fetch speakers:", error);
    return { success: false, error: "Failed to fetch speakers" };
  }
}

export async function createSpeaker(formData: FormData) {
  try {
    const rawData = parseSpeakerFormData(formData);
    const result = speakerSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.speakerOpportunity.create({ 
      data: {
        ...data,
        date: data.date ? new Date(data.date) : null,
      }
    });
    revalidatePath("/admin/dashboard/speakers");
    revalidatePath("/speaker-opportunities");
    return { success: true, message: "Speaker opportunity created successfully" };
  } catch (error) {
    console.error("Failed to create speaker:", error);
    return { success: false, error: "Failed to create speaker" };
  }
}

export async function updateSpeaker(id: string, formData: FormData) {
  try {
    const rawData = parseSpeakerFormData(formData);
    const result = speakerUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.speakerOpportunity.update({ 
      where: { id }, 
      data: {
        ...data,
        date: data.date ? new Date(data.date) : undefined,
      }
    });
    revalidatePath("/admin/dashboard/speakers");
    revalidatePath("/speaker-opportunities");
    return { success: true, message: "Speaker opportunity updated successfully" };
  } catch (error) {
    console.error("Failed to update speaker:", error);
    return { success: false, error: "Failed to update speaker" };
  }
}

export async function deleteSpeaker(id: string) {
  try {
    await archiveBeforeDelete("SpeakerOpportunity", prisma.speakerOpportunity, id);
    revalidatePath("/admin/dashboard/speakers");
    revalidatePath("/speaker-opportunities");
    return { success: true, message: "Speaker opportunity deleted successfully" };
  } catch (error) {
    console.error("Failed to delete speaker:", error);
    return { success: false, error: "Failed to delete speaker" };
  }
}

// --- Sponsorships ---

export async function getSponsorships() {
  try {
    const sponsorships = await prisma.sponsorshipPackage.findMany({ orderBy: { price: "desc" } });
    return { sponsorships };
  } catch (error) {
    console.error("Failed to fetch sponsorships:", error);
    return { success: false, error: "Failed to fetch sponsorships" };
  }
}

export async function createSponsorship(formData: FormData) {
  try {
    const rawData = parseSponsorshipFormData(formData);
    const result = sponsorshipSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.sponsorshipPackage.create({ data });
    revalidatePath("/admin/dashboard/sponsorships");
    revalidatePath("/sponsorship");
    return { success: true, message: "Sponsorship package created successfully" };
  } catch (error) {
    console.error("Failed to create sponsorship:", error);
    return { success: false, error: "Failed to create sponsorship" };
  }
}

export async function updateSponsorship(id: string, formData: FormData) {
  try {
    const rawData = parseSponsorshipFormData(formData);
    const result = sponsorshipUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.sponsorshipPackage.update({ where: { id }, data });
    revalidatePath("/admin/dashboard/sponsorships");
    revalidatePath("/sponsorship");
    return { success: true, message: "Sponsorship package updated successfully" };
  } catch (error) {
    console.error("Failed to update sponsorship:", error);
    return { success: false, error: "Failed to update sponsorship" };
  }
}

export async function deleteSponsorship(id: string) {
  try {
    await archiveBeforeDelete("SponsorshipPackage", prisma.sponsorshipPackage, id);
    revalidatePath("/admin/dashboard/sponsorships");
    revalidatePath("/sponsorship");
    return { success: true, message: "Sponsorship package deleted successfully" };
  } catch (error) {
    console.error("Failed to delete sponsorship:", error);
    return { success: false, error: "Failed to delete sponsorship" };
  }
}

// --- Gallery ---

export async function getGalleryImages() {
  try {
    const images = await prisma.galleryImage.findMany({ orderBy: { createdAt: "desc" } });
    return { images };
  } catch (error) {
    console.error("Failed to fetch gallery images:", error);
    return { success: false, error: "Failed to fetch gallery images" };
  }
}

export async function createGalleryImage(data: { url: string; caption?: string }) {
  try {
    const result = galleryImageSchema.safeParse(data);
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }
    await prisma.galleryImage.create({ data: result.data });
    revalidatePath("/admin/dashboard/gallery");
    return { success: true, message: "Gallery image added successfully" };
  } catch (error) {
    console.error("Failed to create gallery image:", error);
    return { success: false, error: "Failed to create gallery image" };
  }
}

export async function deleteGalleryImage(id: string) {
  try {
    await archiveBeforeDelete("GalleryImage", prisma.galleryImage, id);
    revalidatePath("/admin/dashboard/gallery");
    return { success: true, message: "Gallery image deleted successfully" };
  } catch (error) {
    console.error("Failed to delete gallery image:", error);
    return { success: false, error: "Failed to delete gallery image" };
  }
}

// --- Contacts ---

export async function getContactMessages() {
  try {
    const messages = await prisma.contactMessage.findMany({ orderBy: { createdAt: "desc" } });
    return { messages };
  } catch (error) {
    console.error("Failed to fetch contact messages:", error);
    return { success: false, error: "Failed to fetch contact messages" };
  }
}

export async function deleteContactMessage(id: string) {
  try {
    await archiveBeforeDelete("ContactMessage", prisma.contactMessage, id);
    revalidatePath("/admin/dashboard/contacts");
    return { success: true, message: "Contact message deleted successfully" };
  } catch (error) {
    console.error("Failed to delete contact message:", error);
    return { success: false, error: "Failed to delete contact message" };
  }
}

// --- Surveys ---

export async function getSurveyResponses() {
  try {
    const surveys = await prisma.surveyResponse.findMany({ orderBy: { createdAt: "desc" } });
    return { surveys };
  } catch (error) {
    console.error("Failed to fetch survey responses:", error);
    return { success: false, error: "Failed to fetch survey responses" };
  }
}

export async function deleteSurveyResponse(id: string) {
  try {
    await archiveBeforeDelete("SurveyResponse", prisma.surveyResponse, id);
    revalidatePath("/admin/dashboard/surveys");
    return { success: true, message: "Survey response deleted successfully" };
  } catch (error) {
    console.error("Failed to delete survey response:", error);
    return { success: false, error: "Failed to delete survey response" };
  }
}
