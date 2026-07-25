// ============================================
// Techglaz Labs — Admin Dashboard
// ============================================

import React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import PageHero from "@/components/shared/PageHero";
import { ShieldCheck, Users, Settings, Database } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  // Fetch fully verified server session
  const session = await auth();

  // Middleware repels unauthenticated users, but double check
  if (!session || !session.user || session.user.role !== "admin") {
    redirect("/dashboard");
  }

  const breadcrumbs = [{ label: "Admin Dashboard" }];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Page Hero */}
      <PageHero
        title="Admin Control Panel"
        breadcrumbs={breadcrumbs}
        subtitle="Manage users, system configurations, and internal operations."
      />

      <section className="py-16 bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            
            {/* Left Column: Admin Profile Card */}
            <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl p-6.5 shadow-sm space-y-6">
              <div className="flex flex-col items-center text-center">
                {session.user.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || "Admin"}
                    className="w-18 h-18 rounded-full object-cover border-2 border-red-500/40"
                  />
                ) : (
                  <div className="w-18 h-18 rounded-full bg-red-100 dark:bg-slate-850 flex items-center justify-center text-red-600 dark:text-red-500 font-black text-xl border border-red-500/10">
                    {session.user.name?.charAt(0).toUpperCase() || "A"}
                  </div>
                )}
                
                <h3 className="font-extrabold text-slate-850 dark:text-white mt-4 text-base">
                  {session.user.name}
                </h3>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-red-500 bg-red-50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/30 px-3 py-1 rounded-full mt-1.5 flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  System Admin
                </span>
              </div>

              {/* Information listing */}
              <div className="space-y-3.5 pt-5 border-t border-slate-100 dark:border-slate-850 text-xs text-slate-550">
                <div>
                  <span className="font-bold text-slate-400 block uppercase tracking-wider mb-0.5">Email / Identifier</span>
                  <span className="text-slate-800 dark:text-slate-200 truncate block">{session.user.email}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Admin Tools */}
            <div className="lg:col-span-3 space-y-6">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Settings className="w-5 h-5 text-red-500" />
                  Administrative Infrastructure
                </h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-500 flex items-center justify-center mb-4">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">Manage Interns</h3>
                  <p className="text-xs text-slate-500 mt-2">View active records, grant access, or review applications.</p>
                </div>
                
                <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-500 flex items-center justify-center mb-4">
                    <Database className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-800 dark:text-white text-lg">Platform Data</h3>
                  <p className="text-xs text-slate-500 mt-2">Configure system parameters, courses, and platform metrics.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
