"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { archiveBeforeDelete } from "@/lib/recycleBin";

const fieldSchema = z.object({
  label: z.string().trim().min(1, "Label is required").max(120),
  fieldKey: z.string().trim().regex(/^[a-z][a-z0-9_]*$/, "Use lowercase letters, numbers, and underscores only."),
  type: z.enum(["text", "email", "textarea", "select"]),
  options: z.array(z.string().trim().min(1)).max(30),
  required: z.boolean(),
});

type FieldInput = z.infer<typeof fieldSchema>;

function parseOptions(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value.split("\n").map((item) => item.trim()).filter(Boolean) : [];
}

function parseField(formData: FormData): FieldInput {
  return fieldSchema.parse({
    label: formData.get("label"), fieldKey: formData.get("fieldKey"), type: formData.get("type"),
    options: parseOptions(formData.get("options")), required: formData.get("required") === "on",
  });
}

export async function getSurveyFields() {
  return prisma.surveyField.findMany({ orderBy: { sortOrder: "asc" } });
}

export async function createSurveyField(formData: FormData) {
  const data = parseField(formData);
  const last = await prisma.surveyField.findFirst({ orderBy: { sortOrder: "desc" } });
  await prisma.surveyField.create({ data: { ...data, options: data.options.length ? data.options : undefined, sortOrder: (last?.sortOrder ?? -1) + 1 } });
  revalidatePath("/survey"); revalidatePath("/admin/dashboard/surveys");
}

export async function updateSurveyField(id: string, formData: FormData) {
  const existing = await prisma.surveyField.findUniqueOrThrow({ where: { id } });
  if (!formData.get("fieldKey")) formData.set("fieldKey", existing.fieldKey);
  const data = parseField(formData);
  await prisma.surveyField.update({ where: { id }, data: { ...data, options: data.options.length ? data.options : undefined } });
  revalidatePath("/survey"); revalidatePath("/admin/dashboard/surveys");
}

export async function deleteSurveyField(id: string) {
  await archiveBeforeDelete("SurveyField", prisma.surveyField, id);
  revalidatePath("/survey"); revalidatePath("/admin/dashboard/surveys");
}
