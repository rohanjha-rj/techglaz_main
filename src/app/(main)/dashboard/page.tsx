// ============================================
// Techglaz Labs — Trainee Dashboard
// ============================================

import React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";
import { Sparkles, ImagePlus, ShieldCheck, Layers3 } from "lucide-react";

export const revalidate = 0; // Disable caching for dashboard to ensure real-time application updates

export default async function DashboardPage() {
  // 1. Fetch server session
  const session = await auth();

  // Redirect if not authenticated
  if (!session || !session.user) {
    redirect("/login?callbackUrl=/dashboard");
  }

  const isAdmin =
    session.user.role === "admin" ||
    session.user.email === "manager@techglaz.tech" ||
    session.user.email === "manager@gmail.com";

  return (
    <div className="flex min-h-screen flex-col bg-[#020617] text-white">
      <section className="py-10 sm:py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-[0_24px_60px_-30px_rgba(2,8,23,0.9)] backdrop-blur-xl sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-4">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isAdmin ? "Admin Workspace" : "Dashboard"}
                </span>
                <div className="space-y-2">
                  <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl">
                    {session.user.name || "Welcome"}
                  </h1>
                  <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
                    {isAdmin
                      ? "Manage landing-page gallery images, add new visuals, edit existing ones, and keep the homepage showcase up to date."
                      : "Use this workspace to review your account and access the latest updates."}
                  </p>
                </div>
              </div>

              {isAdmin ? (
                <Link
                  href="/dashboard/admin-gallery"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-amber-600 px-6 py-3 text-xs font-extrabold uppercase tracking-[0.24em] text-slate-950 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02]"
                >
                  <ImagePlus className="h-4 w-4" />
                  Manage Gallery
                </Link>
              ) : (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-400">
                  Access is limited to your account workspace.
                </div>
              )}
            </div>
          </div>

          {isAdmin && (
            <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-900/60 p-6 shadow-[0_20px_45px_-28px_rgba(2,8,23,0.9)] backdrop-blur-xl md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-3 inline-flex rounded-2xl border border-amber-400/20 bg-amber-400/10 p-2 text-amber-300">
                  <ImagePlus className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-bold text-white">Add New Images</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Upload multiple gallery images with titles, tags, and descriptions for the landing page.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-3 inline-flex rounded-2xl border border-sky-400/20 bg-sky-400/10 p-2 text-sky-300">
                  <Layers3 className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-bold text-white">Edit or Reorder</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Update visuals, change categories, and keep the gallery content fresh and relevant.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <div className="mb-3 inline-flex rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-2 text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <h2 className="text-lg font-bold text-white">Show on Homepage</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">Toggle visibility so approved images appear instantly on the landing page and footer gallery section.</p>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
