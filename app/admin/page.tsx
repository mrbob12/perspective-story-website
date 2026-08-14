"use client";

import { useState, useEffect } from "react";
import { 
  Plus, 
  Trash2, 
  UploadCloud, 
  RefreshCw, 
  Images, 
  Inbox, 
  MessageCircle, 
  Phone, 
  Calendar, 
  MapPin, 
  Mail,
  Edit2,
  X,
  Check,
  CheckSquare,
  Square,
  Sparkles,
  Crop,
  Eye,
  Sliders,
  Scan,
  Palette,
  ExternalLink
} from "lucide-react";
import Image from "next/image";

interface PortfolioItem {
  id: number;
  category: string;
  title: string;
  location: string;
  src: string;
  style: string;
  aspect_ratio?: string;
  focus_point?: string;
}

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  email: string | null;
  event_date: string | null;
  location: string | null;
  event_type: string;
  message: string;
  status: "new" | "contacted" | "booked" | "archived";
  notes?: string | null;
  created_at: string;
}

const ASPECT_RATIOS = [
  { id: "auto", label: "⚡ Auto (AI Detect)", style: "auto", desc: "Auto-detects landscape vs portrait" },
  { id: "1:1", label: "🔲 1:1 Square", style: "col-span-1 row-span-1 aspect-square", desc: "Classic Instagram / Detail" },
  { id: "3:4", label: "📱 3:4 Portrait", style: "col-span-1 row-span-2 aspect-[3/4]", desc: "Tall Editorial Portrait" },
  { id: "4:5", label: "📱 4:5 Fine-Art", style: "col-span-1 row-span-2 aspect-[4/5]", desc: "Modern Wedding Vertical" },
  { id: "16:9", label: "🎬 16:9 Cinematic", style: "col-span-1 md:col-span-2 row-span-1 aspect-video", desc: "Wide Panoramic & Film" },
  { id: "4:3", label: "📷 4:3 Classic", style: "col-span-1 md:col-span-2 row-span-1 aspect-[4/3]", desc: "Editorial Landscape" },
  { id: "9:16", label: "📱 9:16 Vertical", style: "col-span-1 row-span-2 aspect-[9/16]", desc: "Full Mobile Story" },
];

const FOCUS_POINTS = [
  { id: "center", label: "🎯 Center Subject", pos: "center", desc: "Standard centered framing" },
  { id: "top", label: "👤 Face / Character Focus", pos: "center 15%", desc: "Focuses on face & upper body" },
  { id: "left", label: "👈 Left Character", pos: "15% center", desc: "Focuses on left character/groom" },
  { id: "right", label: "👉 Right Character", pos: "85% center", desc: "Focuses on right character/bride" },
  { id: "bottom", label: "👗 Bottom Details", pos: "center 85%", desc: "Focuses on dress, shoes, details" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"gallery" | "inquiries" | "figma">("gallery");

  // Gallery state
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loadingGallery, setLoadingGallery] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [galleryCategoryFilter, setGalleryCategoryFilter] = useState<string>("All");

  // Multi-Selection State for Bulk Operations
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [bulkCategory, setBulkCategory] = useState<string>("Weddings");
  const [bulkLocation, setBulkLocation] = useState<string>("");
  const [bulkAspectRatio, setBulkAspectRatio] = useState<string>("auto");
  const [isPerformingBulk, setIsPerformingBulk] = useState(false);

  // Edit Item State
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [editFile, setEditFile] = useState<File | null>(null);
  const [editPreviewUrl, setEditPreviewUrl] = useState<string>("");
  const [editTitle, setEditTitle] = useState("");
  const [editCategory, setEditCategory] = useState("Weddings");
  const [editLocation, setEditLocation] = useState("");
  const [editAspectRatio, setEditAspectRatio] = useState("1:1");
  const [editStyle, setEditStyle] = useState("col-span-1 row-span-1 aspect-square");
  const [editFocusPoint, setEditFocusPoint] = useState("center");
  const [isAiScanning, setIsAiScanning] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(true);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  // Form State for Bulk/Single Image Upload
  const [files, setFiles] = useState<File[]>([]);
  const [detectedRatioBadge, setDetectedRatioBadge] = useState<string>("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Weddings");
  const [location, setLocation] = useState("");
  const [selectedUploadRatio, setSelectedUploadRatio] = useState("auto");
  const [uploadStyle, setUploadStyle] = useState("col-span-1 row-span-1 aspect-square");
  const [uploadFocusPoint, setUploadFocusPoint] = useState("center");

  // Helper to detect image dimensions & orientation
  const detectImageOrientation = (file: File): Promise<{ style: string; ratioId: string; badge: string }> => {
    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);
      const img = new window.Image();
      img.onload = () => {
        const ratio = img.naturalWidth / img.naturalHeight;
        URL.revokeObjectURL(url);
        if (ratio > 1.2) {
          resolve({
            style: "col-span-1 md:col-span-2 row-span-1 aspect-video",
            ratioId: "16:9",
            badge: `Landscape (${img.naturalWidth}×${img.naturalHeight}) → 16:9 Wide`,
          });
        } else if (ratio < 0.88) {
          resolve({
            style: "col-span-1 row-span-2 aspect-[3/4]",
            ratioId: "3:4",
            badge: `Portrait (${img.naturalWidth}×${img.naturalHeight}) → 3:4 Tall`,
          });
        } else {
          resolve({
            style: "col-span-1 row-span-1 aspect-square",
            ratioId: "1:1",
            badge: `Square (${img.naturalWidth}×${img.naturalHeight}) → 1:1 Standard`,
          });
        }
      };
      img.onerror = () => {
        resolve({
          style: "col-span-1 row-span-1 aspect-square",
          ratioId: "1:1",
          badge: "Square (1:1)",
        });
      };
      img.src = url;
    });
  };

  // Fetch Gallery Items
  const fetchItems = async () => {
    try {
      setLoadingGallery(true);
      const res = await fetch("/api/portfolio");
      if (res.ok) {
        const data = await res.json();
        setItems(data);
      }
    } catch (error) {
      console.error("Failed to fetch items:", error);
    } finally {
      setLoadingGallery(false);
    }
  };

  // Fetch Inquiries
  const fetchInquiries = async () => {
    try {
      setLoadingInquiries(true);
      const res = await fetch("/api/admin/inquiries");
      if (res.ok) {
        const data = await res.json();
        setInquiries(data);
      }
    } catch (error) {
      console.error("Failed to fetch inquiries:", error);
    } finally {
      setLoadingInquiries(false);
    }
  };

  useEffect(() => {
    let isMounted = true;
    fetch("/api/portfolio")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (isMounted) {
          setItems(data);
          setLoadingGallery(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoadingGallery(false);
      });

    fetch("/api/admin/inquiries")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (isMounted) {
          setInquiries(data);
          setLoadingInquiries(false);
        }
      })
      .catch(() => {
        if (isMounted) setLoadingInquiries(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Handle Multi / Single File Selection with Auto-Aspect-Ratio Detection
  const handleFilesSelected = async (selectedFiles: File[]) => {
    setFiles(selectedFiles);
    if (selectedFiles.length > 0) {
      const detection = await detectImageOrientation(selectedFiles[0]);
      setDetectedRatioBadge(detection.badge);
      if (selectedUploadRatio === "auto") {
        setUploadStyle(detection.style);
      }
    } else {
      setDetectedRatioBadge("");
    }
  };

  // Change Upload Aspect Ratio Preset
  const handleSelectUploadRatio = (ratioId: string) => {
    setSelectedUploadRatio(ratioId);
    if (ratioId === "auto") {
      if (files.length > 0) {
        detectImageOrientation(files[0]).then((d) => setUploadStyle(d.style));
      } else {
        setUploadStyle("col-span-1 row-span-1 aspect-square");
      }
    } else {
      const preset = ASPECT_RATIOS.find((r) => r.id === ratioId);
      if (preset && preset.style !== "auto") {
        setUploadStyle(preset.style);
      }
    }
  };

  // Handle Multi / Single Image Upload with Compression & Aspect Ratio
  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (files.length === 0 || !location) return;

    setUploading(true);
    const formData = new FormData();
    files.forEach((f) => formData.append("images", f));
    formData.append("title", title);
    formData.append("category", category);
    formData.append("location", location);
    formData.append("style", uploadStyle);
    formData.append("aspect_ratio", selectedUploadRatio);
    formData.append("focus_point", uploadFocusPoint);

    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const result = await res.json();
        const uploadedItems = result.items ? result.items : [result];
        setItems([...uploadedItems, ...items]);
        setShowModal(false);
        setFiles([]);
        setTitle("");
        setLocation("");
        setDetectedRatioBadge("");
      } else {
        alert("Upload failed. Please check the files and try again.");
      }
    } catch (error) {
      console.error("Upload error:", error);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  // Open Edit Modal with Current Photo Settings
  const openEditModal = (item: PortfolioItem) => {
    setEditingItem(item);
    setEditFile(null);
    setEditPreviewUrl(item.src);
    setEditTitle(item.title);
    setEditCategory(item.category);
    setEditLocation(item.location);
    setEditStyle(item.style || "col-span-1 row-span-1 aspect-square");
    setEditAspectRatio(item.aspect_ratio || "1:1");
    setEditFocusPoint(item.focus_point || "center");
  };

  // Handle Replacement File Selection in Edit Modal
  const handleEditFileSelected = async (file: File | null) => {
    setEditFile(file);
    if (file) {
      const preview = URL.createObjectURL(file);
      setEditPreviewUrl(preview);
      const detection = await detectImageOrientation(file);
      if (editAspectRatio === "auto") {
        setEditStyle(detection.style);
      }
    } else if (editingItem) {
      setEditPreviewUrl(editingItem.src);
    }
  };

  // AI Smart Subject / Character Scanner Simulation
  const handleAiScanCharacter = () => {
    setIsAiScanning(true);
    setTimeout(() => {
      setIsAiScanning(false);
      // Auto-detect optimal focal angle based on category
      if (editCategory === "Portraits" || editCategory === "Weddings") {
        setEditFocusPoint("top");
      } else {
        setEditFocusPoint("center");
      }
    }, 900);
  };

  // Change Edit Aspect Ratio Preset
  const handleSelectEditRatio = (ratioId: string) => {
    setEditAspectRatio(ratioId);
    if (ratioId === "auto") {
      if (editFile) {
        detectImageOrientation(editFile).then((d) => setEditStyle(d.style));
      } else {
        // Guess from current style or default
        setEditStyle("col-span-1 row-span-1 aspect-square");
      }
    } else {
      const preset = ASPECT_RATIOS.find((r) => r.id === ratioId);
      if (preset && preset.style !== "auto") {
        setEditStyle(preset.style);
      }
    }
  };

  // Handle Edit Submit (with replacement image, aspect ratio & focal point)
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem) return;

    setSavingEdit(true);
    try {
      const formData = new FormData();
      formData.append("id", String(editingItem.id));
      formData.append("title", editTitle);
      formData.append("category", editCategory);
      formData.append("location", editLocation);
      formData.append("style", editStyle);
      formData.append("aspect_ratio", editAspectRatio);
      formData.append("focus_point", editFocusPoint);
      if (editFile) {
        formData.append("image", editFile);
      }

      const res = await fetch("/api/portfolio", {
        method: "PATCH",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        const updated = data.item;
        setItems((prev) =>
          prev.map((it) =>
            it.id === editingItem.id
              ? {
                  ...it,
                  ...(updated || {}),
                  title: editTitle,
                  category: editCategory,
                  location: editLocation,
                  style: editStyle,
                  aspect_ratio: editAspectRatio,
                  focus_point: editFocusPoint,
                }
              : it
          )
        );
        setEditingItem(null);
        setEditFile(null);
      } else {
        alert("Failed to update photo details.");
      }
    } catch (error) {
      console.error("Update error:", error);
      alert("Failed to update photo.");
    } finally {
      setSavingEdit(false);
    }
  };

  // Handle Single Delete Gallery Item
  const handleDeleteGallery = async (id: number) => {
    if (!confirm("Are you sure you want to delete this photo from your gallery?")) return;

    try {
      const res = await fetch("/api/portfolio", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        setItems((prev) => prev.filter((item) => item.id !== id));
        setSelectedIds((prev) => prev.filter((i) => i !== id));
      } else {
        alert("Failed to delete item.");
      }
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete item.");
    }
  };

  // Toggle Single Selection
  const toggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Select All Visible Items
  const handleSelectAll = () => {
    const visibleIds = filteredGalleryItems.map((i) => i.id);
    if (selectedIds.length === visibleIds.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(visibleIds);
    }
  };

  // Bulk Delete
  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`Are you sure you want to permanently delete all ${selectedIds.length} selected photos?`)) return;

    setIsPerformingBulk(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds }),
      });

      if (res.ok) {
        const deletedSet = new Set(selectedIds);
        setItems((prev) => prev.filter((it) => !deletedSet.has(it.id)));
        setSelectedIds([]);
      } else {
        alert("Bulk delete failed.");
      }
    } catch (error) {
      console.error("Bulk delete error:", error);
      alert("Bulk delete failed.");
    } finally {
      setIsPerformingBulk(false);
    }
  };

  // Bulk Modify Category
  const handleBulkCategoryChange = async () => {
    if (selectedIds.length === 0) return;
    setIsPerformingBulk(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds, category: bulkCategory }),
      });

      if (res.ok) {
        const targetSet = new Set(selectedIds);
        setItems((prev) =>
          prev.map((it) => (targetSet.has(it.id) ? { ...it, category: bulkCategory } : it))
        );
        setSelectedIds([]);
      } else {
        alert("Failed to update categories.");
      }
    } catch (err) {
      console.error("Bulk update error:", err);
      alert("Failed to update categories.");
    } finally {
      setIsPerformingBulk(false);
    }
  };

  // Bulk Modify Aspect Ratio
  const handleBulkAspectRatioChange = async () => {
    if (selectedIds.length === 0) return;
    const preset = ASPECT_RATIOS.find((r) => r.id === bulkAspectRatio);
    if (!preset) return;

    setIsPerformingBulk(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ids: selectedIds,
          style: preset.style,
          aspect_ratio: bulkAspectRatio,
        }),
      });

      if (res.ok) {
        const targetSet = new Set(selectedIds);
        setItems((prev) =>
          prev.map((it) =>
            targetSet.has(it.id)
              ? { ...it, style: preset.style, aspect_ratio: bulkAspectRatio }
              : it
          )
        );
        setSelectedIds([]);
      } else {
        alert("Failed to update aspect ratios.");
      }
    } catch (err) {
      console.error("Bulk aspect update error:", err);
      alert("Failed to update aspect ratios.");
    } finally {
      setIsPerformingBulk(false);
    }
  };

  // Bulk Modify Location
  const handleBulkLocationChange = async () => {
    if (selectedIds.length === 0 || !bulkLocation) return;
    setIsPerformingBulk(true);
    try {
      const res = await fetch("/api/portfolio", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: selectedIds, location: bulkLocation }),
      });

      if (res.ok) {
        const targetSet = new Set(selectedIds);
        setItems((prev) =>
          prev.map((it) => (targetSet.has(it.id) ? { ...it, location: bulkLocation } : it))
        );
        setSelectedIds([]);
        setBulkLocation("");
      } else {
        alert("Failed to update locations.");
      }
    } catch (err) {
      console.error("Bulk location update error:", err);
      alert("Failed to update locations.");
    } finally {
      setIsPerformingBulk(false);
    }
  };

  // Handle Inquiry Status Update
  const handleUpdateInquiryStatus = async (id: number, status: string) => {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });

      if (res.ok) {
        setInquiries(
          inquiries.map((inq) =>
            inq.id === id ? { ...inq, status: status as Inquiry["status"] } : inq
          )
        );
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  // Handle Delete Inquiry
  const handleDeleteInquiry = async (id: number) => {
    if (!confirm("Are you sure you want to delete this inquiry?")) return;

    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (res.ok) {
        setInquiries(inquiries.filter((inq) => inq.id !== id));
      }
    } catch (error) {
      console.error("Failed to delete inquiry:", error);
    }
  };

  const filteredInquiries = inquiries.filter(
    (inq) => statusFilter === "all" || inq.status === statusFilter
  );

  const filteredGalleryItems = items.filter(
    (item) => galleryCategoryFilter === "All" || item.category === galleryCategoryFilter
  );

  const newInquiriesCount = inquiries.filter((i) => i.status === "new").length;

  // Helper for live preview aspect ratio styling in the Edit Modal
  const getPreviewAspectClass = () => {
    if (editStyle.includes("aspect-video") || editAspectRatio === "16:9") return "aspect-video";
    if (editStyle.includes("aspect-[4/3]") || editAspectRatio === "4:3") return "aspect-[4/3]";
    if (editStyle.includes("aspect-[3/4]") || editAspectRatio === "3:4") return "aspect-[3/4]";
    if (editStyle.includes("aspect-[4/5]") || editAspectRatio === "4:5") return "aspect-[4/5]";
    if (editStyle.includes("aspect-[9/16]") || editAspectRatio === "9:16") return "aspect-[9/16]";
    return "aspect-square";
  };

  const getPreviewObjectPosition = () => {
    if (editFocusPoint === "top") return "center 15%";
    if (editFocusPoint === "bottom") return "center 85%";
    if (editFocusPoint === "left") return "15% center";
    if (editFocusPoint === "right") return "85% center";
    return "center";
  };

  return (
    <div className="space-y-8 pb-24">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/10">
        <div>
          <h1 className="font-serif text-3xl text-ivory">Studio Command Center</h1>
          <p className="text-ivory/60 text-xs mt-1">Smart AI Aspect Detection, Framing & Character Focus controls.</p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center space-x-2 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab("gallery")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === "gallery"
                ? "bg-champagne text-matte-black shadow-md shadow-champagne/10"
                : "text-ivory/70 hover:text-ivory hover:bg-white/5"
            }`}
          >
            <Images size={16} />
            <span>Gallery ({items.length})</span>
          </button>

          <button
            onClick={() => setActiveTab("inquiries")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer relative ${
              activeTab === "inquiries"
                ? "bg-champagne text-matte-black shadow-md shadow-champagne/10"
                : "text-ivory/70 hover:text-ivory hover:bg-white/5"
            }`}
          >
            <Inbox size={16} />
            <span>Inquiries ({inquiries.length})</span>
            {newInquiriesCount > 0 && (
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("figma")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-semibold transition-all cursor-pointer ${
              activeTab === "figma"
                ? "bg-champagne text-matte-black shadow-md shadow-champagne/10"
                : "text-ivory/70 hover:text-ivory hover:bg-white/5"
            }`}
          >
            <Palette size={16} />
            <span>Figma Canvas</span>
          </button>
        </div>
      </div>

      {/* TAB 1: GALLERY MANAGER */}
      {activeTab === "gallery" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-serif text-ivory">Photo Gallery Manager</h2>
              <p className="text-xs text-ivory/60">Landscape, Portrait & Character focal angles dynamically synced.</p>
            </div>
            
            <div className="flex items-center gap-3">
              <button 
                onClick={handleSelectAll}
                className="px-3.5 py-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-ivory text-xs font-semibold uppercase tracking-wider flex items-center space-x-2 cursor-pointer"
              >
                {selectedIds.length === filteredGalleryItems.length && filteredGalleryItems.length > 0 ? (
                  <>
                    <CheckSquare size={14} className="text-champagne" />
                    <span>Deselect All</span>
                  </>
                ) : (
                  <>
                    <Square size={14} />
                    <span>Select All</span>
                  </>
                )}
              </button>

              <button 
                onClick={fetchItems}
                className="p-2.5 border border-white/10 rounded-lg hover:bg-white/5 transition-colors text-ivory cursor-pointer"
                title="Refresh Gallery"
              >
                <RefreshCw size={16} className={loadingGallery ? "animate-spin text-champagne" : ""} />
              </button>

              <button 
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 bg-champagne text-matte-black px-4 py-2.5 rounded-lg font-bold hover:bg-ivory transition-colors uppercase tracking-widest text-xs cursor-pointer shadow-md shadow-champagne/10"
              >
                <Plus size={16} />
                <span>Upload Photos</span>
              </button>
            </div>
          </div>

          {/* Category Filter Pills for Admin */}
          <div className="flex flex-wrap gap-2 pt-2">
            {["All", "Weddings", "Pre-Weddings", "Portraits", "Commercial"].map((cat) => {
              const count = cat === "All" ? items.length : items.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setGalleryCategoryFilter(cat);
                    setSelectedIds([]);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer flex items-center space-x-1.5 ${
                    galleryCategoryFilter === cat
                      ? "bg-champagne text-matte-black"
                      : "bg-white/5 text-ivory/70 hover:bg-white/10 hover:text-ivory border border-white/10"
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${galleryCategoryFilter === cat ? "bg-matte-black/20 text-matte-black" : "bg-white/10 text-ivory/60"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {loadingGallery ? (
            <div className="flex justify-center items-center h-64">
              <RefreshCw className="animate-spin text-champagne" size={32} />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredGalleryItems.map((item) => {
                const isSelected = selectedIds.includes(item.id);
                return (
                  <div 
                    key={item.id} 
                    className={`bg-white/[0.03] border rounded-2xl overflow-hidden group transition-all flex flex-col justify-between relative ${
                      isSelected ? "border-champagne bg-champagne/5 shadow-[0_0_20px_rgba(212,175,55,0.15)]" : "border-white/10 hover:border-champagne/40"
                    }`}
                  >
                    <div>
                      {/* Image Box with Focal Angle preview */}
                      <div className="relative aspect-[4/3] bg-black/60 overflow-hidden">
                        <Image 
                          src={item.src} 
                          alt={item.title} 
                          fill 
                          style={{
                            objectPosition: item.focus_point === "top"
                              ? "center 15%"
                              : item.focus_point === "bottom"
                              ? "center 85%"
                              : item.focus_point === "left"
                              ? "15% center"
                              : item.focus_point === "right"
                              ? "85% center"
                              : "center"
                          }}
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 25vw"
                        />

                        {/* Top-Left Selection Checkbox */}
                        <button
                          onClick={() => toggleSelect(item.id)}
                          className={`absolute top-3 left-3 z-20 p-1.5 rounded-lg backdrop-blur-md transition-all cursor-pointer ${
                            isSelected ? "bg-champagne text-matte-black shadow-lg" : "bg-black/60 text-ivory/70 hover:text-ivory hover:bg-black/80"
                          }`}
                          title={isSelected ? "Deselect" : "Select"}
                        >
                          {isSelected ? <CheckSquare size={16} /> : <Square size={16} />}
                        </button>

                        {/* Aspect Ratio Badge */}
                        <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-sm text-[9px] font-mono px-2 py-0.5 rounded text-champagne border border-white/10">
                          {item.style?.includes("col-span-2") || item.style?.includes("aspect-video") ? "16:9 Wide" : item.style?.includes("row-span-2") ? "3:4 Tall" : "1:1 Square"}
                        </div>
                        
                        {/* Action Bar on Hover */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                          <button 
                            onClick={() => openEditModal(item)}
                            className="px-3 py-2 bg-champagne text-matte-black rounded-lg hover:scale-105 transition-transform cursor-pointer shadow-lg flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider"
                            title="Edit Details & Framing"
                          >
                            <Edit2 size={13} />
                            <span>Edit</span>
                          </button>

                          <button 
                            onClick={() => handleDeleteGallery(item.id)}
                            className="px-3 py-2 bg-red-500 text-white rounded-lg hover:scale-105 transition-transform cursor-pointer shadow-lg flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider"
                            title="Delete Photo"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-1">
                          <span className="text-[10px] uppercase tracking-widest text-champagne font-semibold block">
                            {item.category}
                          </span>
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-white/5 text-ivory/50 font-mono">
                            #{item.id}
                          </span>
                        </div>
                        <h3 className="text-ivory font-serif text-base truncate" title={item.title}>
                          {item.title}
                        </h3>
                        <p className="text-ivory/50 text-xs truncate mt-0.5">{item.location}</p>
                      </div>
                    </div>

                    {/* Card Footer Actions */}
                    <div className="px-4 py-2.5 bg-black/40 border-t border-white/5 flex justify-between items-center text-xs">
                      <button
                        onClick={() => openEditModal(item)}
                        className="text-ivory/80 hover:text-champagne flex items-center space-x-1.5 cursor-pointer transition-colors text-xs font-medium py-1 px-2 rounded hover:bg-white/5"
                      >
                        <Sliders size={13} className="text-champagne" />
                        <span>Frame & Edit</span>
                      </button>

                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="text-red-400 hover:text-red-300 flex items-center space-x-1.5 cursor-pointer transition-colors text-xs font-medium py-1 px-2 rounded hover:bg-red-500/10"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* FLOATING BULK ACTIONS BAR (Appears when 1+ items selected) */}
      {selectedIds.length > 0 && activeTab === "gallery" && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-matte-black/95 border border-champagne/40 rounded-2xl p-4 shadow-[0_0_40px_rgba(0,0,0,0.8)] backdrop-blur-xl flex flex-wrap items-center gap-4 max-w-4xl w-[95%] sm:w-auto">
          <div className="flex items-center space-x-2 pr-4 border-r border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-champagne animate-pulse"></span>
            <span className="text-xs font-bold text-ivory tracking-wide">
              {selectedIds.length} Photo{selectedIds.length > 1 ? "s" : ""} Selected
            </span>
          </div>

          {/* Bulk Category Move */}
          <div className="flex items-center space-x-2">
            <select
              value={bulkCategory}
              onChange={(e) => setBulkCategory(e.target.value)}
              className="bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-ivory focus:border-champagne outline-none"
            >
              <option value="Weddings">Category: Weddings</option>
              <option value="Pre-Weddings">Category: Pre-Weddings</option>
              <option value="Portraits">Category: Portraits</option>
              <option value="Commercial">Category: Commercial</option>
            </select>

            <button
              onClick={handleBulkCategoryChange}
              disabled={isPerformingBulk}
              className="px-3 py-1.5 bg-white/10 hover:bg-champagne hover:text-matte-black rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Apply
            </button>
          </div>

          {/* Bulk Aspect Ratio Change */}
          <div className="flex items-center space-x-2">
            <select
              value={bulkAspectRatio}
              onChange={(e) => setBulkAspectRatio(e.target.value)}
              className="bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-ivory focus:border-champagne outline-none"
            >
              <option value="16:9">16:9 Landscape</option>
              <option value="3:4">3:4 Portrait</option>
              <option value="1:1">1:1 Square</option>
            </select>

            <button
              onClick={handleBulkAspectRatioChange}
              disabled={isPerformingBulk}
              className="px-3 py-1.5 bg-white/10 hover:bg-champagne hover:text-matte-black rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Set Ratio
            </button>
          </div>

          {/* Bulk Location Change */}
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Set Location..."
              value={bulkLocation}
              onChange={(e) => setBulkLocation(e.target.value)}
              className="bg-black/60 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-ivory focus:border-champagne outline-none w-28"
            />
            <button
              onClick={handleBulkLocationChange}
              disabled={isPerformingBulk || !bulkLocation}
              className="px-3 py-1.5 bg-white/10 hover:bg-champagne hover:text-matte-black rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              Set Loc
            </button>
          </div>

          {/* Bulk Delete */}
          <button
            onClick={handleBulkDelete}
            disabled={isPerformingBulk}
            className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 transition-colors cursor-pointer disabled:opacity-50 ml-auto"
          >
            <Trash2 size={13} />
            <span>Delete ({selectedIds.length})</span>
          </button>

          {/* Deselect All */}
          <button
            onClick={() => setSelectedIds([])}
            className="text-ivory/50 hover:text-ivory p-1.5 rounded-lg cursor-pointer"
            title="Clear Selection"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* TAB 2: INQUIRIES & LEADS */}
      {activeTab === "inquiries" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl font-serif text-ivory">Client Inquiries & Booking Leads</h2>
              <p className="text-xs text-ivory/60">Incoming requests submitted through your website contact form.</p>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {["all", "new", "contacted", "booked", "archived"].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-full text-[11px] uppercase tracking-wider font-semibold transition-colors cursor-pointer ${
                    statusFilter === st
                      ? "bg-champagne text-matte-black"
                      : "bg-white/5 text-ivory/70 hover:bg-white/10 hover:text-ivory border border-white/10"
                  }`}
                >
                  {st}
                </button>
              ))}
              <button 
                onClick={fetchInquiries}
                className="p-2 border border-white/10 rounded-full hover:bg-white/5 transition-colors text-ivory ml-2 cursor-pointer"
                title="Refresh Leads"
              >
                <RefreshCw size={14} className={loadingInquiries ? "animate-spin text-champagne" : ""} />
              </button>
            </div>
          </div>

          {loadingInquiries ? (
            <div className="flex justify-center items-center h-64">
              <RefreshCw className="animate-spin text-champagne" size={32} />
            </div>
          ) : filteredInquiries.length === 0 ? (
            <div className="p-12 text-center border border-white/10 rounded-2xl bg-white/[0.02]">
              <Inbox size={40} className="mx-auto text-champagne/40 mb-3" />
              <h3 className="font-serif text-lg text-ivory">No Inquiries Found</h3>
              <p className="text-ivory/50 text-xs mt-1">Inquiries submitted by couples on your contact form will appear here.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredInquiries.map((inq) => {
                const waText = `Hi ${inq.name}! Thank you for reaching out to The Perspective Story regarding your wedding/shoot on ${inq.event_date || "your upcoming dates"}. We would love to discuss your vision!`;
                const waLink = `https://wa.me/${inq.phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(waText)}`;

                let statusBadgeColor = "bg-amber-500/10 text-amber-300 border-amber-500/30";
                if (inq.status === "new") statusBadgeColor = "bg-blue-500/10 text-blue-300 border-blue-500/30";
                if (inq.status === "contacted") statusBadgeColor = "bg-purple-500/10 text-purple-300 border-purple-500/30";
                if (inq.status === "booked") statusBadgeColor = "bg-emerald-500/10 text-emerald-300 border-emerald-500/30";
                if (inq.status === "archived") statusBadgeColor = "bg-gray-500/10 text-gray-400 border-gray-500/30";

                return (
                  <div 
                    key={inq.id}
                    className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 space-y-4 hover:border-champagne/30 transition-all flex flex-col justify-between"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex justify-between items-start gap-3 mb-3">
                        <div>
                          <span className={`inline-block text-[10px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border ${statusBadgeColor} font-semibold mb-2`}>
                            {inq.status}
                          </span>
                          <h3 className="font-serif text-xl text-ivory">{inq.name}</h3>
                        </div>

                        {/* Status update menu */}
                        <select
                          value={inq.status}
                          onChange={(e) => handleUpdateInquiryStatus(inq.id, e.target.value)}
                          className="bg-matte-black border border-white/10 rounded-lg px-2.5 py-1 text-xs text-ivory/80 focus:border-champagne outline-none cursor-pointer"
                        >
                          <option value="new">Mark New</option>
                          <option value="contacted">Mark Contacted</option>
                          <option value="booked">Mark Booked</option>
                          <option value="archived">Archive</option>
                        </select>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-ivory/70 my-3">
                        <div className="flex items-center space-x-2">
                          <Phone size={14} className="text-champagne shrink-0" />
                          <span className="font-mono text-ivory">{inq.phone}</span>
                        </div>
                        {inq.email && (
                          <div className="flex items-center space-x-2 truncate">
                            <Mail size={14} className="text-champagne shrink-0" />
                            <span className="truncate">{inq.email}</span>
                          </div>
                        )}
                        {inq.event_date && (
                          <div className="flex items-center space-x-2">
                            <Calendar size={14} className="text-champagne shrink-0" />
                            <span>{new Date(inq.event_date).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" })}</span>
                          </div>
                        )}
                        {inq.location && (
                          <div className="flex items-center space-x-2">
                            <MapPin size={14} className="text-champagne shrink-0" />
                            <span>{inq.location}</span>
                          </div>
                        )}
                      </div>

                      {/* Client Note / Message */}
                      <div className="p-3 rounded-lg bg-black/40 border border-white/5 text-xs text-ivory/80 leading-relaxed italic">
                        &ldquo;{inq.message}&rdquo;
                      </div>
                    </div>

                    {/* Quick Action Footer */}
                    <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3.5 py-1.5 rounded-lg bg-[#25D366]/20 border border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors text-xs font-semibold inline-flex items-center space-x-1.5"
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={`tel:${inq.phone}`}
                          className="px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-ivory hover:border-champagne hover:text-champagne transition-colors text-xs font-semibold inline-flex items-center space-x-1.5"
                        >
                          <Phone size={14} />
                          <span>Call</span>
                        </a>
                      </div>

                      <button
                        onClick={() => handleDeleteInquiry(inq.id)}
                        className="text-ivory/40 hover:text-red-400 p-1.5 rounded-lg transition-colors cursor-pointer"
                        title="Delete inquiry"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: FIGMA EMBEDDED CANVAS */}
      {activeTab === "figma" && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-matte-black border border-white/10 rounded-2xl p-6 shadow-xl">
            <div>
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-champagne animate-pulse"></span>
                <h2 className="font-serif text-xl text-ivory">The Perspective Story — Live Figma Design Board</h2>
              </div>
              <p className="text-xs text-ivory/50 mt-1">Interactive live canvas synced with your Figma project.</p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.figma.com/site/wl52qgz1PMuwzsoXzMKI9x/the-perspective-story?node-id=0-3&t=CzjJPpxjrh6aJucq-1"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-champagne text-matte-black rounded-lg text-xs uppercase tracking-wider font-bold hover:bg-ivory transition-all flex items-center space-x-2 shadow-lg cursor-pointer"
              >
                <span>Open in Figma App</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="w-full h-[780px] border border-white/15 rounded-2xl overflow-hidden shadow-2xl bg-black relative">
            <iframe
              className="w-full h-full border-0"
              src="https://embed.figma.com/site/wl52qgz1PMuwzsoXzMKI9x/the-perspective-story?node-id=0-3&view=settings&embed-host=share"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {/* MODAL 1: UPLOAD PHOTOS MODAL WITH AUTO-ASPECT-RATIO & FRAMING */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-matte-black border border-white/10 rounded-2xl w-full max-w-xl overflow-hidden my-8 shadow-2xl">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
              <div>
                <h2 className="text-xl font-serif text-ivory">Upload Photos with Smart Ratio Detection</h2>
                <p className="text-xs text-ivory/50">Auto-detects landscape vs portrait & compresses automatically.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-ivory/50 hover:text-ivory cursor-pointer p-1">✕</button>
            </div>
            
            <form onSubmit={handleUpload} className="p-6 space-y-5">
              {/* File Dropzone */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Select Photos (Single or Multi) *</label>
                <div className="border-2 border-dashed border-white/20 rounded-xl p-6 text-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    multiple
                    required 
                    onChange={(e) => handleFilesSelected(Array.from(e.target.files || []))}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="mx-auto text-champagne mb-2" size={32} />
                  <p className="text-xs text-ivory/90 font-medium">
                    {files.length > 0 ? `${files.length} Photo${files.length > 1 ? "s" : ""} Selected` : "Drag & drop or click to select images"}
                  </p>
                  {detectedRatioBadge && (
                    <div className="mt-2 inline-flex items-center space-x-1.5 bg-champagne/10 border border-champagne/30 text-champagne text-[11px] px-3 py-1 rounded-full font-mono">
                      <Sparkles size={12} />
                      <span>{detectedRatioBadge}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Title & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Base Title (Optional)</label>
                  <input 
                    type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Royal Heritage Vows"
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Category *</label>
                  <select 
                    value={category} onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-matte-black border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                  >
                    <option value="Weddings">Weddings</option>
                    <option value="Pre-Weddings">Pre-Weddings</option>
                    <option value="Portraits">Portraits</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              {/* Location & Aspect Ratio Selection */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Location / Venue *</label>
                <input 
                  type="text" required value={location} onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Nagpur, Maharashtra"
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                />
              </div>

              {/* Aspect Ratio Preset Selector */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-ivory/80 text-xs uppercase tracking-widest">
                    Grid Aspect Ratio Preset
                  </label>
                  <span className="text-[10px] text-champagne font-mono">
                    {ASPECT_RATIOS.find((r) => r.id === selectedUploadRatio)?.desc}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ASPECT_RATIOS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleSelectUploadRatio(r.id)}
                      className={`p-2.5 rounded-lg border text-xs font-semibold text-center transition-all cursor-pointer ${
                        selectedUploadRatio === r.id
                          ? "border-champagne bg-champagne text-matte-black shadow-lg shadow-champagne/10"
                          : "border-white/10 bg-white/5 text-ivory/70 hover:bg-white/10 hover:text-ivory"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Focal Angle / Character Focus */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">
                  Subject & Character Focal Angle
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FOCUS_POINTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setUploadFocusPoint(f.id)}
                      className={`p-2 rounded-lg border text-xs font-medium text-left transition-all cursor-pointer ${
                        uploadFocusPoint === f.id
                          ? "border-champagne bg-champagne/15 text-champagne font-bold"
                          : "border-white/10 bg-white/5 text-ivory/70 hover:bg-white/10"
                      }`}
                    >
                      <span>{f.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-4 border-t border-white/10">
                <button 
                  type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 border border-white/10 text-ivory rounded-lg hover:bg-white/5 transition-colors uppercase tracking-widest text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" disabled={uploading || files.length === 0}
                  className="flex-1 py-3 bg-champagne text-matte-black rounded-lg font-bold hover:bg-ivory transition-colors uppercase tracking-widest text-xs disabled:opacity-50 cursor-pointer shadow-md shadow-champagne/10"
                >
                  {uploading ? `Uploading & Framing ${files.length} Photo${files.length > 1 ? "s" : ""}...` : `Publish ${files.length > 0 ? files.length : ""} Photo${files.length > 1 ? "s" : ""}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: ADVANCED EDIT, AI FRAMING & LIVE PREVIEW MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-matte-black border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden my-8 shadow-2xl">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
              <div>
                <h2 className="text-xl font-serif text-ivory">Frame & Aspect Ratio Studio</h2>
                <p className="text-xs text-ivory/50">Adjust crop angle, character focal center, or detect with AI.</p>
              </div>
              <button onClick={() => setEditingItem(null)} className="text-ivory/50 hover:text-ivory cursor-pointer p-1">
                <X size={18} />
              </button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              
              {/* LIVE INTERACTIVE CROP & FRAMING PREVIEW BOX */}
              <div className="bg-black/60 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center space-x-2 text-xs text-champagne font-semibold uppercase tracking-wider">
                    <Eye size={14} />
                    <span>Live Framing Preview</span>
                  </div>
                  
                  {/* AI Smart Scan Button */}
                  <button
                    type="button"
                    onClick={handleAiScanCharacter}
                    disabled={isAiScanning}
                    className="px-3 py-1 bg-champagne/10 hover:bg-champagne hover:text-matte-black border border-champagne/30 text-champagne rounded-lg text-xs font-bold transition-all flex items-center space-x-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Sparkles size={13} className={isAiScanning ? "animate-spin" : ""} />
                    <span>{isAiScanning ? "AI Scanning Subject..." : "AI Auto-Detect Character"}</span>
                  </button>
                </div>

                <div className="flex justify-center items-center py-2 bg-black/80 rounded-xl overflow-hidden relative">
                  {/* Scanning Laser Animation Overlay */}
                  {isAiScanning && (
                    <div className="absolute inset-0 z-30 pointer-events-none flex flex-col justify-center items-center">
                      <div className="w-full h-1 bg-champagne shadow-[0_0_15px_#d4af37] animate-pulse"></div>
                      <div className="bg-matte-black/90 px-3 py-1 rounded-full border border-champagne text-champagne text-[11px] font-mono mt-3">
                        Scanning Facial & Character Features...
                      </div>
                    </div>
                  )}

                  {/* Frame Container */}
                  <div className={`relative max-w-sm w-full ${getPreviewAspectClass()} max-h-72 rounded-xl overflow-hidden border-2 border-champagne/60 shadow-2xl transition-all duration-300`}>
                    <Image 
                      src={editPreviewUrl} 
                      alt="Crop preview" 
                      fill 
                      style={{ objectPosition: getPreviewObjectPosition() }}
                      className="object-cover transition-all duration-300"
                    />

                    {/* Rule of Thirds Grid Overlay for Cinematographers */}
                    <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none opacity-20 border border-white/40">
                      <div className="border-r border-b border-white/40"></div>
                      <div className="border-r border-b border-white/40"></div>
                      <div className="border-b border-white/40"></div>
                      <div className="border-r border-b border-white/40"></div>
                      <div className="border-r border-b border-white/40"></div>
                      <div className="border-b border-white/40"></div>
                      <div className="border-r border-white/40"></div>
                      <div className="border-r border-white/40"></div>
                      <div></div>
                    </div>

                    <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] text-ivory font-mono border border-white/10">
                      Aspect: {editAspectRatio.toUpperCase()} • Focus: {editFocusPoint.toUpperCase()}
                    </div>
                  </div>
                </div>
              </div>

              {/* 1. Aspect Ratio Presets */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2 flex items-center space-x-1.5">
                  <Crop size={14} className="text-champagne" />
                  <span>Choose Desired Aspect Ratio</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ASPECT_RATIOS.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => handleSelectEditRatio(r.id)}
                      className={`p-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                        editAspectRatio === r.id
                          ? "border-champagne bg-champagne text-matte-black shadow-lg shadow-champagne/10"
                          : "border-white/10 bg-white/5 text-ivory/70 hover:bg-white/10 hover:text-ivory"
                      }`}
                    >
                      <div>{r.label}</div>
                      <div className={`text-[9px] mt-0.5 font-normal ${editAspectRatio === r.id ? "text-matte-black/80" : "text-ivory/40"}`}>
                        {r.desc.split(" ")[0]}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Frame Angle & Character Focus Selection */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2 flex items-center space-x-1.5">
                  <Scan size={14} className="text-champagne" />
                  <span>Focal Angle & Character Centering</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FOCUS_POINTS.map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setEditFocusPoint(f.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        editFocusPoint === f.id
                          ? "border-champagne bg-champagne/15 text-champagne shadow-md"
                          : "border-white/10 bg-white/5 text-ivory/70 hover:bg-white/10 hover:text-ivory"
                      }`}
                    >
                      <div className="text-xs font-bold">{f.label}</div>
                      <div className="text-[10px] text-ivory/50 mt-0.5 truncate">{f.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Replace Image Dropzone (Optional) */}
              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">
                  Replace Image File (Optional)
                </label>
                <div className="border-2 border-dashed border-white/20 rounded-xl p-4 text-center bg-white/5 hover:bg-white/10 transition-colors cursor-pointer relative">
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleEditFileSelected(e.target.files?.[0] || null)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                  <UploadCloud className="mx-auto text-champagne mb-1" size={24} />
                  <p className="text-xs text-ivory/80 font-medium">
                    {editFile ? `Selected Replacement: ${editFile.name}` : "Click or drag to replace current image"}
                  </p>
                  <p className="text-[10px] text-ivory/40 mt-0.5">Automatically compressed on upload</p>
                </div>
              </div>

              {/* 4. Title, Category, Location */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Photo Title *</label>
                  <input 
                    type="text" required value={editTitle} onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                  />
                </div>
                <div>
                  <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Category *</label>
                  <select 
                    value={editCategory} onChange={(e) => setEditCategory(e.target.value)}
                    className="w-full bg-matte-black border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                  >
                    <option value="Weddings">Weddings</option>
                    <option value="Pre-Weddings">Pre-Weddings</option>
                    <option value="Portraits">Portraits</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-ivory/80 text-xs uppercase tracking-widest mb-2">Location / Venue *</label>
                <input 
                  type="text" required value={editLocation} onChange={(e) => setEditLocation(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-2.5 text-ivory focus:border-champagne outline-none text-xs"
                />
              </div>

              <div className="pt-4 flex gap-4 border-t border-white/10">
                <button 
                  type="button" onClick={() => setEditingItem(null)}
                  className="flex-1 py-3 border border-white/10 text-ivory rounded-lg hover:bg-white/5 transition-colors uppercase tracking-widest text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  type="submit" disabled={savingEdit}
                  className="flex-1 py-3 bg-champagne text-matte-black rounded-lg font-bold hover:bg-ivory transition-colors uppercase tracking-widest text-xs disabled:opacity-50 cursor-pointer shadow-md shadow-champagne/10 flex items-center justify-center space-x-2"
                >
                  <Check size={14} />
                  <span>{savingEdit ? "Saving Framing..." : "Save Framing & Details"}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
