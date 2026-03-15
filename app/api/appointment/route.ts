import { NextResponse } from "next/server";
import clientPromise from "../../../lib/mongodb";



export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const appointments = await db
      .collection("appointments")
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ success: true, appointments });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch appointments" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    // Get form data
    const body = await request.json();
    const { name, phone, email, testType, date, time, message } = body;

    // Validation
    if (!name || !phone || !email || !testType || !date || !time) {
      return NextResponse.json(
        { success: false, error: "All required fields must be filled" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    const result = await db.collection("appointments").insertOne({
      name,
      phone,
      email,
      testType,
      date,
      time,
      message: message || "",
      createdAt: new Date(),
      status: "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Appointment booked successfully",
        id: result.insertedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("APPOINTMENT API ERROR:", error);

    return NextResponse.json(
      { success: false, error: "Server error" },
      { status: 500 }
    );
  }
}