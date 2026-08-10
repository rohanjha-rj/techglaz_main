"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image as ImageIcon, X, ChevronLeft, ChevronRight, Maximize2, Sparkles, Filter } from "lucide-react";

export interface GalleryItem {
  _id: string;
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  tags?: string[];
  order?: number;
  isActive?: boolean;
}

// Initial fallback images if DB is empty or loading
const DEFAULT_GALLERY_ITEMS: GalleryItem[] = [
  {
    _id: "def-1",
    title: "Engineering Innovation Hub",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    caption: "Students collaborating on embedded systems & robotics projects in Techglaz Labs.",
    category: "Lab & Workshops",
  },
  {
    _id: "def-2",
    title: "VLSI Circuit Design Masterclass",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    caption: "Hands-on VLSI design and layout session guided by senior industry mentors.",
    category: "Masterclass",
  },
  {
    _id: "def-3",
    title: "National Hackfest Celebrations",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    caption: "Celebrating breakthrough student achievements during our flagship hackathons.",
    category: "Hackathons",
  },
  {
    _id: "def-4",
    title: "IoT Systems Integration",
    imageUrl: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80",
    caption: "Hardware interfacing and live sensor telemetry demonstration.",
    category: "Projects",
  },
  {
    _id: "def-5",
    title: "CDAC & IIT Collaboration Workshop",
    imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80",
    caption: "Specialized training cohort organized in collaboration with academic partners.",
    category: "Masterclass",
  },
  {
    _id: "def-6",
    title: "Student Placement Day",
    imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
    caption: "Congratulating Techglaz trainees placed at top product engineering organizations.",
    category: "Campus",
  },
];

export default function GallerySection() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/gallery");
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setImages(json.data);
      } else {
        setImages(DEFAULT_GALLERY_ITEMS);
      }
    } catch (err) {
      console.warn("Failed to fetch gallery, using default showcase images", err);
      setImages(DEFAULT_GALLERY_ITEMS);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["All", ...Array.from(new Set(images.map((item) => item.category || "General").filter(Boolean)))];

  const filteredImages = selectedCategory === "All"
    ? images
    : images.filter((img) => (img.category || "General") === selectedCategory);

  const openLightbox = (index: number) => {
    setActiveImageIndex(index);
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const nextImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex + 1) % filteredImages.length);
    }
  };

  const prevImage = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((activeImageIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <section className="relative py-24 bg-[#030712] overflow-hidden border-t border-slate-800/60">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-blue-steel/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-brand-accent/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-accent font-semibold text-xs uppercase tracking-widest backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Experience & Community</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Inside <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-amber-300">Techglaz Labs</span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base font-medium">
            Explore our campus activities, hands-on lab sessions, technical hackathons, and student milestone highlights.
          </p>

          {/* Category Filter Pills */}
          {categories.length > 1 && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${
                    selectedCategory === cat
                      ? "bg-brand-accent text-slate-950 border-brand-accent shadow-[0_0_20px_rgba(245,184,79,0.3)] scale-105"
                      : "bg-slate-900/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="aspect-[4/3] rounded-3xl bg-slate-900/60 border border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800">
            <ImageIcon className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 font-bold">No gallery items found in this category.</p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredImages.map((img, idx) => (
                <motion.div
                  key={img._id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => openLightbox(idx)}
                  className="group relative aspect-[4/3] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800/80 hover:border-slate-700/80 shadow-2xl cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
                >
                  {/* Image */}
                  <img
                    src={img.imageUrl}
                    alt={img.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />

                  {/* Category / Tags */}
                  <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                    {img.category && (
                      <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-slate-950/80 text-brand-accent border border-brand-accent/20 backdrop-blur-md">
                        {img.category}
                      </span>
                    )}
                    {img.tags && img.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.2em] bg-white/10 text-slate-100 border border-white/10 backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expand Icon Button */}
                  <div className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-slate-950/60 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm hover:scale-110">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Bottom Info Card */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-lg font-bold text-white leading-snug group-hover:text-amber-300 transition-colors">
                      {img.title}
                    </h3>
                    {img.caption && (
                      <p className="text-xs text-slate-300 line-clamp-2 mt-1.5 font-medium opacity-80 group-hover:opacity-100">
                        {img.caption}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeImageIndex !== null && filteredImages[activeImageIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-[110] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Navigation Left */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                prevImage();
              }}
              className="absolute left-4 sm:left-8 z-[110] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Navigation Right */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                nextImage();
              }}
              className="absolute right-4 sm:right-8 z-[110] p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Main Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[85vh] rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 shadow-2xl flex flex-col md:flex-row"
            >
              {/* Image Frame */}
              <div className="relative flex-grow bg-black flex items-center justify-center max-h-[60vh] md:max-h-[85vh] min-h-[300px]">
                <img
                  src={filteredImages[activeImageIndex].imageUrl}
                  alt={filteredImages[activeImageIndex].title}
                  className="w-full h-full object-contain max-h-[75vh]"
                />
              </div>

              {/* Detail Sidebar / Panel */}
              <div className="w-full md:w-80 p-6 bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 flex flex-col justify-between shrink-0">
                <div className="space-y-4">
                  {filteredImages[activeImageIndex].category && (
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-accent/20 text-brand-accent border border-brand-accent/30">
                      {filteredImages[activeImageIndex].category}
                    </span>
                  )}
                  <h3 className="text-xl font-extrabold text-white">
                    {filteredImages[activeImageIndex].title}
                  </h3>
                  {filteredImages[activeImageIndex].caption && (
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {filteredImages[activeImageIndex].caption}
                    </p>
                  )}
                </div>

                <div className="pt-6 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500 font-semibold">
                  <span>
                    Image {activeImageIndex + 1} of {filteredImages.length}
                  </span>
                  <button
                    onClick={closeLightbox}
                    className="text-brand-blue-steel font-bold hover:underline"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
