// ============================================
// Techglaz Labs — Gallery Image API (PUT / DELETE)
// ============================================

import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import GalleryImage from "@/models/GalleryImage";
import { dbFallback } from "@/lib/dbFallback";
import { auth } from "@/lib/auth";

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (
      session?.user?.role !== "admin" &&
      session?.user?.email !== "manager@techglaz.tech" &&
      session?.user?.email !== "manager@gmail.com"
    ) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await req.json();
    if (body.tags && !Array.isArray(body.tags)) {
      body.tags = [];
    }

    const db = await dbConnect();
    if (!db || dbFallback.isFallback) {
      const updated = await dbFallback.updateGalleryImage(id, body);
      if (!updated) {
        return NextResponse.json({ success: false, error: "Image not found" }, { status: 404 });
      }
      return NextResponse.json({ success: true, data: updated });
    }

    const updated = await GalleryImage.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!updated) {
      return NextResponse.json({ success: false, error: "Image not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    console.error("[GALLERY_PUT_ERROR]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update gallery image" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (
      session?.user?.role !== "admin" &&
      session?.user?.email !== "manager@techglaz.tech" &&
      session?.user?.email !== "manager@gmail.com"
    ) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access" },
        { status: 401 }
      );
    }

    const { id } = await params;

    const db = await dbConnect();
    if (!db || dbFallback.isFallback) {
      await dbFallback.deleteGalleryImage(id);
      return NextResponse.json({ success: true, message: "Image deleted successfully" });
    }

    const deleted = await GalleryImage.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ success: false, error: "Image not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Image deleted successfully" });
  } catch (error: any) {
    console.error("[GALLERY_DELETE_ERROR]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete gallery image" },
      { status: 500 }
    );
  }
}
