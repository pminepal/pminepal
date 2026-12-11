/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";

export async function archiveBeforeDelete(entity: string, model: any, id: string) {
  const record = await model.findUnique({ where: { id } });
  if (!record) return false;
  await prisma.$transaction([
    prisma.recycleBinItem.create({ data: { entity, recordId: id, data: record } }),
    model.delete({ where: { id } }),
  ]);
  return true;
}

export const recycleModels: Record<string, any> = {
  Event: prisma.event,
  Course: prisma.course,
  BoardMember: prisma.boardMember,
  News: prisma.news,
  VolunteerRole: prisma.volunteerRole,
  Mentor: prisma.mentor,
  SpeakerOpportunity: prisma.speakerOpportunity,
  SponsorshipPackage: prisma.sponsorshipPackage,
  GalleryImage: prisma.galleryImage,
  ChapterDocument: prisma.chapterDocument,
  ContactMessage: prisma.contactMessage,
  SurveyResponse: prisma.surveyResponse,
  SurveyField: prisma.surveyField,
  MentorshipApplication: prisma.mentorshipApplication,
};
