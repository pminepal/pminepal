/* eslint-disable @typescript-eslint/no-explicit-any */
"use server";

import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { contactSchema } from "@/lib/validations/contact";

export async function submitContactForm(prevState: any, formData: FormData) {
  try {
    const data = {
      firstName: formData.get("firstName") as string,
      lastName: formData.get("lastName") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || "",
      topic: formData.get("topic") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
      consent: formData.get("consent") === "on",
    };

    const parsedData = contactSchema.parse(data);

    await prisma.contactMessage.create({
      data: {
        name: `${parsedData.firstName} ${parsedData.lastName}`,
        email: parsedData.email,
        message: parsedData.phone 
          ? `[Phone: ${parsedData.phone}]\n\n${parsedData.message}` 
          : parsedData.message,
      },
    });

    return { success: true, message: "Your message has been sent successfully!" };
  } catch (error) {
    if (error instanceof z.ZodError) {
      return { success: false, error: error.issues[0].message };
    }
    return { success: false, error: "Failed to submit contact form. Please try again later." };
  }
}
