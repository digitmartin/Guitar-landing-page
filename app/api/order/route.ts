import { NextResponse } from "next/server";
import { createOrder, saveOrderToSheet } from "@/lib/order";
import { sendOrderEmails } from "@/lib/email";
export const runtime="nodejs";
export async function POST(request:Request) { try { const origin=request.headers.get("origin"), allowed=process.env.FRONTEND_URL; if(allowed&&origin&&origin!==allowed) return NextResponse.json({error:"This origin is not allowed."},{status:403}); const order=createOrder(await request.json()); await saveOrderToSheet(order); await sendOrderEmails(order); return NextResponse.json({success:true,orderId:order.orderId,total:order.totalPrice}); } catch(error) { console.error("Order submission failed",error); const message=error instanceof Error?error.message:"Unable to submit order."; return NextResponse.json({error:message},{status:400}); } }
