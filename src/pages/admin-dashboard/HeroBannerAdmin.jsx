
import React, { useEffect, useState } from "react";
import {
    FiX,
    FiGlobe,
    FiType,
    FiFileText,
    FiImage,
    FiCheckCircle,
    FiClock,
    FiSave,
    FiEdit2,
    FiUploadCloud,
    FiArrowUpRight,
} from "react-icons/fi";

import { toast } from "react-toastify";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";
import { useFormik } from "formik";
import { pageStatusList } from "../../utils/constants";

const STATUS_OPTIONS = [
    { value: "PUBLISHED", label: "Published" },
    { value: "DRAFT", label: "Return to Draft" },
];

const HeroBannerAdmin = ({ banner, onClose, onUpdated }) => {

    const [pageStatus, setPageStatus] = useState("PENDING_APPROVAL");
    const [saving, setSaving] = useState(false);
    const isAdmin = false;
    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors, setFieldValue } = useFormik({
        initialValues: banner,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const payload = new FormData();

            if (value.file) {
                payload.append("file", value.file);
            }
            delete value.file;

            payload.append(
                "request",
                new Blob([JSON.stringify(value)], {
                    type: "application/json",
                })
            );
            await RESTClient.postFormData("/cms/admin/banner", payload)
                .then(response => {
                    setSaving(true);
                    action.resetForm();
                    toast.success(response.data);
                    onClose();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.error("ERROR: ", error.response);
                })
                .finally(() => {
                    setSaving(false);
                })
        }
    });


    useEffect(() => {
        setPageStatus(banner?.pageStatus);
    }, [banner]);

    if (!banner) return null;


    const handleStatusUpdate = async () => {

        if (pageStatus === banner.pageStatus) {
            toast.info("No status changes to save");
            return;
        }

        try {
            setSaving(true);

            const response = await RESTClient.patch(`/cms/admin/banner/${banner.id}/status`,
                {
                    pageStatus: pageStatus,
                }
            );

            toast.success(response.data);

            if (onUpdated) {
                await onUpdated();
            }

            onClose();

        } catch (error) {
            console.error("Banner status update failed:", error);

            toast.error(
                error.response?.data?.message ||
                "Unable to update banner status"
            );
        } finally {
            setSaving(false);
        }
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

        setFieldValue("file",file);
    };

    const imageUrl =
        banner.imageUrl ||
        banner.bannerUrl ||
        banner.imagePath ||
        banner.bannerPath ||
        banner.filePath;

    const statusClass = (status) => {
        switch (status) {
            case "PUBLISHED":
                return "bg-emerald-100 text-emerald-700";

            case "PENDING_APPROVAL":
                return "bg-amber-100 text-amber-700";

            case "DRAFT":
                return "bg-slate-100 text-slate-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center
            bg-slate-950/60 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            {isAdmin &&
                <div
                    className="w-full max-w-2xl overflow-hidden rounded-2xl
                bg-white shadow-2xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* HEADER */}
                    <div className="flex items-center justify-between
                    bg-gradient-to-r from-[#17365d] to-[#285888]
                    px-6 py-5">

                        <div>
                            <div className="mb-1 flex items-center gap-2
                            text-xs font-medium text-blue-100">
                                <FiCheckCircle size={15} />
                                ADMIN REVIEW
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                Hero Banner Details
                            </h2>

                            <p className="mt-1 text-xs text-blue-100/80">
                                Review banner information and update its status
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="flex h-10 w-10 items-center
                        justify-center rounded-xl border
                        border-white/20 bg-white/10 text-white
                        hover:bg-white/20"
                        >
                            <FiX size={19} />
                        </button>
                    </div>

                    {/* CONTENT */}
                    <div className="max-h-[70vh] space-y-5 overflow-y-auto p-6">

                        {/* TITLE */}
                        <div>
                            <label className="mb-2 flex items-center gap-2
                            text-sm font-semibold text-slate-600">
                                <FiType />
                                HEADLINE
                            </label>

                            <div className="rounded-xl border border-slate-200
                            bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                {banner.title || "N/A"}
                            </div>
                        </div>

                        {/* LANGUAGE */}
                        <div>
                            <label className="mb-2 flex items-center gap-2
                            text-sm font-semibold text-slate-600">
                                <FiGlobe />
                                LANGUAGE
                            </label>

                            <div className="rounded-xl border border-slate-200
                            bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                {banner.lang === "hi"
                                    ? "Hindi"
                                    : banner.lang === "en"
                                        ? "English"
                                        : banner.lang || "N/A"}
                            </div>
                        </div>

                        {/* DESCRIPTION */}
                        <div>
                            <label className="mb-2 flex items-center gap-2
                            text-sm font-semibold text-slate-600">
                                <FiFileText />
                                DESCRIPTION
                            </label>

                            <div className="min-h-24 whitespace-pre-wrap
                            rounded-xl border border-slate-200
                            bg-slate-50 px-4 py-3 text-sm text-slate-700">
                                {banner.description || "No description available"}
                            </div>
                        </div>

                        {/* IMAGE */}
                        <div>
                            <label className="mb-2 flex items-center gap-2
                            text-sm font-semibold text-slate-600">
                                <FiImage />
                                HERO IMAGE
                            </label>

                            {imageUrl ? (
                                <div className="overflow-hidden rounded-xl
                                border border-slate-200 bg-slate-50">
                                    <ImageRenderer imageUrl={imageUrl} alt={banner.title} key={banner.id} />
                                </div>
                            ) : (
                                <div className="rounded-xl border border-dashed
                                border-slate-300 bg-slate-50 p-8 text-center
                                text-sm text-slate-400">
                                    Image not available
                                </div>
                            )}
                        </div>

                        {/* CURRENT STATUS */}
                        <div>
                            <label className="mb-2 flex items-center gap-2
                            text-sm font-semibold text-slate-600">
                                <FiClock />
                                CURRENT STATUS
                            </label>

                            <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(banner.pageStatus)}`}>
                                {banner.pageStatus || "N/A"}
                            </span>
                        </div>

                        {/* ADMIN STATUS UPDATE */}
                        <div className="rounded-xl border border-blue-100
                        bg-blue-50/60 p-4">

                            <label className="mb-2 flex items-center gap-2
                            text-sm font-bold text-slate-700">
                                <FiCheckCircle className="text-blue-700" />
                                CHANGE PAGE STATUS
                            </label>

                            <select
                                value={pageStatus}
                                onChange={(e) => setPageStatus(e.target.value)}
                                className="w-full rounded-xl border border-slate-300
                                bg-white px-4 py-3 text-sm font-medium
                                text-slate-700 outline-none
                                focus:border-blue-500 focus:ring-2
                                focus:ring-blue-100"
                            >
                                <option value="PENDING_APPROVAL" disabled>
                                    Pending Approval
                                </option>

                                {STATUS_OPTIONS.map((status) => (
                                    <option
                                        key={status.value}
                                        value={status.value}
                                    >
                                        {status.label}
                                    </option>
                                ))}
                            </select>

                            <p className="mt-2 text-xs text-slate-500">
                                Admin can publish this banner or return it
                                to the draft stage.
                            </p>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="flex flex-col-reverse gap-3 border-t
                    border-slate-100 bg-slate-50 px-6 py-4 sm:flex-row
                    sm:justify-end">

                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-300
                            bg-white px-5 py-3 text-sm font-semibold
                            text-slate-600 hover:bg-slate-100"
                        >
                            Close
                        </button>

                        <button
                            type="button"
                            onClick={handleStatusUpdate}
                            disabled={
                                saving ||
                                pageStatus === banner.pageStatus
                            }
                            className="flex items-center justify-center gap-2
                            rounded-xl bg-gradient-to-r from-[#17365d]
                            to-[#285888] px-5 py-3 text-sm font-bold
                            text-white shadow-md disabled:cursor-not-allowed
                            disabled:opacity-50"
                        >
                            <FiSave size={16} />
                            {saving ? "Updating..." : "Update Status"}
                        </button>
                    </div>
                </div>
            }
            {!isAdmin &&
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
                                {values.id ? "Edit Hero Banner" : "Add Hero Banner"}
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Enter your banner information
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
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
                                value={values.title}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="Enter headline"
                                className={inputClass}
                            />
                            {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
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
                                value={values.lang}
                                onChange={handleChange}
                                className={`${inputClass} cursor-pointer ${!values.lang ? "text-slate-400" : ""
                                    }`}
                            >
                                <option value="" disabled>
                                    Select Language
                                </option>
                                <option value="hi">Hindi</option>
                                <option value="en">English</option>
                            </select>
                            {errors.lang && <span className="text-sm text-red-400">{errors.lang}</span>}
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
                                value={values.description}
                                onChange={handleChange}
                                rows={4}
                                placeholder="Enter subtitle or description..."
                                className={`${inputClass} resize-none`}
                            />
                            {errors.description && <span className="text-sm text-red-400">{errors.description}</span>}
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
                                value={values.pageStatus}
                                onChange={handleChange}
                                className={`${inputClass} cursor-pointer`}
                            >
                                {pageStatusList.map((status) => (
                                    <option key={status.key} value={status.value}>
                                        {status.value}
                                    </option>
                                ))}
                            </select>
                            {errors.pageStatus && <span className="text-sm text-red-400">{errors.pageStatus}</span>}
                        </div>

                        {/* HERO IMAGE */}

                        <div>
                            <label className={labelClass}>
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                    <FiImage size={15} />
                                </span>
                                HERO IMAGE
                                {!values.id && (
                                    <span className="text-red-500">*</span>
                                )}
                            </label>

                            <label className="hero-upload flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-5 py-7 text-center">
                                <div className="upload-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#17365d]">
                                    <FiUploadCloud />
                                </div>

                                <p className="mt-4 text-sm font-bold text-slate-700">
                                    {values.file
                                        ? values.file.name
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
                                {errors.file && <span className="text-sm text-red-400">{errors.file}</span>}
                            </label>

                            {values.id && !values.file && (
                                <p className="mt-2 text-xs text-slate-400">
                                    Leave empty to keep the existing image.
                                </p>
                            )}

                            {values.file && (
                                <div className="mt-3 flex items-center justify-between rounded-xl border border-emerald-100 bg-emerald-50 p-3">
                                    <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-emerald-700">
                                        <FiCheckCircle size={17} />
                                        <span className="truncate">
                                            {values.file.name}
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={onClose}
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
                                onClick={handleReset}
                                className="hero-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                            >
                                Reset
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                disabled={saving}
                                className="hero-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-60"
                            >
                                <FiCheckCircle size={17} />

                                {saving
                                    ? "Saving..."
                                    : values.id
                                        ? "Update"
                                        : "Save"}

                                {!saving && <FiArrowUpRight size={16} />}
                            </button>
                        </div>
                    </div>
                </div>
            }
        </div>
    );
};

export default HeroBannerAdmin;
