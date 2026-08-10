"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, Edit2, Trash2, Eye, EyeOff, Image as ImageIcon, 
  Loader2, Check, AlertCircle, RefreshCw, Sparkles, ExternalLink, ArrowLeft 
} from "lucide-react";
import Link from "next/link";
import { GalleryItem } from "../home/GallerySection";

export default function AdminGallery() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionPending, setActionPending] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Form state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    imageUrl: "",
    caption: "",
    category: "Event",
    order: 0,
    isActive: true,
  });

  // Delete confirmation modal state
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    fetchAdminGallery();
  }, []);

  const fetchAdminGallery = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/gallery?all=true");
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setImages(json.data);
      }
    } catch (err) {
      console.error("Failed to load gallery items", err);
      setMessage({ type: "error", text: "Failed to load gallery items from database." });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      imageUrl: "",
      caption: "",
      category: "Event",
      order: images.length + 1,
      isActive: true,
    });
    setIsFormOpen(true);
    setMessage(null);
  };

  const handleOpenEditForm = (item: GalleryItem) => {
    setEditingId(item._id);
    setFormData({
      title: item.title,
      imageUrl: item.imageUrl,
      caption: item.caption || "",
      category: item.category || "Event",
      order: item.order ?? 0,
      isActive: item.isActive ?? true,
    });
    setIsFormOpen(true);
    setMessage(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.imageUrl.trim()) {
      setMessage({ type: "error", text: "Title and Image URL are required." });
      return;
    }

    setActionPending(true);
    setMessage(null);

    try {
      const url = editingId ? `/api/gallery/${editingId}` : "/api/gallery";
      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const json = await res.json();

      if (json.success) {
        setMessage({
          type: "success",
          text: editingId ? "Gallery image updated successfully!" : "New image added to gallery!",
        });
        setIsFormOpen(false);
        fetchAdminGallery();
      } else {
        setMessage({ type: "error", text: json.error || "Operation failed." });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "An unexpected error occurred." });
    } finally {
      setActionPending(false);
    }
  };

  const handleToggleActive = async (item: GalleryItem) => {
    try {
      const res = await fetch(`/api/gallery/${item._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !item.isActive }),
      });
      const json = await res.json();
      if (json.success) {
        setImages((prev) =>
          prev.map((img) => (img._id === item._id ? { ...img, isActive: !img.isActive } : img))
        );
      }
    } catch (err) {
      console.error("Failed to toggle image status", err);
    }
  };

  const handleDelete = async (id: string) => {
    setActionPending(true);
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: "DELETE",
      });
      const json = await res.json();
      if (json.success) {
        setMessage({ type: "success", text: "Image deleted successfully!" });
        setDeleteConfirmId(null);
        fetchAdminGallery();
      } else {
        setMessage({ type: "error", text: json.error || "Failed to delete image." });
      }
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Delete operation failed." });
    } finally {
      setActionPending(false);
    }
  };

  return (
    <div className="space-y-8 p-4 sm:p-8 max-w-7xl mx-auto">
      {/* Top Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-brand-accent uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" />
            <span>Admin Control Panel</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Landing Page Gallery Manager
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            Add, edit, reorder, or delete dynamic showcase images displayed on the main home page.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-4 py-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-xs font-bold flex items-center gap-2 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <button
            onClick={handleOpenAddForm}
            className="btn-accent px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
          >
            <Plus className="w-4 h-4" />
            Add Image
          </button>
        </div>
      </div>

      {/* Notification Banner */}
      {message && (
        <div
          className={`p-4 rounded-2xl border flex items-center justify-between gap-3 text-sm font-semibold ${
            message.type === "success"
              ? "bg-emerald-950/30 border-emerald-800/40 text-emerald-400"
              : "bg-red-950/30 border-red-800/40 text-red-400"
          }`}
        >
          <div className="flex items-center gap-2">
            {message.type === "success" ? <Check className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
            <span>{message.text}</span>
          </div>
          <button onClick={() => setMessage(null)} className="text-xs hover:underline opacity-80">
            Dismiss
          </button>
        </div>
      )}

      {/* Add / Edit Form Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-brand-accent" />
                {editingId ? "Edit Gallery Item" : "Add New Gallery Image"}
              </h2>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-slate-400 hover:text-white p-1"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. VLSI Lab Masterclass 2026"
                  className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                />
              </div>

              {/* Image URL */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Direct Image URL *
                </label>
                <input
                  type="url"
                  required
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                />
              </div>

              {/* Live Preview Thumbnail */}
              {formData.imageUrl.trim() && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Live Preview:</span>
                  <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 border border-slate-800 relative">
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as any).src = "https://placehold.co/600x400/0f172a/f59e0b?text=Invalid+Image+URL";
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Category & Order */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                  >
                    <option value="Event">Event</option>
                    <option value="Campus">Campus</option>
                    <option value="Hackathons">Hackathons</option>
                    <option value="Lab & Workshops">Lab & Workshops</option>
                    <option value="Masterclass">Masterclass</option>
                    <option value="Projects">Projects</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Sort Order
                  </label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 0 })}
                    className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                  />
                </div>
              </div>

              {/* Caption */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Caption / Description
                </label>
                <textarea
                  rows={3}
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  placeholder="Optional brief description of the photo..."
                  className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                />
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-3 pt-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  className="w-4 h-4 rounded border-slate-700 text-brand-accent focus:ring-brand-accent"
                />
                <label htmlFor="isActive" className="text-xs font-bold text-slate-300">
                  Visible on Landing Page
                </label>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-800 text-slate-400 text-xs font-bold hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={actionPending}
                  className="btn-accent px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider flex items-center gap-2 disabled:opacity-50"
                >
                  {actionPending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      {editingId ? "Update Item" : "Publish Image"}
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div className="fixed inset-0 z-[110] bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-red-900/40 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-red-500">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-white">Delete Gallery Image?</h3>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Are you sure you want to permanently remove this image from the landing page gallery? This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setDeleteConfirmId(null)}
                className="px-4 py-2 rounded-xl border border-slate-800 text-slate-400 text-xs font-bold hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDelete(deleteConfirmId)}
                disabled={actionPending}
                className="bg-red-600 hover:bg-red-500 text-white px-5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 disabled:opacity-50"
              >
                {actionPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Grid Table */}
      {loading ? (
        <div className="flex items-center justify-center py-20 text-slate-500 gap-3">
          <Loader2 className="w-6 h-6 animate-spin text-brand-accent" />
          <span className="font-bold text-sm">Loading gallery database...</span>
        </div>
      ) : images.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/40 rounded-3xl border border-slate-800 space-y-4">
          <ImageIcon className="w-12 h-12 text-slate-600 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-white">No custom gallery images uploaded yet</h3>
            <p className="text-xs text-slate-400">Click "Add Image" above to publish your first photo onto the landing page.</p>
          </div>
          <button
            onClick={handleOpenAddForm}
            className="btn-accent px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add First Image
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((item) => (
            <div
              key={item._id}
              className={`bg-slate-900 border rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between transition-all ${
                item.isActive ? "border-slate-800" : "border-slate-800/40 opacity-60"
              }`}
            >
              {/* Image Frame */}
              <div className="relative aspect-[16/9] bg-slate-950 overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-950/80 text-brand-accent border border-brand-accent/20">
                  {item.category || "Event"}
                </span>

                <button
                  onClick={() => handleToggleActive(item)}
                  className={`absolute top-3 right-3 p-2 rounded-full border text-xs backdrop-blur-md transition-colors ${
                    item.isActive
                      ? "bg-emerald-950/80 border-emerald-700/60 text-emerald-400"
                      : "bg-slate-950/80 border-slate-700 text-slate-400"
                  }`}
                  title={item.isActive ? "Visible on landing page (Click to hide)" : "Hidden from landing page (Click to show)"}
                >
                  {item.isActive ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Body */}
              <div className="p-5 flex-grow space-y-2">
                <h3 className="font-bold text-white text-base leading-snug line-clamp-1">{item.title}</h3>
                {item.caption ? (
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{item.caption}</p>
                ) : (
                  <p className="text-xs text-slate-600 italic">No description provided</p>
                )}
              </div>

              {/* Footer Actions */}
              <div className="p-4 bg-slate-950/50 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-medium">Order: #{item.order}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleOpenEditForm(item)}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                    title="Edit Item"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => setDeleteConfirmId(item._id)}
                    className="p-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 text-red-400 transition-colors border border-red-900/30"
                    title="Delete Item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
