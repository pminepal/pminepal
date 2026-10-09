import { NextResponse } from "next/server";
import crypto from "crypto";
import { getPaymentSettings } from "@/app/actions/payments";

export async function POST(req: Request) {
  try {
    const { amount, transactionId } = await req.json();
    
    if (!amount || !transactionId) {
      return NextResponse.json({ success: false, message: "Missing required fields" }, { status: 400 });
    }

    const settings = await getPaymentSettings();
    if (!settings || !settings.esewaActive) {
      return NextResponse.json({ success: false, message: "eSewa is not active" }, { status: 400 });
    }

    const secretKey = settings.esewaSecretKey;

    if (!secretKey) {
      return NextResponse.json({ error: "Payment signing is not configured" }, { status: 503 });
    }
    const merchantId = settings.esewaMerchantId;

    if (!merchantId) {
      return NextResponse.json({ error: "Payment merchant is not configured" }, { status: 503 });
    }

    const message = `total_amount=${amount},transaction_uuid=${transactionId},product_code=${merchantId}`;
    
    const hash = crypto.createHmac("sha256", secretKey).update(message).digest("base64");

    return NextResponse.json({ success: true, signature: hash });
  } catch (error: any) {
    console.error("eSewa Signature Error:", error);
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
