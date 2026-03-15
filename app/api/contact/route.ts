import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    // Basic validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email and message are required." },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    await db.collection("cityclinics_contacts").insertOne({
      name,
      email,
      phone: phone || "",
      subject: subject || "General Inquiry",
      message,
      status: "New",
      createdAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you for contacting CityClinics. We will respond shortly.",
    });

  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to send message." },
      { status: 500 }
    );
  }
}