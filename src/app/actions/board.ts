"use server";

import { prisma } from "@/lib/prisma";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { saveFileLocally } from "./upload";

const boardMemberSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name too long"),
  role: z.string().trim().min(1, "Role is required").max(100, "Role too long"),
  bio: z.string().optional(),
  message: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  linkedinUrl: z.string().url("Invalid URL").optional().or(z.literal("")),
  expertise: z.string().optional(),
  yearsOfExperience: z.string().optional(),
  certifications: z.string().optional(),
  order: z.number().int().min(0, "Order must be positive").default(0),
});

const boardMemberUpdateSchema = boardMemberSchema.partial();

function parseBoardMemberFormData(formData: FormData) {
  return {
    name: (formData.get("name") as string) || "",
    role: (formData.get("role") as string) || "",
    bio: (formData.get("bio") as string) || "",
    message: (formData.get("message") as string) || "",
    email: (formData.get("email") as string) || "",
    linkedinUrl: (formData.get("linkedinUrl") as string) || "",
    expertise: (formData.get("expertise") as string) || "",
    yearsOfExperience: (formData.get("yearsOfExperience") as string) || "",
    certifications: (formData.get("certifications") as string) || "",
    order: parseInt((formData.get("order") as string) || "0") || 0,
  };
}

function parseBoardMemberUpdateFormData(formData: FormData) {
  const orderStr = formData.get("order") as string;
  return {
    name: formData.get("name") ? (formData.get("name") as string).trim() : undefined,
    role: formData.get("role") ? (formData.get("role") as string).trim() : undefined,
    bio: formData.get("bio") !== null ? (formData.get("bio") as string) : undefined,
    message: formData.get("message") !== null ? (formData.get("message") as string) : undefined,
    email: formData.get("email") !== null ? (formData.get("email") as string) : undefined,
    linkedinUrl: formData.get("linkedinUrl") !== null ? (formData.get("linkedinUrl") as string) : undefined,
    expertise: formData.get("expertise") !== null ? (formData.get("expertise") as string) : undefined,
    yearsOfExperience: formData.get("yearsOfExperience") !== null ? (formData.get("yearsOfExperience") as string) : undefined,
    certifications: formData.get("certifications") !== null ? (formData.get("certifications") as string) : undefined,
    order: orderStr ? parseInt(orderStr) : undefined,
  };
}

export async function getBoardMembers() {
  try {
    const members = await prisma.boardMember.findMany({
      orderBy: { order: "asc" },
    });
    const messages = await prisma.$queryRaw<Array<{ id: string; message: string | null }>>`SELECT "id", "message" FROM "BoardMember"`;
    const messageById = new Map(messages.map((item) => [item.id, item.message]));
    return { members: members.map((member) => ({ ...member, message: messageById.get(member.id) ?? null })) };
  } catch (error) {
    console.error("Failed to fetch board members:", error);
    return { error: "Failed to fetch board members", members: [] };
  }
}

export async function createBoardMember(formData: FormData) {
  try {
    const rawData = parseBoardMemberFormData(formData);
    const result = boardMemberSchema.safeParse(rawData);

    if (!result.success) {
      return {
        success: false,
        error: result.error.issues.map((e) => e.message).join(", "),
      };
    }

    // Handle Image Upload to Supabase bucket 'images'
    let imageUrl: string | null = null;
    const imageFile = formData.get("image") as File | null;
    if (imageFile && imageFile.size > 0 && imageFile.name) {
      imageUrl = await saveFileLocally(imageFile);
    } else {
      const directUrl = formData.get("imageUrl") as string | null;
      if (directUrl && directUrl.trim()) {
        imageUrl = directUrl.trim();
      }
    }

    const data = result.data;
    const created = await prisma.boardMember.create({
      data: {
        name: data.name,
        role: data.role,
        bio: data.bio || null,
        imageUrl: imageUrl || null,
        email: data.email || null,
        linkedinUrl: data.linkedinUrl || null,
        expertise: data.expertise || null,
        yearsOfExperience: data.yearsOfExperience || null,
        certifications: data.certifications || null,
        order: data.order,
      },
    });
    if (data.message !== undefined) {
      await prisma.$executeRaw`UPDATE "BoardMember" SET "message" = ${data.message || null} WHERE "id" = ${created.id}`;
    }

    revalidatePath("/admin/dashboard/board");
    revalidatePath("/board");

    return { success: true, message: "Board member added successfully" };
  } catch (error) {
    console.error("Failed to add board member:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to add board member" };
  }
}

export async function deleteBoardMember(id: string) {
  try {
    await archiveBeforeDelete("BoardMember", prisma.boardMember, id);
    revalidatePath("/admin/dashboard/board");
    revalidatePath("/board");
    return { success: true, message: "Board member deleted successfully" };
  } catch (error) {
    console.error("Failed to delete board member:", error);
    return { success: false, error: "Failed to delete board member" };
  }
}

export async function updateBoardMember(id: string, formData: FormData) {
  try {
    const rawData = parseBoardMemberUpdateFormData(formData);
    const result = boardMemberUpdateSchema.safeParse(rawData);

    if (!result.success) {
      return {
        success: false,
        error: result.error.issues.map((e) => e.message).join(", "),
      };
    }

    // Handle Image Upload
    let imageUrl: string | undefined = undefined;
    const imageFile = formData.get("image") as File | null;
    if (imageFile && imageFile.size > 0 && imageFile.name) {
      imageUrl = (await saveFileLocally(imageFile)) || undefined;
    } else {
      const directUrl = formData.get("imageUrl") as string | null;
      if (directUrl !== null) {
        imageUrl = directUrl.trim() || undefined;
      }
    }

    const data = result.data;
    await prisma.boardMember.update({
      where: { id },
      data: {
        ...(data.name && { name: data.name }),
        ...(data.role && { role: data.role }),
        ...(data.bio !== undefined && { bio: data.bio }),
        ...(imageUrl !== undefined && { imageUrl }),
        ...(data.email !== undefined && { email: data.email || null }),
        ...(data.linkedinUrl !== undefined && { linkedinUrl: data.linkedinUrl || null }),
        ...(data.expertise !== undefined && { expertise: data.expertise || null }),
        ...(data.yearsOfExperience !== undefined && { yearsOfExperience: data.yearsOfExperience || null }),
        ...(data.certifications !== undefined && { certifications: data.certifications || null }),
        ...(data.order !== undefined && { order: data.order }),
      },
    });
    if (data.message !== undefined) {
      await prisma.$executeRaw`UPDATE "BoardMember" SET "message" = ${data.message || null} WHERE "id" = ${id}`;
    }

    revalidatePath("/admin/dashboard/board");
    revalidatePath("/board");

    return { success: true, message: "Board member updated successfully" };
  } catch (error) {
    console.error("Failed to update board member:", error);
    return { success: false, error: error instanceof Error ? error.message : "Failed to update board member" };
  }
}
