import React, { useState } from 'react'
import { toast } from 'react-toastify';
import RESTClient from '../../services/RESTClient';
import { useFormik } from 'formik';
import { FaEdit, FaPlus } from 'react-icons/fa';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { FiCheckCircle, FiClock } from 'react-icons/fi';
import { useAuth } from '../../context/authContext';

const GalleryForm = ({ gallary, onClose, existingSchemes }) => {

    const [isCustomScheme, setIsCustomScheme] = useState(false);
    const [customScheme, setCustomScheme] = useState("");
    const [pageStatus, setPageStatus] = useState("");
    const [file, setFile] = useState(null);
    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors, touched, setFieldValue } = useFormik({
        initialValues: gallary,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const finalScheme = (isCustomScheme ? customScheme : value.scheme)?.trim();
            const formData = new FormData();
            const payload = {
                ...value,
                scheme: finalScheme
            };

            formData.append("request", new Blob([JSON.stringify(payload)], { type: "application/json" }));

            if (file) {
                formData.append("file", file);
            }

            await RESTClient.postFormData("/cms/admin/image", formData)
                .then(response => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.log("ERROR: ", error);
                });
        }
    })

    const preventSpecialCharacters = (e) => {
        if (
            !/^[a-zA-Z0-9\s()_-]$/.test(e.key) &&
            ![
                "Backspace",
                "Delete",
                "ArrowLeft",
                "ArrowRight",
                "ArrowUp",
                "ArrowDown",
                "Tab",
                "Enter",
            ].includes(e.key)
        ) {
            e.preventDefault();
        }
    };

    const getImageUrl = (url) => {
        if (!url) return "https://via.placeholder.com/400x300?text=No+Image";
        if (/^(https?:|blob:|data:)/.test(url)) {
            return url;
        }

        let cleanUrl = url;
        if (cleanUrl.startsWith("/gallery")) {
            cleanUrl = `/uploads${cleanUrl}`;
        } else if (cleanUrl.startsWith("gallery")) {
            cleanUrl = `uploads/${cleanUrl}`;
        }

        const finalPath = cleanUrl.startsWith("/") ? cleanUrl.substring(1) : cleanUrl;
        return `${BASE_URL}${finalPath}`;
    };

        const handleUpdate=async(imageId, pageStatus)=>{
            await RESTClient.patch(`/cms/admin/image/change-status?imageId=${imageId}&status=${pageStatus}`)
            .then(response=>{
                toast.success(response.data);
                onClose();
            })
            .catch(error=>{
                toast.error(error.response.data?.message);
                console.error("ERROR: ",error.response.data);
            })
        }

    const { isContentManager, isAdmin} = useAuth();

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
            {isContentManager &&
                <div className="gallery-panel gallery-modal w-full max-w-4xl overflow-hidden">

                    {/* HEADER */}

                    <div className="gallery-header flex items-center justify-between px-5 py-5 md:px-6">
                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FaEdit />
                                <span>Gallery Details</span>
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                {values?.id ? "Edit Gallery" : "Add Gallery"}
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Configure scheme and gallery details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            title="Close form"
                            className="gallery-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                        >
                            <span className="text-2xl">×</span>
                        </button>
                    </div>

                    {/* BODY */}

                    <div className="max-h-[75vh] overflow-y-auto p-5 md:p-6">

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* TITLE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        T
                                    </span>
                                    TITLE
                                    <span className="text-red-500">*</span>
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={values.title}
                                    onKeyDown={preventSpecialCharacters}
                                    onChange={handleChange}
                                    placeholder="Enter gallery title"
                                    className={inputClass}
                                />
                                {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
                            </div>

                            {/* TYPE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ▣
                                    </span>
                                    CONTENT TYPE
                                </label>

                                <select
                                    name="contentType"
                                    value={values.contentType}
                                    onChange={handleChange}
                                    className={`${inputClass} cursor-pointer`}
                                >
                                    <option value="IMAGE">IMAGE</option>
                                    <option value="VIDEO">VIDEO</option>
                                </select>
                                {errors.contentType && <span className="text-sm text-red-400">{errors.contentType}</span>}
                            </div>

                            {/* MAIN SECTION / SCHEME */}

                            {values.contentType === "IMAGE" && (
                                <div>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                            ▦
                                        </span>
                                        SECTION / SCHEME
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <select
                                        value={isCustomScheme ? "__OTHER__" : values.scheme}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            if (val === "__OTHER__") {
                                                setIsCustomScheme(true);
                                            } else {
                                                setIsCustomScheme(false);
                                                setCustomScheme("");
                                                const subList = val && galleryData[val] ? Object.keys(galleryData[val]).filter((s) => s && s !== "") : [];
                                                setGallery({
                                                    ...gallary,
                                                    scheme: val,
                                                    subSection: subList.length > 0 ? subList[0] : "",
                                                });
                                            }
                                        }}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="">Select Section</option>
                                        {existingSchemes.map((scheme) => (
                                            <option key={scheme} value={scheme}>
                                                {scheme}
                                            </option>
                                        ))}
                                        <option value="__OTHER__">+ Other (Add New Section)</option>
                                    </select>

                                    {isCustomScheme && (
                                        <input
                                            type="text"
                                            value={customScheme}
                                            onKeyDown={preventSpecialCharacters}
                                            onChange={(e) => setCustomScheme(e.target.value)}
                                            placeholder="Enter new section name"
                                            className={`${inputClass} mt-3 border-blue-200 bg-blue-50/40`}
                                            autoFocus
                                        />
                                    )}
                                    {errors.scheme && <span className="text-sm text-red-400">{errors.scheme}</span>}
                                </div>
                            )}

                            {/* STATUS */}

                            <div className={values.contentType === "VIDEO" ? "md:col-span-2" : ""}>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ✓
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

                            {/* DESCRIPTION */}

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ≡
                                    </span>
                                    DESCRIPTION
                                </label>

                                <textarea
                                    rows="4"
                                    name="description"
                                    value={values.description}
                                    onChange={handleChange}
                                    placeholder="Enter description or video link"
                                    className={`${inputClass} resize-none`}
                                />
                                {errors.description && <span className="text-sm text-red-400">{errors.description}</span>}
                            </div>

                            {/* FILE UPLOAD */}

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ↑
                                    </span>
                                    UPLOAD FILE
                                </label>

                                <label className="gallery-upload flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-5 py-7 text-center">
                                    <div className="upload-icon flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#17365d]">
                                        <FaPlus />
                                    </div>

                                    <p className="mt-4 text-sm font-bold text-slate-700">
                                        {file ? file.name : "Click to upload file"}
                                    </p>

                                    <p className="mt-1.5 text-xs text-slate-400">
                                        JPG, JPEG, PNG or MP4 · Maximum 125 MB
                                    </p>

                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png,.mp4"
                                        className="hidden"
                                        onChange={(e) => {
                                            const selectedFile = e.target.files[0];
                                            if (!selectedFile) return;

                                            const allowedExtensions = [".jpg", ".jpeg", ".png", ".mp4"];
                                            const fileName = selectedFile.name.toLowerCase();
                                            const hasValidExtension = allowedExtensions.some((ext) => fileName.endsWith(ext));
                                            const maxSize = 5 * 1024 * 1024; // 5 MB

                                            if (!hasValidExtension) {
                                                toast.error("Only JPG, JPEG, PNG and MP4 files are allowed");
                                                e.target.value = "";
                                                return;
                                            }

                                            if (selectedFile.size > maxSize) {
                                                toast.error("File size should be less than 5 MB");
                                                e.target.value = "";
                                                return;
                                            }

                                            setFile(selectedFile);
                                        }}
                                    />
                                    {errors.file && <span className="text-sm text-red-400">{errors.file}</span>}
                                </label>
                            </div>

                            {/* PREVIEW */}

                            {(file || values.fileUrl) && (
                                <div className="md:col-span-2">
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                            ▣
                                        </span>
                                        FILE PREVIEW
                                    </label>

                                    <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                        {values.contentType === "VIDEO" || (file && file.type.startsWith("video/")) ? (
                                            <video
                                                controls
                                                className="h-[350px] w-full rounded-xl object-cover"
                                                src={file ? URL.createObjectURL(file) : getImageUrl(values.imageUrl)}
                                            />
                                        ) : (
                                            <img
                                                src={file ? URL.createObjectURL(file) : getImageUrl(values.imageUrl)}
                                                alt="preview"
                                                className="max-h-[350px] w-full rounded-xl object-contain"
                                            />
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* BUTTONS */}

                        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                            <button
                                onClick={onClose}
                                className="gallery-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                className="gallery-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                            >
                                <span>✓</span>
                                {values?.id ? "Update Gallery" : "Save Gallery"}
                            </button>
                        </div>
                    </div>
                </div>
            }
            {isAdmin &&
                <div className="gallery-panel gallery-modal w-full max-w-4xl overflow-hidden">

                    {/* HEADER */}

                    <div className="gallery-header flex items-center justify-between px-5 py-5 md:px-6">
                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FaEdit />
                                <span>Gallery Details</span>
                            </div>

                            <h2 className="text-xl font-bold text-white">
                                {values?.id ? "Edit Gallery" : "Add Gallery"}
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Configure scheme and gallery details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            title="Close form"
                            className="gallery-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                        >
                            <span className="text-2xl">×</span>
                        </button>
                    </div>

                    {/* BODY */}

                    <div className="max-h-[75vh] overflow-y-auto p-5 md:p-6">

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                            {/* TITLE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        T
                                    </span>
                                    TITLE
                                    <span className="text-red-500">*</span>
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {gallary.title || "N/A"}
                                </div>
                            </div>

                            {/* TYPE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ▣
                                    </span>
                                    CONTENT TYPE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {gallary.title || "N/A"}
                                </div>
                            </div>

                            {/* MAIN SECTION / SCHEME */}

                            {values.contentType === "IMAGE" && (
                                <div>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                            ▦
                                        </span>
                                        SECTION / SCHEME
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {gallary.scheme || "N/A"}
                                    </div>
                                </div>
                            )}

                            {/* STATUS */}

                            <div className={values.contentType === "VIDEO" ? "md:col-span-2" : ""}>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ✓
                                    </span>
                                    STATUS
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {gallary.pageStatus || "N/A"}
                                </div>
                            </div>

                            {/* DESCRIPTION */}

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ≡
                                    </span>
                                    DESCRIPTION
                                </label>

                                <div className="min-h-24 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                                    {gallary.description || "No description available"}
                                </div>
                            </div>

                            {/* FILE UPLOAD */}

                            <div className="md:col-span-2">
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                        ↑
                                    </span>
                                    UPLOAD FILE
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {gallary.imageUrl || "N/A"}
                                </div>
                            </div>
                            {/* CURRENT STATUS */}
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-600">
                                    <FiClock />
                                    CURRENT STATUS
                                </label>

                                <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(gallary.pageStatus)}`}>
                                    {gallary.pageStatus || "N/A"}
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

                        <div className="mt-6 flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                            <button
                                onClick={onClose}
                                className="gallery-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={()=>handleUpdate(gallary.id, pageStatus)}
                                className="gallery-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                            >
                                <span>✓</span>
                                {values?.id ? "Update Gallery" : "Save Gallery"}
                            </button>
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default GalleryForm