import { NextResponse } from "next/server";
import { createOrder, saveOrderToSheet } from "@/lib/order";
import { sendOrderEmails } from "@/lib/email";
export const runtime="nodejs";

function allowedOrigins(request: Request) {
  const configuredOrigins = (process.env.FRONTEND_URL || "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  return new Set([new URL(request.url).origin, ...configuredOrigins]);
}

export async function POST(request:Request) {
  try {
    const origin = request.headers.get("origin");
    if (origin && !allowedOrigins(request).has(origin)) {
      return NextResponse.json({error:"This origin is not allowed."},{status:403});
    }

    const order=createOrder(await request.json());
    await saveOrderToSheet(order);

    // The spreadsheet is the source of truth for a COD order. Do not reject an
    // order that was saved successfully just because the optional receipt email
    // provider is temporarily unavailable or has invalid credentials.
    try {
      await sendOrderEmails(order);
    } catch (emailError) {
      console.error(`Order ${order.orderId} was saved, but email delivery failed.`, emailError);
    }

    return NextResponse.json({success:true,orderId:order.orderId,total:order.totalPrice});
  } catch(error) {
    console.error("Order submission failed",error);
    const message=error instanceof Error?error.message:"Unable to submit order.";
    return NextResponse.json({error:message},{status:400});
  }
}
