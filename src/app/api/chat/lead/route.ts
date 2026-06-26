 import { NextResponse } from "next/server";
 
 export async function POST(request: Request) {
   try {
     const body = await request.json();
     // In production, send this to your email or CRM
     // e.g. send email notification, store in database, etc.
     console.log("Lead captured:", JSON.stringify(body, null, 2));
 
     // For now, we just acknowledge receipt
     return NextResponse.json({ success: true, message: "Lead received. Warren will follow up shortly." });
   } catch (error) {
     console.error("Error processing lead:", error);
     return NextResponse.json({ success: false, message: "Internal server error" }, { status: 500 });
   }
 }
