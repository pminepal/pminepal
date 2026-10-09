/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { prisma } from "@/lib/prisma";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const courseSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().min(1, "Description is required"),
  instructor: z.string().min(1, "Instructor is required").max(100, "Instructor name too long"),
  duration: z.string().min(1, "Duration is required").max(50, "Duration too long"),
  price: z.number().min(0, "Price must be positive").default(0),
  isPublished: z.boolean().default(true),
});

const courseUpdateSchema = courseSchema.partial();

function parseCourseFormData(formData: FormData) {
  return {
    title: formData.get("title") as string,
    description: formData.get("description") as string,
    instructor: formData.get("instructor") as string,
    duration: formData.get("duration") as string,
    price: parseFloat(formData.get("price") as string) || 0,
    isPublished: formData.get("isPublished") === "true",
  };
}

function parseCourseUpdateFormData(formData: FormData) {
  const priceStr = formData.get("price") as string;
  return {
    title: formData.get("title") as string | undefined,
    description: formData.get("description") as string | undefined,
    instructor: formData.get("instructor") as string | undefined,
    duration: formData.get("duration") as string | undefined,
    price: priceStr ? parseFloat(priceStr) : undefined,
    isPublished: formData.get("isPublished") === "true",
  };
}

export async function getCourses() {
  try {
    const courses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
    });
    return { courses };
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    return { error: "Failed to fetch courses" };
  }
}

export async function createCourse(formData: FormData) {
  try {
    const rawData = parseCourseFormData(formData);
    const result = courseSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        instructor: data.instructor,
        duration: data.duration,
        price: data.price,
        isPublished: data.isPublished,
      },
    });

    revalidatePath("/admin/dashboard/courses");
    revalidatePath("/courses");
    revalidatePath("/");
    
    return { success: true, message: "Course created successfully" };
  } catch (error) {
    console.error("Failed to create course:", error);
    return { success: false, error: "Failed to create course" };
  }
}

export async function deleteCourse(id: string) {
  try {
    await archiveBeforeDelete("Course", prisma.course, id);
    revalidatePath("/admin/dashboard/courses");
    revalidatePath("/courses");
    revalidatePath("/");
    return { success: true, message: "Course deleted successfully" };
  } catch (error) {
    console.error("Failed to delete course:", error);
    return { success: false, error: "Failed to delete course" };
  }
}

export async function updateCourse(id: string, formData: FormData) {
  try {
    const rawData = parseCourseUpdateFormData(formData);
    const result = courseUpdateSchema.safeParse(rawData);
    
    if (!result.success) {
      return { success: false, error: result.error.issues.map((e: any) => e.message).join(", ") };
    }

    const data = result.data;
    await prisma.course.update({
      where: { id },
      data: {
        ...(data.title && { title: data.title }),
        ...(data.description && { description: data.description }),
        ...(data.instructor && { instructor: data.instructor }),
        ...(data.duration && { duration: data.duration }),
        ...(data.price !== undefined && { price: data.price }),
        isPublished: data.isPublished,
      },
    });

    revalidatePath("/admin/dashboard/courses");
    revalidatePath("/courses");
    revalidatePath("/");
    
    return { success: true, message: "Course updated successfully" };
  } catch (error) {
    console.error("Failed to update course:", error);
    return { success: false, error: "Failed to update course" };
  }
}
