"use server";

import { prisma } from "@/lib/prisma";
import { recycleModels } from "@/lib/recycleBin";
import { revalidatePath } from "next/cache";

export async function getRecycleBinItems() {
  return prisma.recycleBinItem.findMany({ orderBy: { deletedAt: "desc" } });
}

export async function restoreRecycleBinItem(id: string) {
  const item = await prisma.recycleBinItem.findUniqueOrThrow({ where: { id } });
  const model = recycleModels[item.entity];
  if (!model) throw new Error("Unsupported archived record type");
  const data = { ...(item.data as Record<string, unknown>) };
  for (const key of ["createdAt", "updatedAt", "publishedAt"]) if (typeof data[key] === "string") data[key] = new Date(data[key] as string);
  await model.create({ data });
  await prisma.recycleBinItem.delete({ where: { id } });
  revalidatePath("/admin/dashboard/recycle-bin");

  // Restoring a record changes the data shown by its admin and public pages.
  // Invalidate those routes as well as the recycle bin itself; otherwise a
  // previously rendered admin page can continue to show the deleted state.
  const pathsByEntity: Record<string, string[]> = {
    Course: ["/admin/dashboard/courses", "/courses", "/"],
    Event: ["/admin/dashboard/events", "/events", "/"],
    News: ["/admin/dashboard/news", "/news", "/"],
    BoardMember: ["/admin/dashboard/board", "/board", "/"],
    Mentor: ["/admin/dashboard/mentors", "/mentor-directory", "/"],
    VolunteerRole: ["/admin/dashboard/roles", "/open-roles", "/"],
    SpeakerOpportunity: ["/admin/dashboard/speakers", "/speaker-opportunities", "/"],
    SponsorshipPackage: ["/admin/dashboard/sponsorships", "/sponsorship", "/"],
    GalleryImage: ["/admin/dashboard/gallery", "/gallery", "/"],
    ChapterDocument: ["/admin/dashboard/bylaws", "/chapter-bylaws"],
    ContactMessage: ["/admin/dashboard/contacts"],
    SurveyResponse: ["/admin/dashboard/surveys"],
    SurveyField: ["/admin/dashboard/surveys", "/survey"],
    MentorshipApplication: ["/admin/dashboard/applications", "/mentorship"],
  };

  for (const path of pathsByEntity[item.entity] ?? []) revalidatePath(path);
  return { success: true };
}

export async function permanentlyDeleteRecycleBinItem(id: string) {
  await prisma.recycleBinItem.delete({ where: { id } });
  revalidatePath("/admin/dashboard/recycle-bin");
  return { success: true };
}
