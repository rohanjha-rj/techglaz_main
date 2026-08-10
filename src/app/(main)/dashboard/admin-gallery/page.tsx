// ============================================
// Techglaz Labs — Admin Gallery Page Route
// ============================================

import React from "react";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import AdminGallery from "@/components/dashboard/AdminGallery";

export const metadata = {
  title: "Admin Gallery Manager | Techglaz Labs",
  description: "Manage landing page dynamic photo gallery.",
};

export default async function AdminGalleryPage() {
  const session = await auth();

  // If not signed in or not an admin, redirect to login
  if (!session?.user) {
    redirect("/login?callbackUrl=/dashboard/admin-gallery");
  }

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 py-6">
      <AdminGallery />
    </div>
  );
}
