"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, Image as ImageIcon, Sparkles } from "lucide-react";

interface GalleryItem {
  _id: string;
  title: string;
  imageUrl: string;
  caption?: string;
  category?: string;
  tags?: string[];
  isActive?: boolean;
}


export default function FooterGallerySection() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await fetch("/api/gallery");
        const json = await res.json();
        if (json.success && Array.isArray(json.data) && json.data.length > 0) {
          setItems(json.data.filter((item: GalleryItem) => item.isActive !== false).slice(0, 3));
        } else {
          setItems([]);
        }
      } catch (error) {
        console.warn("Failed to load footer gallery", error);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  return (
    <section className="border-b border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em] text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Dynamic Gallery</span>
            </div>
            <h2 className="text-2xl font-black tracking-tight text-white sm:text-3xl">
              A live peek into <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-amber-300">Techglaz Labs</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              This section is powered by the same gallery manager used by the admin dashboard, so new showcase images appear automatically here.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
            <span>Managed from admin</span>
            <ArrowRight className="h-4 w-4" />
          </div>
        </div>

        {loading ? (
          <div className="grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((key) => (
              <div key={key} className="animate-pulse overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/70">
                <div className="aspect-[4/3] bg-slate-800" />
                <div className="space-y-2 p-4">
                  <div className="h-3 w-24 rounded bg-slate-800" />
                  <div className="h-3 w-full rounded bg-slate-800" />
                </div>
              </div>
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-slate-700 bg-slate-900/50 p-8 text-center text-sm text-slate-400">
            <ImageIcon className="mx-auto mb-3 h-8 w-8 text-slate-600" />
            No gallery items are available yet.
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {items.map((item) => (
              <article key={item._id} className="group overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900/70 shadow-[0_20px_45px_-28px_rgba(15,23,42,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/30">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={item.imageUrl} alt={item.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    {item.category && (
                      <span className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.25em] text-amber-300 backdrop-blur-md">
                        {item.category}
                      </span>
                    )}
                    {item.tags && item.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="rounded-full border border-white/10 bg-slate-900/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-200 backdrop-blur-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  {item.caption && <p className="text-sm leading-relaxed text-slate-400">{item.caption}</p>}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
