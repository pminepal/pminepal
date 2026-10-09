"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";

export type SurveyState = { success: boolean; error: string; message: string };

export async function submitSurvey(_prevState: SurveyState, formData: FormData): Promise<SurveyState> {
  try {
    const fields = await prisma.surveyField.findMany({ orderBy: { sortOrder: "asc" } });
    const answers: Record<string, string> = {};
    for (const field of fields) {
      const value = String(formData.get(field.fieldKey) ?? "").trim();
      if (field.required && !value) throw new Error(`${field.label} is required.`);
      if (field.type === "email" && value) z.string().email(`${field.label} must be a valid email address.`).parse(value);
      answers[field.fieldKey] = value;
    }

    await prisma.surveyResponse.create({
      data: {
        name: answers.name || "Anonymous respondent",
        email: answers.email || "Not provided",
        answers,
      },
    });

    return { success: true, error: "", message: "Thank you. Your feedback has been received." };
  } catch (error) {
    if (error instanceof z.ZodError) return { success: false, error: error.issues[0]?.message ?? "Please check your answers.", message: "" };
    if (error instanceof Error && error.message.endsWith(" is required.")) return { success: false, error: error.message, message: "" };
    console.error("Failed to submit survey:", error);
    return { success: false, error: "We couldn't submit your feedback. Please try again.", message: "" };
  }
}
