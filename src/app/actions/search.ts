"use server";

import { prisma } from "@/lib/prisma";

function plainText(value: string | null | undefined) {
  return (value || "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export async function searchWebsite(query: string) {
  const term = query.trim();
  if (!term) return [];
  const contains = { contains: term, mode: "insensitive" as const };
  const [members, events, courses, news, gallery] = await Promise.all([
    prisma.boardMember.findMany({ where: { OR: [{ name: contains }, { role: contains }, { bio: contains }, { expertise: contains }] }, take: 20 }),
    prisma.event.findMany({ where: { OR: [{ title: contains }, { description: contains }, { location: contains }] }, take: 20 }),
    prisma.course.findMany({ where: { OR: [{ title: contains }, { description: contains }, { instructor: contains }] }, take: 20 }),
    prisma.news.findMany({ where: { OR: [{ title: contains }, { content: contains }] }, take: 20 }),
    prisma.galleryImage.findMany({ where: { OR: [{ caption: contains }, { url: contains }] }, take: 20 }),
  ]);
  return [
    ...members.map((item) => ({ title: item.name, path: "/board", category: "BOARD MEMBER", snippet: plainText(item.bio) || item.role })),
    ...events.map((item) => ({ title: item.title, path: `/events/${item.id}`, category: "EVENT", snippet: plainText(item.description) })),
    ...courses.map((item) => ({ title: item.title, path: "/courses", category: "COURSE", snippet: plainText(item.description) })),
    ...news.map((item) => ({ title: item.title, path: "/news", category: "NEWS", snippet: plainText(item.content) })),
    ...gallery.map((item) => ({ title: item.caption || "Gallery media", path: "/gallery", category: "GALLERY", snippet: item.url })),
  ];
}
