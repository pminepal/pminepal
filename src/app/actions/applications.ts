"use server";

import { prisma } from "@/lib/prisma";
import { archiveBeforeDelete } from "@/lib/recycleBin";
import { applicationSchema } from "@/lib/validations/application";
import { saveCvFile } from "./upload";
import { revalidatePath } from "next/cache";

export async function submitApplication(formData: FormData) {
  try {
    const rawData = {
      name: (formData.get("name") as string) || "",
      contact: (formData.get("contact") as string) || "",
      email: (formData.get("email") as string) || "",
      roleType: (formData.get("roleType") as string) || "",
      expertise: (formData.get("expertise") as string) || "",
      yearsOfExperience: (formData.get("yearsOfExperience") as string) || "",
      hasPMIId: formData.get("hasPMIId") === "true" || formData.get("hasPMIId") === "yes",
      PMIId: (formData.get("PMIId") as string) || undefined,
    };

    const parsed = applicationSchema.safeParse(rawData);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      parsed.error.issues.forEach((issue) => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0].toString()] = issue.message;
        }
      });
      return {
        success: false,
        error: "Please correct the errors in the form.",
        fieldErrors,
      };
    }

    // Handle CV file
    const cvFile = formData.get("cv") as File | null;
    let cvUrl: string | null = null;
    if (cvFile && cvFile.size > 0 && cvFile.name) {
      // Validate file size: 10MB limit
      if (cvFile.size > 10 * 1024 * 1024) {
        return {
          success: false,
          error: "File size exceeds 10MB limit.",
          fieldErrors: { cv: "File size must be under 10MB" },
        };
      }
      cvUrl = await saveCvFile(cvFile);
    }

    const application = await prisma.mentorshipApplication.create({
      data: {
        name: parsed.data.name,
        contact: parsed.data.contact,
        email: parsed.data.email,
        roleType: parsed.data.roleType,
        expertise: parsed.data.expertise,
        yearsOfExperience: parsed.data.yearsOfExperience,
        hasPMIId: parsed.data.hasPMIId,
        PMIId: parsed.data.PMIId || null,
        cvUrl: cvUrl || null,
        status: "PENDING",
      },
    });

    revalidatePath("/admin/dashboard/applications");
    revalidatePath("/mentorship");
    revalidatePath("/open-roles");

    return {
      success: true,
      message: "Your application has been submitted successfully!",
      id: application.id,
    };
  } catch (error: unknown) {
    console.error("Application submission error:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to submit application. Please try again.",
    };
  }
}

export async function getApplications(filters?: { status?: string; roleType?: string; search?: string }) {
  try {
    const where: Record<string, unknown> = {};

    if (filters?.status && filters.status !== "ALL") {
      where.status = filters.status;
    }

    if (filters?.roleType && filters.roleType !== "ALL") {
      where.roleType = filters.roleType;
    }

    if (filters?.search) {
      where.OR = [
        { name: { contains: filters.search, mode: "insensitive" } },
        { email: { contains: filters.search, mode: "insensitive" } },
        { contact: { contains: filters.search, mode: "insensitive" } },
        { expertise: { contains: filters.search, mode: "insensitive" } },
        { PMIId: { contains: filters.search, mode: "insensitive" } },
      ];
    }

    const [applications, total, pendingCount, acceptedCount, rejectedCount] = await Promise.all([
      prisma.mentorshipApplication.findMany({
        where,
        orderBy: { createdAt: "desc" },
      }),
      prisma.mentorshipApplication.count(),
      prisma.mentorshipApplication.count({ where: { status: "PENDING" } }),
      prisma.mentorshipApplication.count({ where: { status: "ACCEPTED" } }),
      prisma.mentorshipApplication.count({ where: { status: "REJECTED" } }),
    ]);

    return {
      success: true,
      applications,
      counts: {
        total,
        pending: pendingCount,
        accepted: acceptedCount,
        rejected: rejectedCount,
      },
    };
  } catch (error: unknown) {
    console.error("Failed to fetch applications:", error);
    return {
      success: false,
      error: "Failed to load applications",
      applications: [],
      counts: { total: 0, pending: 0, accepted: 0, rejected: 0 },
    };
  }
}

export async function updateApplicationStatus(
  id: string,
  status: "ACCEPTED" | "REJECTED" | "PENDING",
  options?: {
    adminNotes?: string;
    addToMentorDirectory?: boolean;
    mentorTitle?: string;
    mentorCompany?: string;
  }
) {
  try {
    const app = await prisma.mentorshipApplication.findUnique({
      where: { id },
    });

    if (!app) {
      return { success: false, error: "Application not found" };
    }

    // Update the application status
    await prisma.mentorshipApplication.update({
      where: { id },
      data: {
        status,
        adminNotes: options?.adminNotes !== undefined ? options.adminNotes : app.adminNotes,
      },
    });

    // If accepted as a mentor and requested to add to public Mentor Directory:
    if (status === "ACCEPTED" && app.roleType === "MENTOR" && options?.addToMentorDirectory) {
      await prisma.mentor.create({
        data: {
          name: app.name,
          title: options.mentorTitle || "Project Management Mentor",
          company: options.mentorCompany || "PMI Nepal Chapter",
          bio: `Specializes in: ${app.expertise}. Experience: ${app.yearsOfExperience}.`,
          expertise: app.expertise,
          isActive: true,
        },
      });
      revalidatePath("/mentor-directory");
      revalidatePath("/admin/dashboard/mentors");
    }

    revalidatePath("/admin/dashboard/applications");
    revalidatePath("/mentorship");
    return { success: true, message: `Application updated to ${status}` };
  } catch (error: unknown) {
    console.error("Failed to update application status:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update status",
    };
  }
}

export async function deleteApplication(id: string) {
  try {
    await archiveBeforeDelete("MentorshipApplication", prisma.mentorshipApplication, id);

    revalidatePath("/admin/dashboard/applications");
    return { success: true };
  } catch (error: unknown) {
    console.error("Failed to delete application:", error);
    return { success: false, error: "Failed to delete application" };
  }
}
