"use server";

import { prisma } from "@/lib/prisma";

export async function getAdminNotificationCounts() {
  try {
    const [enrollments, contacts, applications, eventRegistrations, surveys] = await Promise.all([
      prisma.courseEnrollment.count({ where: { status: "PENDING" } }),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.mentorshipApplication.count({ where: { status: "PENDING" } }),
      prisma.eventRegistration.count({ where: { paymentStatus: "PENDING" } }),
      prisma.surveyResponse.count(),
    ]);

    return {
      enrollments,
      contacts,
      applications,
      eventRegistrations,
      surveys,
    };
  } catch (error) {
    console.error("Error fetching notification counts:", error);
    return {
      enrollments: 0,
      contacts: 0,
      applications: 0,
      eventRegistrations: 0,
      surveys: 0,
    };
  }
}
