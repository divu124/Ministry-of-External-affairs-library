
import { useEffect, useState } from "react";
import {
    FaEye,
    FaEdit,
    FaTrash,
    FaPlus,
} from "react-icons/fa";
import { toast } from "react-toastify";
import adminAPI from "../../api/AdminAPI";
import { config } from "../../constants";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";
import { pageStatusList } from "../../utils/constants";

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
    const [selectedItem, setSelectedItem] = useState(null);
    const [file, setFile] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [isCustomScheme, setIsCustomScheme] = useState(false);
    const [customScheme, setCustomScheme] = useState("");
    const [isCustomSubSection, setIsCustomSubSection] = useState(false);
    const [customSubSection, setCustomSubSection] = useState("");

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
        // try {
        //    const res = await adminAPI.getGalleryImages();
        //    const grouped = (res || []).reduce((acc, item) => {
        //         const scheme = item.scheme || "";
        //         const subSection = item.subSection || "";

        //         if (!acc[scheme]) {
        //             acc[scheme] = {};
        //         }
        //         if (!acc[scheme][subSection]) {
        //             acc[scheme][subSection] = [];
        //         }

        //         acc[scheme][subSection].push({
        //             id: item.id,
        //             title: item.title || "",
        //             description: item.description || "",
        //             scheme: item.scheme || "",
        //             subSection: item.subSection || "",
        //             type: item.type || "IMAGE",
        //             status: item.status || "LIVE",
        //             imageUrl: item.fileUrl || "",
        //         });

        //         return acc;
        //     }, {});

        //     setGalleryData(grouped);
        // } catch (err) {
        //     toast.error("Failed to load gallery data");
        // }
    };

    const existingSchemes = Object.keys(galleryData).filter((s) => s && s !== "");
    const currentScheme = isCustomScheme ? customScheme : selectedItem?.scheme;
    const existingSubSections =
        currentScheme && galleryData[currentScheme]
            ? Object.keys(galleryData[currentScheme]).filter((sub) => sub && sub !== "")
            : [];

    const handleAddNew = () => {
        const defaultScheme = existingSchemes.length > 0 ? existingSchemes[0] : "";
        const defaultSubs = defaultScheme && galleryData[defaultScheme]
            ? Object.keys(galleryData[defaultScheme]).filter((s) => s && s !== "")
            : [];

        setIsCustomScheme(existingSchemes.length === 0);
        setCustomScheme("");
        setIsCustomSubSection(defaultSubs.length === 0);
        setCustomSubSection("");

        setSelectedItem({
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

        const subList = item.scheme && galleryData[item.scheme]
            ? Object.keys(galleryData[item.scheme]).filter((s) => s && s !== "")
            : [];
        const subExists = subList.includes(item.subSection);
        setIsCustomSubSection(!subExists && !!item.subSection);
        setCustomSubSection(!subExists ? item.subSection : "");

        setSelectedItem({
            ...item,
            scheme: item.scheme || "",
            contentType: item.contentType || "IMAGE",
        });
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

    const handleSave = async () => {
        try {
            if (!selectedItem.title?.trim()) {
                toast.error("Title is required");
                return;
            }

            const finalScheme = (isCustomScheme ? customScheme : selectedItem.scheme)?.trim();

            if (selectedItem.type === "IMAGE") {
                if (!finalScheme) {
                    toast.error("Section / Scheme is required");
                    return;
                }
            }

            if (!file && !selectedItem.id && selectedItem.type === "IMAGE") {
                toast.error("Please select an image file");
                return;
            }

            const formData = new FormData();
            const payload = {
                id: selectedItem.id,
                title: selectedItem.title,
                description: selectedItem.description,
                scheme: finalScheme,
                contentType: selectedItem.contentType,
                pageStatus: selectedItem.pageStatus,
            };
            formData.append("request", new Blob([JSON.stringify(payload)], { type: "application/json" }));
            if (file) {
                formData.append("file", file);
            }

            await RESTClient.postFormData("/cms/admin/image", formData)
                .then(response => toast.success(response.data))
                .catch(error => console.log("ERROR: ", error));
            setSelectedItem(null);
            setFile(null);
            fetchGallery();
        } catch (err) {
            toast.error(err?.response?.data?.message || "Internal Server Error");
        }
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
                                                        className={`absolute right-3 top-3 rounded-lg px-2.5 py-1 text-[10px] font-bold shadow-sm ${
                                                            item.pageStatus === "LIVE"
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

            {selectedItem && (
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
                                    {selectedItem?.id ? "Edit Gallery" : "Add Gallery"}
                                </h2>

                                <p className="mt-1.5 text-xs text-blue-100/80">
                                    Configure scheme and gallery details
                                </p>
                            </div>

                            <button
                                onClick={() => setSelectedItem(null)}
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
                                        value={selectedItem.title}
                                        onKeyDown={preventSpecialCharacters}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, title: e.target.value })}
                                        placeholder="Enter gallery title"
                                        className={inputClass}
                                    />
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
                                        value={selectedItem.type}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, contentType: e.target.value })}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="IMAGE">IMAGE</option>
                                        <option value="VIDEO">VIDEO</option>
                                    </select>
                                </div>

                                {/* MAIN SECTION / SCHEME */}

                                {selectedItem.contentType === "IMAGE" && (
                                    <div>
                                        <label className={labelClass}>
                                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                                ▦
                                            </span>
                                            SECTION / SCHEME
                                            <span className="text-red-500">*</span>
                                        </label>

                                        <select
                                            value={isCustomScheme ? "__OTHER__" : selectedItem.scheme}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (val === "__OTHER__") {
                                                    setIsCustomScheme(true);
                                                    setIsCustomSubSection(true);
                                                    setSelectedItem({ ...selectedItem, scheme: "", subSection: "" });
                                                } else {
                                                    setIsCustomScheme(false);
                                                    setCustomScheme("");
                                                    const subList = val && galleryData[val] ? Object.keys(galleryData[val]).filter((s) => s && s !== "") : [];
                                                    setIsCustomSubSection(subList.length === 0);
                                                    setSelectedItem({
                                                        ...selectedItem,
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
                                    </div>
                                )}

                                {/* SUB SECTION DROPDOWN + OTHER (MANDATORY) */}
                                {/* {selectedItem.contentType === "IMAGE" && (
                                    <div>
                                        <label className="block mb-2 text-sm font-semibold text-gray-700">Sub Section *</label>
                                        <select
                                            value={isCustomSubSection ? "__OTHER__" : selectedItem.subSection}
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                if (val === "__OTHER__") {
                                                    setIsCustomSubSection(true);
                                                    setSelectedItem({ ...selectedItem, subSection: "" });
                                                } else {
                                                    setIsCustomSubSection(false);
                                                    setCustomSubSection("");
                                                    setSelectedItem({ ...selectedItem, subSection: val });
                                                }
                                            }}
                                            className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                        >
                                            <option value="">Select Sub Section</option>
                                            {existingSubSections.map((sub) => (
                                                <option key={sub} value={sub}>
                                                    {sub}
                                                </option>
                                            ))}
                                            <option value="__OTHER__">+ Other (Add New SubSection)</option>
                                        </select>

                                        {isCustomSubSection && (
                                            <input
                                                type="text"
                                                value={customSubSection}
                                                onKeyDown={preventSpecialCharacters}
                                                onChange={(e) => setCustomSubSection(e.target.value)}
                                                placeholder="Enter new subsection name"
                                                className="w-full px-4 py-2.5 mt-2 transition border border-orange-300 outline-none rounded-2xl bg-orange-50/40 focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                                autoFocus
                                            />
                                        )}
                                    </div>
                                )} */}

                                {/* STATUS */}

                                <div className={selectedItem.contentType === "VIDEO" ? "md:col-span-2" : ""}>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                            ✓
                                        </span>
                                        STATUS
                                    </label>

                                    <select
                                        value={selectedItem.pageStatus}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, pageStatus: e.target.value })}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        {pageStatusList.map((status) => (
                                            <option key={status.key} value={status.value}>
                                                {status.value}
                                            </option>
                                        ))}
                                    </select>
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
                                        value={selectedItem.description}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, description: e.target.value })}
                                        placeholder="Enter description or video link"
                                        className={`${inputClass} resize-none`}
                                    />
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
                                                const maxSize = 125 * 1024 * 1024; // 125 MB

                                                if (!hasValidExtension) {
                                                    toast.error("Only JPG, JPEG, PNG and MP4 files are allowed");
                                                    e.target.value = "";
                                                    return;
                                                }

                                                if (selectedFile.size > maxSize) {
                                                    toast.error("File size should be less than 125 MB");
                                                    e.target.value = "";
                                                    return;
                                                }

                                                setFile(selectedFile);
                                            }}
                                        />
                                    </label>
                                </div>

                                {/* PREVIEW */}

                                {(file || selectedItem.fileUrl) && (
                                    <div className="md:col-span-2">
                                        <label className={labelClass}>
                                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-[#17365d]">
                                                ▣
                                            </span>
                                            FILE PREVIEW
                                        </label>

                                        <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                                            {selectedItem.contentType === "VIDEO" || (file && file.type.startsWith("video/")) ? (
                                                <video
                                                    controls
                                                    className="h-[350px] w-full rounded-xl object-cover"
                                                    src={file ? URL.createObjectURL(file) : getImageUrl(selectedItem.imageUrl)}
                                                />
                                            ) : (
                                                <img
                                                    src={file ? URL.createObjectURL(file) : getImageUrl(selectedItem.imageUrl)}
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
                                    onClick={() => setSelectedItem(null)}
                                    className="gallery-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSave}
                                    className="gallery-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                                >
                                    <span>✓</span>
                                    {selectedItem?.id ? "Update Gallery" : "Save Gallery"}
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

            {/* TOAST */}
            {/* {showToast && (
                <div className="fixed px-4 py-2 text-white bg-orange-500 shadow-lg top-5 right-5 rounded-xl">
                    {toastMsg}
                </div>
            )} */}
        </div>
    );
};

export default Gallery;
