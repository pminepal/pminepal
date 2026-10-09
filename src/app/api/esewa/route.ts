import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const data = searchParams.get("data");

  if (status === "failure") {
    // Ideally we could pass a message or ID, but for now just redirect to failure page
    return NextResponse.redirect(new URL("/events?payment=failed", request.url));
  }

  if (status === "success" && data) {
    try {
      const decodedData = JSON.parse(Buffer.from(data, "base64").toString("utf-8"));
      
      const { transaction_uuid, status: txStatus } = decodedData;

      if (txStatus === "COMPLETE") {
        await prisma.eventRegistration.update({
          where: { id: transaction_uuid },
          data: { paymentStatus: "PAID" }
        });
        
        return NextResponse.redirect(new URL("/events?payment=success", request.url));
      }
    } catch (error) {
      console.error("eSewa callback parsing error:", error);
      return NextResponse.redirect(new URL("/events?payment=error", request.url));
    }
  }

  return NextResponse.redirect(new URL("/events?payment=invalid", request.url));
}
