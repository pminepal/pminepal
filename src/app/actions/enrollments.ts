"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function submitCourseEnrollment(data: {
  name: string;
  email: string;
  contact: string;
  courseId: string;
  paymentMethod: "ESEWA" | "QR";
  paymentReference?: string;
}) {
  try {
    const enrollment = await prisma.courseEnrollment.create({
      data: {
        name: data.name,
        email: data.email,
        contact: data.contact,
        courseId: data.courseId,
        paymentMethod: data.paymentMethod,
        paymentReference: data.paymentReference,
        status: "PENDING",
      },
    });

    return { success: true, enrollmentId: enrollment.id };
  } catch (error: any) {
    console.error("Error submitting enrollment:", error);
    return { success: false, error: error.message || "Failed to submit enrollment" };
  }
}

export async function getCourseEnrollments() {
  try {
    const enrollments = await prisma.courseEnrollment.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        course: {
          select: { title: true }
        }
      }
    });
    return { enrollments };
  } catch (error) {
    console.error("Error fetching enrollments:", error);
    return { enrollments: [] };
  }
}

export async function updateEnrollmentStatus(id: string, status: "APPROVED" | "DENIED") {
  try {
    await prisma.courseEnrollment.update({
      where: { id },
      data: { status },
    });
    revalidatePath("/admin/dashboard/enrollments");
    return { success: true };
  } catch (error) {
    console.error("Error updating enrollment status:", error);
    return { success: false };
  }
}
