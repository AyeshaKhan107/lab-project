import { NextResponse } from "next/server";
import clientPromise from "../../../../lib/mongodb";
import { ObjectId } from "mongodb";
import nodemailer from "nodemailer";

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, status } = body;

    const client = await clientPromise;
    const db = client.db(process.env.MONGODB_DB);

    // ✅ Get appointment first (to get email + name)
    const appointment = await db
      .collection("appointments")
      .findOne({ _id: new ObjectId(id) });

    if (!appointment) {
      return NextResponse.json(
        { success: false, error: "Appointment not found" },
        { status: 404 }
      );
    }

    // ✅ Update Status
    await db.collection("appointments").updateOne(
      { _id: new ObjectId(id) },
      { $set: { status } }
    );

    // ✅ If Confirmed → Send Email Automatically
    if (status === "Confirmed") {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL,
          pass: process.env.EMAIL_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: process.env.EMAIL,
        to: appointment.email, // ✅ email from database
        subject: "Appointment Confirmed ✅",
        text: `Dear ${appointment.name},

Your appointment has been confirmed.

📅 Date: ${appointment.date}
⏰ Time: ${appointment.time}
🧪 Test: ${appointment.testType}

Thank you.`,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Status updated successfully",
    });

  } catch (error) {
    console.error("STATUS ERROR:", error);

    return NextResponse.json(
      { success: false, error: "Status update failed" },
      { status: 500 }
    );
  }
}