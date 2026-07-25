// ============================================
// Techglaz Labs — Sign Up API Route
// ============================================

import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import dbConnect from "@/lib/mongodb";
import User from "@/models/User";
import Otp from "@/models/Otp";
import { dbFallback } from "@/lib/dbFallback";

const signUpSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Invalid Indian phone number")
    .optional()
    .or(z.literal("")),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
  role: z.enum(["intern", "admin"]),
  otp: z.string().length(6, "OTP must consist of 6 digits").optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Validate input
    const result = signUpSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, email, phone, password, role, otp } = result.data;
    const normalizedEmail = email.toLowerCase();

    // Verify OTP natively
    const db = await dbConnect();
    
    // We enforce OTP universally unless in fallback
    if (db && !dbFallback.isFallback) {
      if (!otp) {
         return NextResponse.json({ error: "Verification code is required" }, { status: 400 });
      }
      
      const validOtp = await Otp.findOne({ email: normalizedEmail, otp });
      if (!validOtp) {
         return NextResponse.json({ error: "Invalid or expired verification code." }, { status: 400 });
      }
      
      // Cleanup OTP immediately to prevent reuse
      await Otp.deleteOne({ _id: validOtp._id });
    }

    let existingUser = null;
    if (!db || dbFallback.isFallback) {
      existingUser = await dbFallback.findUserByEmail(normalizedEmail);
    } else {
      existingUser = await User.findOne({ email: normalizedEmail });
    }

    if (existingUser) {
      return NextResponse.json(
        { error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    let user: any = null;
    if (!db || dbFallback.isFallback) {
      user = await dbFallback.createUser({
        fullName,
        email: normalizedEmail,
        phone: phone || undefined,
        password: hashedPassword,
        role,
      });
    } else {
      user = await User.create({
        fullName,
        email: normalizedEmail,
        phone: phone || undefined,
        password: hashedPassword,
        role,
      });
    }

    return NextResponse.json(
      {
        success: true,
        message: "Account created securely! You can now log in.",
        userId: user._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Sign up error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
