"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { UserPlus, Loader2, AlertCircle, Sparkles, CheckCircle2, ShieldCheck, Mail } from "lucide-react";
import Link from "next/link";
import { signIn } from "next-auth/react";

const phoneRegex = /^[6-9]\d{9}$/;

const signUpSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(phoneRegex, "Must be a valid 10-digit Indian mobile number"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Must contain at least one uppercase letter")
    .regex(/[0-9]/, "Must contain at least one number"),
  role: z.enum(["intern", "admin"] as const, {
    message: "Please select your role",
  }),
});

type SignUpFormValues = z.infer<typeof signUpSchema>;

export default function SignUpForm() {
  const router = useRouter();
  
  // Stages: "details" -> "otp"
  const [stage, setStage] = useState<"details" | "otp">("details");
  
  const [isPending, setIsPending] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  
  const [otpCode, setOtpCode] = useState("");
  const [cachedData, setCachedData] = useState<SignUpFormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    trigger,
    getValues
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      role: "intern",
    },
    mode: "onChange",
  });

  // Proceed to trigger an OTP blast via the backend
  const handleProceedToOtp = async (data: SignUpFormValues) => {
    setIsPending(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch("/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email,
          fullName: data.fullName
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || result.message || "Failed to generate OTP");
      }

      // Success, move to OTP view
      setCachedData(data);
      setStage("otp");
      setSuccessMsg("Verification code sent to your email!");
      
      // Auto clear success message after 5 seconds
      setTimeout(() => setSuccessMsg(null), 5000);
    } catch (err: any) {
      setErrorMsg(err.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsPending(false);
    }
  };

  // Final confirmation to create the account natively
  const handleVerifyAndSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cachedData || otpCode.length !== 6) {
      setErrorMsg("Please enter a valid 6-digit code");
      return;
    }

    setIsPending(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    try {
      const response = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...cachedData,
          otp: otpCode
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || result.message || "Failed to finalize account");
      }

      setSuccessMsg("Account verified comprehensively! Securing authentication...");
      
      // Auto login cleanly with credentials immediately after registration via next-auth
      const signInRes = await signIn("credentials", {
        redirect: false,
        email: cachedData.email.toLowerCase(),
        password: cachedData.password,
      });

      if (signInRes?.error) {
        // Fallback standard routing if auto sign in chokes
        setTimeout(() => router.push("/login"), 1000);
      } else {
        router.push(cachedData.role === "admin" ? "/admin-dashboard" : "/dashboard");
        router.refresh();
      }

    } catch (err: any) {
      setErrorMsg(err.message || "Could not verify code. It might have expired.");
    } finally {
      setIsPending(false);
    }
  };

  const handleGoogleSignup = () => {
    signIn("google", { callbackUrl: "/dashboard" });
  };

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/85 rounded-3xl p-6 sm:p-10 shadow-xl max-w-md w-full space-y-6">
      <div className="text-center space-y-1.5 border-b border-slate-100 dark:border-slate-850 pb-4">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center justify-center gap-2">
          {stage === "details" ? (
             <><Sparkles className="w-5 h-5 text-brand-accent animate-pulse" /> Create Account</>
          ) : (
             <><ShieldCheck className="w-5 h-5 text-green-500 animate-pulse" /> Verify Identity</>
          )}
        </h2>
        <p className="text-xs text-slate-400">
          {stage === "details" 
            ? "Register natively into the Techglaz platform ecosystem."
            : `Please enter the 6-digit confirmation code mailed to ${cachedData?.email}`
          }
        </p>
      </div>

      {successMsg && (
        <div className="flex gap-3 items-center bg-green-50 dark:bg-green-950/20 text-green-650 dark:text-green-450 p-4 rounded-xl border border-green-150 dark:border-green-900/30 text-sm font-semibold animate-fade-in">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="flex gap-3 items-center bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-400 p-4 rounded-xl border border-red-100 dark:border-red-900/30 text-sm font-semibold">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Stage 1: Standard Details */}
      {stage === "details" && (
        <form onSubmit={handleSubmit(handleProceedToOtp)} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="fullName" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Full Name *</label>
            <input id="fullName" type="text" {...register("fullName")} placeholder="John Doe" className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-blue-steel/40" />
            {errors.fullName && <p className="text-xs font-bold text-red-650 dark:text-red-450 mt-1">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Address *</label>
            <input id="email" type="email" {...register("email")} placeholder="john@example.com" className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-blue-steel/40" />
            {errors.email && <p className="text-xs font-bold text-red-650 dark:text-red-450 mt-1">{errors.email.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="phone" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Mobile Number *</label>
            <input id="phone" type="tel" {...register("phone")} placeholder="9876543210" className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-blue-steel/40" />
            {errors.phone && <p className="text-xs font-bold text-red-650 dark:text-red-450 mt-1">{errors.phone.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="password" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password *</label>
            <input id="password" type="password" {...register("password")} placeholder="••••••••" className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-blue-steel/40" />
            {errors.password && <p className="text-xs font-bold text-red-650 dark:text-red-450 mt-1">{errors.password.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="role" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Role *</label>
            <select id="role" {...register("role")} className="w-full bg-slate-50 dark:bg-slate-850 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-blue-steel/40">
              <option value="intern">Intern</option>
              <option value="admin">Admin</option>
            </select>
            {errors.role && <p className="text-xs font-bold text-red-650 dark:text-red-450 mt-1">{errors.role.message}</p>}
          </div>

          <button type="submit" disabled={isPending || !isValid} className="btn-accent w-full py-3.5 flex items-center justify-center gap-2 font-black uppercase tracking-wider disabled:opacity-60 mt-6">
            {isPending ? <><Loader2 className="w-5 h-5 animate-spin" /> Verifying Email...</> : <><UserPlus className="w-4 h-4 text-slate-900" /> Continue</>}
          </button>
        </form>
      )}

      {/* Stage 2: OTP Entry */}
      {stage === "otp" && (
        <form onSubmit={handleVerifyAndSignup} className="space-y-6 animate-fade-in">
          <div className="space-y-1.5 text-center">
            <label htmlFor="otp" className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              6-Digit Email Code
            </label>
            <input 
              id="otp" 
              type="text" 
              inputMode="numeric" 
              maxLength={6} 
              autoComplete="one-time-code"
              placeholder="000000"
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ''))} // Numeric parsing lock
              className="w-full text-center tracking-[0.5rem] font-bold text-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500/40" 
            />
          </div>

          <div className="flex gap-4">
            <button 
              type="button" 
              onClick={() => {
                setStage("details");
                setOtpCode("");
              }}
              disabled={isPending}
              className="px-4 py-3 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 rounded-xl text-xs font-bold uppercase transition-colors disabled:opacity-50"
            >
              Back
            </button>
            <button 
              type="submit" 
              disabled={isPending || otpCode.length !== 6} 
              className="flex-1 bg-green-500 hover:bg-green-600 text-white rounded-xl py-3 flex items-center justify-center gap-2 font-black uppercase tracking-wider disabled:opacity-60 transition-colors"
            >
              {isPending ? <><Loader2 className="w-5 h-5 animate-spin" /> Authenticating...</> : <><ShieldCheck className="w-4 h-4" /> Verify & Join</>}
            </button>
          </div>
        </form>
      )}

      {/* Social Provider Divergence */}
      {stage === "details" && (
        <>
          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-150 dark:border-slate-800"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-xs font-bold uppercase tracking-wider">Or bypass with</span>
            <div className="flex-grow border-t border-slate-150 dark:border-slate-800"></div>
          </div>
          <button onClick={handleGoogleSignup} className="flex items-center justify-center gap-3 w-full py-3 px-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-200 font-bold text-sm transition-all cursor-pointer">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" /></svg>
            Sign up with Google
          </button>
        </>
      )}

      {/* Redirect Link */}
      <p className="text-center text-xs text-slate-500 font-semibold mt-4">
        Already have an account? <Link href="/login" className="text-brand-blue-deep dark:text-brand-blue-steel font-bold hover:underline">Sign in</Link>
      </p>
    </div>
  );
}
