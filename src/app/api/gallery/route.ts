// ============================================
// Techglaz Labs — Gallery API (GET / POST)
// ============================================

import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import GalleryImage from "@/models/GalleryImage";
import { dbFallback } from "@/lib/dbFallback";
import { auth } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const includeInactive = searchParams.get("all") === "true";

    const db = await dbConnect();
    if (!db || dbFallback.isFallback) {
      const fallbackImages = await dbFallback.getGalleryImages();
      const filtered = includeInactive ? fallbackImages : fallbackImages.filter((img: any) => img.isActive);
      return NextResponse.json({ success: true, data: filtered });
    }

    const filter = includeInactive ? {} : { isActive: true };
    const images = await GalleryImage.find(filter).sort({ order: 1, createdAt: -1 });

    return NextResponse.json({ success: true, data: images });
  } catch (error: any) {
    console.error("[GALLERY_GET_ERROR]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch gallery images" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    // Allow admin role or fallback bypass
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

    const body = await req.json();
    const { title, imageUrl, caption, category, tags, order, isActive } = body;

    if (!title || !imageUrl) {
      return NextResponse.json(
        { success: false, error: "Title and Image URL are required" },
        { status: 400 }
      );
    }

    const db = await dbConnect();
    if (!db || dbFallback.isFallback) {
      const newImage = await dbFallback.createGalleryImage({
        title,
        imageUrl,
        caption,
        category,
        tags,
        order,
        isActive,
      });
      return NextResponse.json({ success: true, data: newImage }, { status: 201 });
    }

    const newImage = await GalleryImage.create({
      title,
      imageUrl,
      caption,
      category: category || "Event",
      tags: Array.isArray(tags) ? tags : [],
      order: order ?? 0,
      isActive: isActive ?? true,
    });

    return NextResponse.json({ success: true, data: newImage }, { status: 201 });
  } catch (error: any) {
    console.error("[GALLERY_POST_ERROR]", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add gallery image" },
      { status: 500 }
    );
  }
}
