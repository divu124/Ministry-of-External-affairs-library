
import { useEffect, useState } from "react";
import {
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
} from "react-icons/fa";
import { toast } from "react-toastify";
import { config } from "../../constants";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";
import { pageStatusList } from "../../utils/constants";
import { useFormik } from "formik";

const BASE_URL = config.API_BASE_URL.replace(/\/api$/, "/");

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

const Gallery = () => {
    const [galleryData, setGalleryData] = useState({});
    const [file, setFile] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [isCustomScheme, setIsCustomScheme] = useState(false);
    const [customScheme, setCustomScheme] = useState("");
    const [gallary, setGallery] = useState({
        id: null,
        title: "",
        description: "",
        scheme: "",
        contentType: "IMAGE",
        pageStatus: "LIVE",
        imageUrl: "",
    })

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
                    setShowModal(false);
                    setFile(null);
                    fetchGallery();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.log("ERROR: ", error);
                });
        }
    })
    useEffect(() => {
        fetchGallery();
    }, []);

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

    const fetchGallery = async () => {
        await RESTClient.get("/cms/admin/images")
            .then(response => setGalleryData(response.data))
            .catch(error => console.log("ERROR: ", error));
    };

    const existingSchemes = Object.keys(galleryData).filter((s) => s && s !== "");

    const handleAddNew = () => {
        const defaultScheme = existingSchemes.length > 0 ? existingSchemes[0] : "";
        setIsCustomScheme(existingSchemes.length === 0);
        setCustomScheme("");
        setShowModal(true);
        setGallery({
            id: null,
            title: "",
            description: "",
            scheme: defaultScheme,
            contentType: "IMAGE",
            pageStatus: "LIVE",
            imageUrl: "",
        });

        setFile(null);
    };

    // ================= EDIT =================

    const handleEdit = (item) => {
        const schemeExists = existingSchemes.includes(item.scheme);
        setIsCustomScheme(!schemeExists && !!item.scheme);
        setCustomScheme(!schemeExists ? item.scheme : "");
        setGallery(item);
        setShowModal(true);
        setFile(null);
    };

    const handleDelete = async (imageId) => {
        await RESTClient.patch("cms/admin/image/delete?imageId=" + imageId)
            .then(response => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchGallery();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div className="gallery-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">
            <style>{`
                @keyframes galleryEnter {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes galleryModalEnter {
                    from {
                        opacity: 0;
                        transform: scale(.96) translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                .gallery-enter {
                    animation: galleryEnter .45s ease both;
                }

                .gallery-panel {
                    border: 1px solid #e8edf5;
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
                    transition: box-shadow .3s ease;
                }

                .gallery-panel:hover {
                    box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
                }

                .gallery-card {
                    border: 1px solid #e9edf4;
                    border-radius: 16px;
                    transition: all .3s ease;
                }

                .gallery-card:hover {
                    transform: translateY(-4px);
                    border-color: #c4d5eb;
                    box-shadow: 0 12px 25px rgba(23, 54, 93, .09);
                }

                .gallery-card-image img {
                    transition: transform .55s ease;
                }

                .gallery-card:hover .gallery-card-image img {
                    transform: scale(1.07);
                }

                .gallery-btn {
                    transition: all .25s ease;
                }

                .gallery-btn:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.06);
                }

                .gallery-header {
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                    position: relative;
                    overflow: hidden;
                }

                .gallery-header::after {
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

                .gallery-upload {
                    transition: all .3s ease;
                }

                .gallery-upload:hover {
                    background: #f0f6ff;
                    border-color: #315e98;
                    transform: translateY(-2px);
                }

                .gallery-upload:hover .upload-icon {
                    transform: translateY(-4px);
                    background: #17365d;
                    color: white;
                }

                .upload-icon {
                    transition: all .3s ease;
                }

                .gallery-modal {
                    animation: galleryModalEnter .25s ease both;
                }

                @media (prefers-reduced-motion: reduce) {
                    .gallery-enter,
                    .gallery-modal {
                        animation: none;
                    }

                    .gallery-card,
                    .gallery-btn,
                    .gallery-upload {
                        transition: none;
                    }
                }
            `}</style>

            <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">

                {/* GALLERY LIST */}

                <div className="gallery-panel gallery-enter overflow-hidden xl:col-span-12">

                    {/* HEADER */}

                    <div className="gallery-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <span className="text-sm">▦</span>
                                <span>Homepage Content</span>
                            </div>

                            <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                                Gallery Management
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Manage all gallery images section and subsection wise
                            </p>
                        </div>

                        <button
                            onClick={handleAddNew}
                            className="gallery-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"
                        >
                            <FaPlus />
                            Add Gallery
                        </button>
                    </div>

                    {/* GALLERY CONTENT */}

                    <div className="p-4 md:p-5">

                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h3 className="text-base font-bold text-slate-800">
                                    All Gallery Images
                                </h3>
                                <p className="mt-1 text-xs text-slate-400">
                                    Browse and manage your gallery content
                                </p>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                                <span className="h-2 w-2 rounded-full bg-blue-600" />
                                <span className="text-xs font-bold text-blue-800">
                                    {Object.values(galleryData).reduce(
                                        (total, items) => total + items.length,
                                        0
                                    )} Items
                                </span>
                            </div>
                        </div>

                        {Object.keys(galleryData).length === 0 && (
                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 py-16 text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-300">
                                    <FaPlus />
                                </div>

                                <h3 className="mt-4 font-bold text-slate-700">
                                    No Gallery Items Found
                                </h3>

                                <p className="mt-1 text-sm text-slate-400">
                                    Add a new gallery item to get started.
                                </p>
                            </div>
                        )}

                        {/* SCHEME SECTIONS */}

                        <div className="space-y-6">
                            {Object.entries(galleryData).map(([schemeName, items]) => (
                                <div
                                    key={schemeName}
                                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                                >
                                    <div className="flex items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/80 px-4 py-4 md:px-5">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg text-[#17365d]">
                                                ▦
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="truncate text-base font-bold text-slate-800">
                                                    {schemeName}
                                                </h3>
                                                <p className="mt-0.5 text-[11px] text-slate-400">
                                                    Gallery Section
                                                </p>
                                            </div>
                                        </div>

                                        <span className="shrink-0 rounded-lg border border-blue-100 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-800">
                                            {items.length} Items
                                        </span>
                                    </div>

                                    {/* GALLERY CARDS */}

                                    <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 xl:grid-cols-3">
                                        {items.map((item, index) => (
                                            <div
                                                key={item.id || item.imageUrl || index}
                                                className="gallery-card flex h-full flex-col overflow-hidden bg-white"
                                            >
                                                {/* IMAGE */}

                                                <div className="gallery-card-image relative h-[220px] w-full overflow-hidden bg-slate-100">
                                                    <ImageRenderer
                                                        imageUrl={item.imageUrl}
                                                        alt={item.title}
                                                    />

                                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/50 to-transparent px-3 pb-3 pt-8">
                                                        <span className="text-[11px] font-bold text-white">
                                                            IMAGE {index + 1}
                                                        </span>
                                                    </div>

                                                    <span
                                                        className={`absolute right-3 top-3 rounded-lg px-2.5 py-1 text-[10px] font-bold shadow-sm ${item.pageStatus === "LIVE"
                                                            ? "bg-emerald-50 text-emerald-700"
                                                            : "bg-amber-50 text-amber-700"
                                                            }`}
                                                    >
                                                        {item.pageStatus || "DRAFT"}
                                                    </span>
                                                </div>

                                                {/* CONTENT */}

                                                <div className="flex flex-1 flex-col p-4">
                                                    <h5 className="line-clamp-1 text-[15px] font-bold text-slate-800">
                                                        {item.title}
                                                    </h5>

                                                    <p className="mt-2 min-h-[40px] line-clamp-2 text-[13px] leading-5 text-slate-500">
                                                        {item.description || "No description available"}
                                                    </p>

                                                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
                                                        <span className="text-[11px] font-medium text-slate-400">
                                                            Gallery Actions
                                                        </span>

                                                        <div className="flex gap-2">
                                                            {/* VIEW */}

                                                            <a
                                                                href={getImageUrl(item.imageUrl)}
                                                                target="_blank"
                                                                rel="noreferrer"
                                                                title="View Image"
                                                                className="gallery-btn flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
                                                            >
                                                                <FaEye />
                                                            </a>

                                                            {/* EDIT */}

                                                            <button
                                                                onClick={() => handleEdit(item)}
                                                                title="Edit"
                                                                className="gallery-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                                                            >
                                                                <FaEdit />
                                                            </button>

                                                            {/* DELETE */}

                                                            <button
                                                                onClick={() => {
                                                                    setDeleteId(item.id);
                                                                    setShowDeleteModal(true);
                                                                }}
                                                                title="Delete"
                                                                className="gallery-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                                                            >
                                                                <FaTrash />
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* ADD / EDIT MODAL */}

            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">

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
                                onClick={()=>{
                                    handleReset();
                                    setShowModal(false);
                                }}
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
                                    onClick={()=>{
                                        handleReset();
                                        setShowModal(false);
                                    }}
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
                </div>
            )}

            {/* DELETE MODAL */}

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
                    <div className="gallery-modal w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500">
                            <FaTrash />
                        </div>

                        <h3 className="mt-5 text-center text-xl font-bold text-slate-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to delete this gallery item?
                        </p>

                        <div className="mt-7 flex gap-3">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="gallery-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="gallery-btn flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-600 hover:shadow-lg"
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

export default Gallery;
