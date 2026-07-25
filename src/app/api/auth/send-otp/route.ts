import { NextResponse } from "next/server";
import * as z from "zod";
import dbConnect from "@/lib/mongodb";
import Otp from "@/models/Otp";
import User from "@/models/User";
import { dbFallback } from "@/lib/dbFallback";
import { sendSignupOtpEmail } from "@/lib/resend";
import crypto from "crypto";

const sendOtpSchema = z.object({
  email: z.string().email(),
  fullName: z.string().min(2),
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, fullName } = sendOtpSchema.parse(body);
    const normalizedEmail = email.toLowerCase();

    // 1. Check if user already exists
    const db = await dbConnect();
    if (!db || dbFallback.isFallback) {
      const existingUser = await dbFallback.findUserByEmail(normalizedEmail);
      if (existingUser) {
        return NextResponse.json(
          { error: "Email is already registered" },
          { status: 400 }
        );
      }
    } else {
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return NextResponse.json(
          { error: "Email is already registered" },
          { status: 400 }
        );
      }
    }

    if (!db || dbFallback.isFallback) {
       // Since fallback doesn't support OTP out of the box nicely, we will return an error or skip.
       // Actually, we can return success and bypass OTP in fallback mode, but let's mock it if needed.
       return NextResponse.json(
         { error: "OTP service unavailable in fallback mode" },
         { status: 503 }
       );
    }

    // 2. Generate securely random 6-digit OTP
    const otpCode = crypto.randomInt(100000, 999999).toString();

    // 3. Delete any existing OTP for this email
    await Otp.deleteMany({ email: normalizedEmail });

    // 4. Save new OTP (expires in 10 minutes)
    await Otp.create({
      email: normalizedEmail,
      otp: otpCode,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000), 
    });

    // 5. Dispatch email
    const emailRes = await sendSignupOtpEmail({
      email: normalizedEmail,
      name: fullName,
      otp: otpCode,
    });

    if (!emailRes.success) {
      return NextResponse.json(
        { error: "Failed to send OTP to email. Please check the address." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: "OTP sent successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: error.errors[0].message }, { status: 400 });
    }
    console.error("OTP generation error:", error);
    return NextResponse.json(
      { error: "Internal server error during OTP generation" },
      { status: 500 }
    );
  }
}
