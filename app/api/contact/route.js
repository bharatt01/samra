import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const { name, phone, email, service, message } = await request.json();

    if (!name || !phone) {
      return NextResponse.json(
        { ok: false, error: "Name and phone are required." },
        { status: 400 }
      );
    }

    // TODO: connect to your email / CRM / database here
    // (Nodemailer, Resend, Google Sheets, etc.)
    console.log("New enquiry:", { name, phone, email, service, message });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong." },
      { status: 500 }
    );
  }
}
