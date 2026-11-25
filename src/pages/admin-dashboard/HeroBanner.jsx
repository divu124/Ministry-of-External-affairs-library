
import { useEffect, useState } from "react";
import {
    FiEdit2,
    FiTrash2,
    FiEye,
    FiImage,
    FiPlus,
    FiX,
    FiUploadCloud,
    FiGlobe,
    FiType,
    FiFileText,
    FiCheckCircle,
    FiLayers,
    FiArrowUpRight,
} from "react-icons/fi";

import { toast } from "react-toastify";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";
import { pageStatusList } from "../../utils/constants";

const HeroBanner = () => {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(false);
    const [activeSlide, setActiveSlide] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [viewData, setViewData] = useState(null);
    const [saving, setSaving] = useState(false);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const [formData, setFormData] = useState({
        id: "",
        title: "",
        description: "",
        lang: "",
        pageStatus: "DRAFT",
        file: null,
    });

    // ================= GET =================

    const getAllSlides = async () => {
        setLoading(true);

        try {
            const response = await RESTClient.get("/cms/admin/banners");
            setSlides(response.data || []);
        } catch (error) {
            console.error("ERROR:", error);
        } finally {
            setLoading(false);
        }
    };

    // ================= RESET =================

    const resetForm = () => {
        setActiveSlide(null);

        setFormData({
            id: "",
            title: "",
            description: "",
            lang: "",
            pageStatus: "DRAFT",
            file: null,
        });
    };

    // ================= ADD =================

    const handleAdd = () => {
        resetForm();
        setIsFormOpen(true);
    };

    const handleCloseForm = () => {
        resetForm();
        setIsFormOpen(false);
    };

    // ================= SAVE / UPDATE =================

    const handleSave = async () => {
        if (!formData.title.trim()) {
            toast.error("Please enter headline");
            return;
        }

        if (!formData.lang) {
            toast.error("Please select language");
            return;
        }

        if (!formData.file && !formData.id) {
            toast.error("Please upload hero image");
            return;
        }

        const payload = new FormData();

        if (formData.file) {
            payload.append("file", formData.file);
        }

        const { file, ...requestData } = formData;

        payload.append(
            "request",
            new Blob([JSON.stringify(requestData)], {
                type: "application/json",
            })
        );

        setSaving(true);

        try {
            await RESTClient.postFormData(
                "/cms/admin/banner",
                payload
            );

            resetForm();
            setIsFormOpen(false);
            getAllSlides();
        } catch (error) {
            console.error("ERROR:", error);
            toast.error("Unable to save banner");
        } finally {
            setSaving(false);
        }
    };

    // ================= DELETE =================

    const handleDelete = async (bannerId) => {
        try {
            const response = await RESTClient.patch(
                "cms/admin/banner/delete?bannerId=" + bannerId
            );

            toast.success(response.data);

            setShowDeleteModal(false);
            resetForm();
            setIsFormOpen(false);
            getAllSlides();
        } catch (error) {
            console.error("ERROR:", error);
            toast.error("Unable to delete banner");
        }
    };

    // ================= VALIDATION =================

    const handleChange = (e) => {
        const { name, value } = e.target;

        let filteredValue = value;

        if (name === "title") {
            filteredValue = value.replace(/[^A-Za-z\s()]/g, "");
        }

        if (name === "description") {
            filteredValue = value.replace(/[^A-Za-z\s,.()]/g, "");
        }

        setFormData((prev) => ({
            ...prev,
            [name]: filteredValue,
        }));
    };
    // ================= IMAGE UPLOAD =================

    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/png",
            "image/jpeg",
        ];

        if (!allowedTypes.includes(file.type)) {
            toast.error("Only PNG, JPG and JPEG images are allowed");
            e.target.value = "";
            return;
        }

        const maxSize = 5 * 1024 * 1024;

        if (file.size > maxSize) {
            toast.error("File size should be less than 5 MB");
            e.target.value = "";
            return;
        }

        setFormData((prev) => ({
            ...prev,
            file,
        }));
    };

    // ================= EDIT =================

    const handleEdit = (item) => {
        setActiveSlide(item.id);
        setIsFormOpen(true);

        setFormData({
            id: item.id,
            title: item.title || "",
            lang: item.lang || "",
            description: item.description || "",
            pageStatus: item.pageStatus || "DRAFT",
            file: null,
        });
    };

    // ================= VIEW =================

    const handleView = (item) => {
        setViewData(item);
        setShowViewModal(true);
    };

    useEffect(() => {
        getAllSlides();
    }, []);

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div className="hero-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">
            <style>{`
        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: scale(.96) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .hero-enter {
          animation: heroEnter .45s ease both;
        }

        .hero-panel {
          border: 1px solid #e8edf5;
          border-radius: 20px;
          background: white;
          box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
          transition: box-shadow .3s ease;
        }

        .hero-panel:hover {
          box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
        }

        .hero-slide {
          border: 1px solid #e9edf4;
          border-radius: 16px;
          transition: all .3s ease;
        }

        .hero-slide:hover {
          transform: translateY(-4px);
          border-color: #c4d5eb;
          box-shadow: 0 12px 25px rgba(23, 54, 93, .09);
        }

        .hero-slide-image img {
          transition: transform .55s ease;
        }

        .hero-slide:hover .hero-slide-image img {
          transform: scale(1.07);
        }

        .hero-btn {
          transition: all .25s ease;
        }

        .hero-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.06);
        }

        .hero-header {
          background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
          position: relative;
          overflow: hidden;
        }

        .hero-header::after {
          content: "";
          position: absolute;
          width: 190px;
          height: 190px;
          border: 1px solid rgba(255,255,255,.12);
          border-radius: 50%;
          right: -50px;
          top: -105px;
          box-shadow:
            0 0 0 24px rgba(255,255,255,.035),
            0 0 0 48px rgba(255,255,255,.025);
          pointer-events: none;
        }

        .hero-upload {
          transition: all .3s ease;
        }

        .hero-upload:hover {
          background: #f0f6ff;
          border-color: #315e98;
          transform: translateY(-2px);
        }

        .hero-upload:hover .upload-icon {
          transform: translateY(-4px);
          background: #17365d;
          color: white;
        }

        .upload-icon {
          transition: all .3s ease;
        }

        .hero-modal {
          animation: modalEnter .25s ease both;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-enter,
          .hero-modal {
            animation: none;
          }

          .hero-slide,
          .hero-btn,
          .hero-upload {
            transition: none;
          }
        }
      `}</style>

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">

                {/* BANNER LIST */}

                <div className="hero-panel hero-enter overflow-hidden xl:col-span-12">
                    <div className="hero-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FiLayers size={14} />
                                <span>Homepage Content</span>
                            </div>

                            <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                                Hero Banner Slides
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Manage your homepage slides
                            </p>
                        </div>

                        <button
                            onClick={handleAdd}
                            className="hero-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"
                        >
                            <FiPlus size={17} />
                            Add Hero Banner
                        </button>
                    </div>

                    <div className="p-4 md:p-5">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h3 className="text-base font-bold text-slate-800">
                                    All Slides
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Your available hero banner slides
                                </p>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                                <span className="h-2 w-2 rounded-full bg-blue-600" />
                                <span className="text-xs font-bold text-blue-800">
                                    {slides.length} Slides
                                </span>
                            </div>
                        </div>

                        {loading ? (
                            <div className="py-16 text-center">
                                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-[#17365d]" />
                                <p className="mt-3 text-sm text-slate-500">
                                    Loading...
                                </p>
                            </div>
                        ) : slides.length === 0 ? (
                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 py-16 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-300">
                                    <FiImage />
                                </div>

                                <h3 className="mt-4 font-bold text-slate-700">
                                    No Slides Found
                                </h3>

                                <p className="mt-1 text-sm text-slate-400">
                                    Add a new hero banner to get started.
                                </p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {slides.map((item, index) => (
                                    <div
                                        key={item.id}
                                        className={`hero-slide p-3.5 md:p-4 ${activeSlide === item.id
                                            ? "border-blue-400 bg-blue-50/40"
                                            : "bg-white"
                                            }`}
                                    >
                                        <div className="flex flex-col gap-4 sm:flex-row">
                                            <div className="hero-slide-image relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:w-52">
                                                {item.imageUrl ? (
                                                    <ImageRenderer
                                                        imageUrl={item.imageUrl}
                                                        alt={item.title}
                                                    />
                                                ) : (
                                                    <div className="flex h-full flex-col items-center justify-center text-slate-400">
                                                        <FiImage size={30} />
                                                        <span className="mt-2 text-xs">
                                                            No Image Available
                                                        </span>
                                                    </div>
                                                )}

                                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-3 pt-8">
                                                    <span className="text-xs font-bold text-white">
                                                        SLIDE {index + 1}
                                                    </span>
                                                </div>

                                                <span className="absolute right-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-[10px] font-bold text-slate-700 shadow-sm">
                                                    {item.pageStatus || "DRAFT"}
                                                </span>
                                            </div>

                                            <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                                                <div>
                                                    <div className="mb-2 flex flex-wrap items-center gap-2">
                                                        <h3 className="break-words text-[15px] font-bold text-slate-800">
                                                            {item.title || "Untitled Slide"}
                                                        </h3>

                                                        <span
                                                            className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${item.pageStatus === "LIVE"
                                                                ? "bg-emerald-50 text-emerald-700"
                                                                : "bg-amber-50 text-amber-700"
                                                                }`}
                                                        >
                                                            {item.pageStatus || "DRAFT"}
                                                        </span>
                                                    </div>

                                                    <p className="line-clamp-3 text-[13px] leading-6 text-slate-500">
                                                        {item.description || "No subtitle available"}
                                                    </p>
                                                </div>

                                                <div className="mt-4 flex flex-wrap items-center gap-2">
                                                    <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                        <FiGlobe className="text-blue-600" />
                                                        {item.lang === "hi"
                                                            ? "Hindi"
                                                            : item.lang === "en"
                                                                ? "English"
                                                                : item.lang || "N/A"}
                                                    </span>

                                                    <span className="rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                        ID: {item.id}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                                            <span className="text-[11px] font-medium text-slate-400">
                                                Slide Actions
                                            </span>

                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleView(item)}
                                                    title="View Slide"
                                                    className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
                                                >
                                                    <FiEye size={16} />
                                                </button>

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit Slide"
                                                    className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                                                >
                                                    <FiEdit2 size={15} />
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setFormData((prev) => ({
                                                            ...prev,
                                                            id: item.id,
                                                        }));
                                                        setShowDeleteModal(true);
                                                    }}
                                                    title="Delete Slide"
                                                    className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                                                >
                                                    <FiTrash2 size={15} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* ADD / EDIT FORM MODAL */}

            {isFormOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={handleCloseForm}
                >
                    <div
                        className="hero-panel hero-modal w-full max-w-2xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="hero-header flex items-center justify-between px-5 py-5 md:px-6">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                    <FiEdit2 size={14} />
                                    <span>Banner Details</span>
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    {formData.id ? "Edit Hero Banner" : "Add Hero Banner"}
                                </h2>

                                <p className="mt-1.5 text-xs text-blue-100/80">
                                    Enter your banner information
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={handleCloseForm}
                                title="Close form"
                                className="hero-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                            >
                                <FiX size={18} />
                            </button>
                        </div>

                        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">

                            {/* HEADLINE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiType size={15} />
                                    </span>
                                    HEADLINE
                                    <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    placeholder="Enter headline"
                                />
                            </div>

                            {/* LANGUAGE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiGlobe size={15} />
                                    </span>
                                    LANGUAGE
                                    <span className="text-red-500">*</span>
                                </label>

                                <select
                                    name="lang"
                                    value={formData.lang}
                                    onChange={handleChange}
                                    className={`${inputClass} cursor-pointer ${!formData.lang ? "text-slate-400" : ""
                                        }`}
                                >
                                    <option value="" disabled>
                                        Select Language
                                    </option>
                                    <option value="hi">Hindi</option>
                                    <option value="en">English</option>
                                </select>
                            </div>

                            {/* SUBTITLE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiFileText size={15} />
                                    </span>
                                    SUBTITLE
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={4}
                                    placeholder="Enter subtitle or description..."
                                    className={`${inputClass} resize-none`}
                                />
                            </div>

                            {/* STATUS */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCheckCircle size={15} />
                                    </span>
                                    STATUS
                                </label>

                                <select
                                    name="pageStatus"
                                    value={formData.pageStatus}
                                    onChange={handleChange}
                                    className={`${inputClass} cursor-pointer`}
                                >
                                    {pageStatusList.map((status) => (
                                        <option key={status.key} value={status.value}>
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* HERO IMAGE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiImage size={15} />
                                    </span>
                                    HERO IMAGE
                                    {!formData.id && (
                                        <span className="text-red-500">*</span>
                                    )}
                                </label>

                                <label className="hero-upload flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-5 py-7 text-center">
                                    <div className="upload-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#17365d]">
                                        <FiUploadCloud />
                                    </div>

                                    <p className="mt-4 text-sm font-bold text-slate-700">
                                        {formData.file
                                            ? formData.file.name
                                            : "Click to upload image"}
                                    </p>

                                    <p className="mt-1.5 text-xs text-slate-400">
                                        PNG, JPG or JPEG · Maximum 5 MB
                                    </p>

                                    <input
                                        type="file"
                                        accept=".png,.jpg,.jpeg"
                                        onChange={handleFileChange}
                                        className="hidden"
                                    />
                                </label>

                                {formData.id && !formData.file && (
                                    <p className="mt-2 text-xs text-slate-400">
                                        Leave empty to keep the existing image.
                                    </p>
                                )}

                                {formData.file && (
                                    <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                                        <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-emerald-700">
                                            <FiCheckCircle size={17} />
                                            <span className="truncate">
                                                {formData.file.name}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setFormData((prev) => ({
                                                    ...prev,
                                                    file: null,
                                                }))
                                            }
                                            className="ml-2 rounded-lg p-1.5 text-red-500 transition hover:rotate-90 hover:bg-red-100"
                                        >
                                            <FiX size={17} />
                                        </button>
                                    </div>
                                )}
                            </div>

                            {/* BUTTONS */}

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="hero-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                >
                                    Reset
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSave}
                                    disabled={saving}
                                    className="hero-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-60"
                                >
                                    <FiCheckCircle size={17} />

                                    {saving
                                        ? "Saving..."
                                        : formData.id
                                            ? "Update"
                                            : "Save"}

                                    {!saving && <FiArrowUpRight size={16} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* VIEW MODAL */}

            {showViewModal && viewData && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
                    onClick={() => setShowViewModal(false)}
                >
                    <div
                        className="hero-modal relative w-full max-w-5xl overflow-hidden rounded-2xl bg-white p-3 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between px-3 py-3">
                            <div>
                                <h3 className="font-bold text-slate-800">
                                    {viewData.title}
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Banner Preview
                                </p>
                            </div>

                            <button
                                onClick={() => setShowViewModal(false)}
                                className="hero-btn flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600"
                            >
                                <FiX size={19} />
                            </button>
                        </div>

                        <div className="flex max-h-[75vh] items-center justify-center overflow-hidden rounded-xl bg-slate-100">
                            <ImageRenderer
                                imageUrl={viewData.imageUrl}
                                alt={viewData.title}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* DELETE MODAL */}

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
                    <div className="hero-modal w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500">
                            <FiTrash2 />
                        </div>

                        <h3 className="mt-5 text-center text-xl font-bold text-slate-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to delete this banner item?
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="hero-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(formData.id)}
                                className="hero-btn flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-600 hover:shadow-lg"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HeroBanner;
