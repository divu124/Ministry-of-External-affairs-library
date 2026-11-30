import React, { useState } from 'react'
import { FiArrowUpRight, FiCalendar, FiCheckCircle, FiClock, FiEdit2, FiFileText, FiGlobe, FiLayers, FiType, FiUploadCloud, FiX } from 'react-icons/fi';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { useFormik } from 'formik';
import RESTClient from '../../services/RESTClient';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/authContext';

const NewsForm = ({ news, onClose, onUpdate }) => {

    const [saving, setSaving] = useState(false);
    const [pageStatus, setPageStatus] = useState(false);
    const { isContentManager, isAdmin} = useAuth();

    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, touched, setErrors, setFieldValue } = useFormik({
        initialValues: news,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const payload = new FormData();
            payload.append("file", value.file);

            delete value.file;

            payload.append(
                "request",
                new Blob([JSON.stringify(value)], {
                    type: "application/json",
                })
            );

            setSaving(true);

            await RESTClient.postFormData("/cms/admin/news", payload)
                .then((response) => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch((error) => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.error("ERROR: ", error);
                })
                .finally(() => setSaving(false));
        }
    })

    const handleUpdate=async(newsId, pageStatus)=>{
        await RESTClient.patch(`/cms/admin/news/change-status?id=${newsId}&status=${pageStatus}`)
        .then(response=>{
            toast.success(response.data);
            onClose();
        })
        .catch(error=>{
            toast.error(error.response.data?.message);
            console.error("ERROR: ",error.response.data);
        })
    }

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={onClose}>
            {isContentManager &&
                <div
                    className="hero-panel hero-modal w-full max-w-3xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* HEADER */}

                    <div className="hero-header flex items-center justify-between px-5 py-5 md:px-6">

                        <div className="relative z-10">

                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FiEdit2 size={14} />
                                <span>News Details</span>
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                {values?.id ? "Edit News" : "Add News"}
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Enter your news and announcement information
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

                    {/* BODY */}

                    <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* TITLE */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiType size={15} />
                                    </span>
                                    TITLE
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={values.title}
                                    onBlur={handleBlur}
                                    onChange={handleChange}
                                    placeholder="Enter news title"
                                    className={inputClass}
                                />
                                {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
                            </div>

                            {/* CATEGORY */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiLayers size={15} />
                                    </span>
                                    CATEGORY
                                </label>

                                <input
                                    type="text"
                                    name="contentType"
                                    value={values.contentType}
                                    onChange={handleChange}
                                    placeholder="Enter category"
                                    className={inputClass}
                                />
                                {errors.contentType && <span className="text-sm text-red-400">{errors.contentType}</span>}
                            </div>

                            {/* LANGUAGE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiGlobe size={15} />
                                    </span>
                                    LANGUAGE
                                </label>

                                <select
                                    name="lang"
                                    value={values.lang}
                                    onChange={handleChange}
                                    className={`${inputClass} cursor-pointer`}
                                >
                                    <option value="">Select Language</option>
                                    <option value="hi">Hindi</option>
                                    <option value="en">English</option>
                                </select>
                                {errors.lang && <span className="text-sm text-red-400">{errors.lang}</span>}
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
                                        <option
                                            key={status.key}
                                            value={status.value}
                                        >
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                                {errors.pageStatus && <span className="text-sm text-red-400">{errors.pageStatus}</span>}
                            </div>

                            {/* PUBLISH DATE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    PUBLISH DATE
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={values.startDate}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                                {errors.startDate && <span className="text-sm text-red-400">{errors.startDate}</span>}
                            </div>

                            {/* ARCHIVE DATE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    ARCHIVE DATE
                                </label>

                                <input
                                    type="date"
                                    name="endDate"
                                    value={values.endDate}
                                    onChange={handleChange}
                                    className={inputClass}
                                />
                                {errors.endDate && <span className="text-sm text-red-400">{errors.endDate}</span>}
                            </div>

                            {/* DESCRIPTION */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiFileText size={15} />
                                    </span>
                                    DESCRIPTION
                                </label>

                                <textarea
                                    rows={4}
                                    name="description"
                                    value={values.description}
                                    onChange={handleChange}
                                    placeholder="Write news description..."
                                    className={`${inputClass} resize-none`}
                                />
                                {errors.description && <span className="text-sm text-red-400">{errors.description}</span>}
                            </div>

                            {/* FILE */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiUploadCloud size={15} />
                                    </span>
                                    UPLOAD DOCUMENT
                                </label>

                                <label className="hero-upload flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-5 py-7 text-center">

                                    <div className="upload-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#17365d]">
                                        <FiUploadCloud />
                                    </div>

                                    <p className="mt-4 text-sm font-bold text-slate-700">
                                        {values.file
                                            ? values.file.name
                                            : "Click to upload document"}
                                    </p>

                                    <p className="mt-1.5 text-xs text-slate-400">
                                        Select a document to upload
                                    </p>

                                    <input
                                        type="file"
                                        onChange={(e) => setFieldValue("file", e.target.files[0])}
                                        className="hidden"
                                    />
                                    {errors.file && <span className="text-sm text-red-400">{errors.file}</span>}
                                </label>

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
                                            onClick={() => setFieldValue("file", null)}
                                            className="ml-2 rounded-lg p-1.5 text-red-500 transition hover:bg-red-100"
                                        >
                                            <FiX size={17} />
                                        </button>

                                    </div>
                                )}

                            </div>

                        </div>

                        {/* BUTTONS */}

                        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                            <button
                                type="button"
                                onClick={onClose}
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
                                    : values?.id
                                        ? "Update News"
                                        : "Publish News"
                                }

                                {!saving && <FiArrowUpRight size={16} />}
                            </button>

                        </div>

                    </div>
                </div>
            }

            {isAdmin &&
                <div
                    className="hero-panel hero-modal w-full max-w-3xl overflow-hidden"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* HEADER */}

                    <div className="hero-header flex items-center justify-between px-5 py-5 md:px-6">

                        <div className="relative z-10">
                            <div className="mb-1 flex items-center gap-2
                                                        text-xs font-medium text-blue-100">
                                <FiCheckCircle size={15} />
                                ADMIN REVIEW
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                News Details
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Review News information and update its status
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

                    {/* BODY */}

                    <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* TITLE */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiType size={15} />
                                    </span>
                                    TITLE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {news.title || "N/A"}
                                </div>
                            </div>

                            {/* CATEGORY */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiLayers size={15} />
                                    </span>
                                    CATEGORY
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {news.category || "N/A"}
                                </div>
                            </div>

                            {/* LANGUAGE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiGlobe size={15} />
                                    </span>
                                    LANGUAGE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {news.lang === "hi"
                                        ? "Hindi"
                                        : news.lang === "en"
                                            ? "English"
                                            : news.lang || "N/A"}
                                </div>
                            </div>

                            {/* PUBLISH DATE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    PUBLISH DATE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {news.startDate || "N/A"}
                                </div>
                            </div>

                            {/* ARCHIVE DATE */}

                            <div>

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    ARCHIVE DATE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {news.endDate || "N/A"}
                                </div>
                            </div>

                            {/* DESCRIPTION */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiFileText size={15} />
                                    </span>
                                    DESCRIPTION
                                </label>

                                <div className="min-h-24 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                                    {news.description || "No description available"}
                                </div>
                            </div>

                            {/* FILE */}

                            <div className="md:col-span-2">

                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiUploadCloud size={15} />
                                    </span>
                                    UPLOAD DOCUMENT URL
                                </label>

                                {values.imageUrl ? (
                                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                                        {news.imageUrl}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-400">
                                        Document not available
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

                            <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(news.pageStatus)}`}>
                                {news.pageStatus || "N/A"}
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

                                {pageStatusOptions.map((status) => (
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

                        {/* BUTTONS */}

                        <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                            <button
                                type="button"
                                onClick={onClose}
                                className="hero-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                            >
                                Reset
                            </button>

                            <button
                                type="button"
                                onClick={()=>handleUpdate(news.id, pageStatus)}
                                disabled={saving}
                                className="hero-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-60"
                            >
                                <FiCheckCircle size={17} />

                                {saving
                                    ? "Saving..."
                                    : values?.id
                                        ? "Update News"
                                        : "Publish News"
                                }

                                {!saving && <FiArrowUpRight size={16} />}
                            </button>

                        </div>

                    </div>
                </div>
            }
        </div>
    )
}

export default NewsForm