"use client";

import React, { useState, useEffect } from "react";
import { 
  Plus, Edit2, Trash2, Eye, EyeOff, Image as ImageIcon, 
  Loader2, Check, AlertCircle, RefreshCw, Sparkles, ExternalLink, ArrowLeft, X 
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
  const [batchUrls, setBatchUrls] = useState<string[]>([]);
  const [batchInput, setBatchInput] = useState("");
  const [uploadedImageUrls, setUploadedImageUrls] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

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
    setBatchUrls([]);
    setBatchInput("");
    setUploadedImageUrls([]);
    setSelectedFiles([]);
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
    setBatchUrls([]);
    setBatchInput("");
    setUploadedImageUrls([]);
    setSelectedFiles([]);
    setSelectedTags(item.tags || []);
    setTagInput("");
    setIsFormOpen(true);
    setMessage(null);
  };

  const addTagsFromInput = () => {
    const parsedTags = tagInput
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    if (!parsedTags.length) {
      setMessage({ type: "error", text: "Enter at least one tag name." });
      return;
    }

    setSelectedTags((prev) => Array.from(new Set([...prev, ...parsedTags])));
    setTagInput("");
    setMessage(null);
  };

  const removeTag = (tagToRemove: string) => {
    setSelectedTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleFileSelection = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    try {
      const readers = files.map(
        (file) =>
          new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = () => reject(new Error("Failed to read selected image file."));
            reader.readAsDataURL(file);
          })
      );

      const dataUrls = await Promise.all(readers);
      setSelectedFiles(files);
      setUploadedImageUrls(dataUrls);
      setBatchUrls(dataUrls);
      setFormData((prev) => ({ ...prev, imageUrl: dataUrls[0] || prev.imageUrl }));
      setMessage({ type: "success", text: `${files.length} image${files.length > 1 ? "s" : ""} ready to upload.` });
    } catch (err: any) {
      setMessage({ type: "error", text: err.message || "Unable to read selected image file." });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const urlsToPublish = editingId
      ? [uploadedImageUrls[0] || formData.imageUrl.trim()]
      : uploadedImageUrls.length > 0
        ? uploadedImageUrls.filter(Boolean)
        : batchUrls.length > 0
          ? batchUrls.filter(Boolean)
          : [formData.imageUrl.trim()];

    if (editingId) {
      if (!formData.title.trim() || !(uploadedImageUrls[0] || formData.imageUrl.trim())) {
        setMessage({ type: "error", text: "Title and Image URL are required." });
        return;
      }
    } else if (urlsToPublish.length === 0) {
      setMessage({ type: "error", text: "Please add at least one image URL." });
      return;
    }

    const tagsToSave = selectedTags.map((tag) => tag.trim()).filter(Boolean);

    setActionPending(true);
    setMessage(null);

    try {
      if (editingId) {
        const payload = {
          ...formData,
          imageUrl: uploadedImageUrls[0] || formData.imageUrl.trim(),
          tags: tagsToSave,
        };

        const res = await fetch(`/api/gallery/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        if (json.success) {
          setMessage({ type: "success", text: "Gallery image updated successfully!" });
          setIsFormOpen(false);
          fetchAdminGallery();
        } else {
          setMessage({ type: "error", text: json.error || "Operation failed." });
        }
        return;
      }

      const payloads = urlsToPublish.map((url, idx) => ({
        title: formData.title.trim() || `Gallery image ${idx + 1}`,
        imageUrl: url,
        caption: formData.caption.trim() || "",
        category: formData.category || "Event",
        order: formData.order + idx,
        isActive: formData.isActive,
        tags: tagsToSave,
      }));

      const results = [] as any[];
      for (const payload of payloads) {
        const res = await fetch("/api/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const json = await res.json();
        results.push(json);
      }

      const failed = results.find((item) => !item.success);
      if (failed) {
        setMessage({ type: "error", text: failed.error || "Some images could not be uploaded." });
      } else {
        setMessage({ type: "success", text: `Published ${payloads.length} image${payloads.length > 1 ? "s" : ""} to the gallery.` });
        setIsFormOpen(false);
        setBatchUrls([]);
        setBatchInput("");
        setUploadedImageUrls([]);
        setSelectedFiles([]);
        setSelectedTags([]);
        setTagInput("");
        fetchAdminGallery();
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
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-center md:justify-between">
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

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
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
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 md:p-8 max-w-2xl w-full shadow-2xl space-y-6 max-h-[95vh] overflow-y-auto">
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
              {!editingId ? (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-accent">Bulk upload</p>
                      <p className="text-xs text-slate-400">Add one or many images at once.</p>
                    </div>
                    <span className="rounded-full border border-slate-700 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {batchUrls.length || 1} image{(batchUrls.length || 1) > 1 ? "s" : ""}
                    </span>
                  </div>

                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    Paste image URLs (one per line)
                  </label>
                  <textarea
                    rows={5}
                    value={batchInput}
                    onChange={(e) => setBatchInput(e.target.value)}
                    placeholder="https://images.unsplash.com/...\nhttps://example.com/photo.jpg"
                    className="w-full bg-slate-900/70 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                  />
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const urls = batchInput
                          .split(/\n|,/)
                          .map((item) => item.trim())
                          .filter(Boolean);
                        setBatchUrls(urls);
                        setUploadedImageUrls([]);
                        setSelectedFiles([]);
                        setFormData({ ...formData, imageUrl: urls[0] || formData.imageUrl });
                        setMessage(null);
                      }}
                      className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 hover:border-brand-accent/40 hover:text-white"
                    >
                      Parse URLs
                    </button>
                    {batchUrls.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          setBatchUrls([]);
                          setBatchInput("");
                          setFormData({ ...formData, imageUrl: "" });
                        }}
                        className="rounded-xl border border-red-900/40 px-3 py-2 text-xs font-bold text-red-400 hover:bg-red-950/30"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Title {editingId ? "*" : "(optional for bulk upload)"}
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. VLSI Lab Masterclass 2026"
                  className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                />
              </div>

              {/* Image URL / Device Upload */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {editingId ? "Image *" : "Image source"}
                </label>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 hover:border-brand-accent/40 hover:text-white">
                      <input
                        type="file"
                        accept="image/*"
                        capture="environment"
                        multiple={!editingId}
                        className="hidden"
                        onChange={handleFileSelection}
                      />
                      Upload from phone/computer
                    </label>
                    <span className="text-[11px] text-slate-500">or paste an image URL below</span>
                  </div>
                  <input
                    type="url"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                  />
                  {(selectedFiles.length > 0 || uploadedImageUrls.length > 0) && (
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] text-emerald-400">
                        {selectedFiles.length} file{selectedFiles.length > 1 ? "s" : ""} selected for upload
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFiles([]);
                          setUploadedImageUrls([]);
                          setBatchUrls([]);
                          setFormData((prev) => ({ ...prev, imageUrl: "" }));
                        }}
                        className="text-[11px] font-semibold text-red-400 hover:text-red-300"
                      >
                        Clear selected files
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Live Preview Thumbnail */}
              {(uploadedImageUrls[0] || formData.imageUrl.trim()) && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-2">Live Preview:</span>
                  <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 border border-slate-800 relative">
                    <img
                      src={uploadedImageUrls[0] || formData.imageUrl}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as any).src = "https://placehold.co/600x400/0f172a/f59e0b?text=Invalid+Image+URL";
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Tags */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3 sm:p-4 space-y-3">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Manual Tags
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    placeholder="AI, workshop, campus"
                    className="w-full bg-slate-800/60 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-accent/50"
                  />
                  <button
                    type="button"
                    onClick={addTagsFromInput}
                    className="rounded-xl border border-slate-700 px-3 py-2 text-xs font-bold text-slate-300 hover:border-brand-accent/40 hover:text-white"
                  >
                    Add Tag
                  </button>
                </div>
                {selectedTags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedTags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-2 rounded-full border border-brand-accent/30 bg-brand-accent/10 px-3 py-1 text-[11px] font-semibold text-brand-accent">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="rounded-full p-0.5 text-brand-accent/80 hover:bg-brand-accent/20"
                          aria-label={`Remove ${tag}`}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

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
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6">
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
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {item.tags.slice(0, 4).map((tag) => (
                      <span key={tag} className="rounded-full border border-slate-700 bg-slate-800/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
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
