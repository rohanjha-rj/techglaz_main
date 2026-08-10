// ============================================
// Techglaz Labs — Gallery Image Mongoose Model
// ============================================

import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface IGalleryImage extends Document {
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  tags?: string[];
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const GalleryImageSchema = new Schema<IGalleryImage>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    imageUrl: {
      type: String,
      required: [true, "Image URL is required"],
      trim: true,
    },
    caption: {
      type: String,
      trim: true,
    },
    category: {
      type: String,
      default: "Event",
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

const GalleryImage: Model<IGalleryImage> =
  mongoose.models.GalleryImage || mongoose.model<IGalleryImage>("GalleryImage", GalleryImageSchema);

export default GalleryImage;
