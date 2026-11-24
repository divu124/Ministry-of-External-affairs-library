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

    return (
        <div className="bg-[#eef2f7]">
            <div className="overflow-hidden bg-white border shadow-sm border-slate-200">
                <div className="flex flex-col gap-3 px-4 py-3 bg-orange-500 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-3xl font-bold text-white capitalize">Gallery</h2>
                        <p className="mt-1 text-sm text-orange-100">
                            Manage all gallery images section and subsection wise
                        </p>
                    </div>

                    <button
                        onClick={handleAddNew}
                        className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-orange-600 transition-all bg-white shadow-md rounded-2xl hover:bg-orange-50"
                    >
                        <FaPlus />
                        Add Gallery
                    </button>
                </div>

                {/* SCHEME SECTIONS */}
                <div className="p-4 space-y-10">
                    {Object.keys(galleryData).length === 0 && (
                        <div className="py-8 text-center text-slate-400">
                            No gallery items found. Click &quot;Add Gallery&quot; to create one.
                        </div>
                    )}

                    {Object.entries(galleryData).map(([schemeName, items]) => (
                        <div
                            key={schemeName}
                            className="p-4 bg-slate-50 border border-slate-200 rounded-3xl shadow-sm"
                        >

                            <div className="flex items-center justify-between pb-2 mb-4 border-b border-slate-200">
                                <h3 className="text-xl font-bold text-orange-600">
                                    📁 {schemeName}
                                </h3>

                                <span className="px-3 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-600">
                                    {items.length} Items
                                </span>
                            </div>

                            {/* GALLERY CARDS */}
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                                {items.map((item, index) => (
                                    <div
                                        key={item.id || item.imageUrl || index}
                                        className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-white border shadow-sm border-slate-200 rounded-2xl hover:-translate-y-1 hover:shadow-lg"
                                    >

                                        {/* IMAGE */}
                                        <div className="relative w-full h-[220px] overflow-hidden bg-slate-100">

                                            {/* <img
                                                src={getImageUrl(item.imageUrl)}
                                                alt={item.title}
                                                className="object-cover w-full h-full"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src =
                                                        "https://via.placeholder.com/400x300?text=No+Image";
                                                }}
                                            /> */}
                                            <ImageRenderer imageUrl={item.imageUrl} alt={item.title} />

                                            <div className="absolute top-3 right-3 px-3 py-1 text-[11px] font-semibold text-white uppercase rounded-full bg-emerald-600 shadow">
                                                {item.pageStatus}
                                            </div>

                                        </div>

                                        {/* CONTENT */}
                                        <div className="flex flex-col flex-1 p-4">

                                            <h5 className="text-base font-bold text-slate-800 line-clamp-1">
                                                {item.title}
                                            </h5>

                                            <p className="mt-2 text-xs leading-5 text-slate-500 min-h-[40px] line-clamp-2">
                                                {item.description || "No description available"}
                                            </p>

                                            <div className="flex items-center gap-3 pt-4 mt-auto border-t border-slate-100">

                                                {/* VIEW */}
                                                <a
                                                    href={getImageUrl(item.imageUrl)}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    title="View Image"
                                                    className="flex items-center justify-center text-blue-600 transition-all bg-blue-50 w-9 h-9 rounded-xl hover:bg-blue-600 hover:text-white"
                                                >
                                                    <FaEye />
                                                </a>

                                                {/* EDIT */}
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    title="Edit"
                                                    className="flex items-center justify-center text-amber-600 transition-all bg-amber-50 w-9 h-9 rounded-xl hover:bg-amber-600 hover:text-white"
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
                                                    className="flex items-center justify-center text-red-600 transition-all bg-red-50 w-9 h-9 rounded-xl hover:bg-red-600 hover:text-white"
                                                >
                                                    <FaTrash />
                                                </button>

                                            </div>
                                        </div>

                                    </div>
                                ))}

                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ================= MODAL ================= */}
            {selectedItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-4xl overflow-hidden bg-white shadow-2xl rounded-[32px] animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-orange-500 to-orange-600">

                            <div>
                                <h3 className="text-3xl font-bold text-white">
                                    {selectedItem?.id
                                        ? "Edit Gallery"
                                        : "Add Gallery"}
                                </h3>
                                <p className="mt-1 text-sm text-orange-100">Configure scheme and subsection details</p>
                            </div>

                            <button
                                onClick={() =>
                                    setSelectedItem(null)
                                }
                                className="flex items-center justify-center text-2xl text-white transition-all rounded-full w-11 h-11 hover:bg-white/20"
                            >
                                ×
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="max-h-[75vh] overflow-y-auto px-5 py-4 bg-white">

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* TITLE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">Title *</label>
                                    <input
                                        type="text"
                                        value={selectedItem.title}
                                        onKeyDown={preventSpecialCharacters}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, title: e.target.value })}
                                        placeholder="Enter gallery title"
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                {/* TYPE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">Type</label>
                                    <select
                                        value={selectedItem.type}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, contentType: e.target.value })}
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    >
                                        <option value="IMAGE">IMAGE</option>
                                        <option value="VIDEO">VIDEO</option>
                                    </select>
                                </div>

                                {/* MAIN SECTION / SCHEME */}
                                {selectedItem.contentType === "IMAGE" && (
                                    <div>
                                        <label className="block mb-2 text-sm font-semibold text-gray-700">Section / Scheme *</label>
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
                                            className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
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
                                                className="w-full px-4 py-2.5 mt-2 transition border border-orange-300 outline-none rounded-2xl bg-orange-50/40 focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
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
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Status
                                    </label>

                                    <select
                                        value={selectedItem.pageStatus}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, pageStatus: e.target.value })}
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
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
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">Description</label>
                                    <textarea
                                        rows="4"
                                        value={selectedItem.description}
                                        onChange={(e) => setSelectedItem({ ...selectedItem, description: e.target.value })}
                                        placeholder="Enter description or video link"
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none resize-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                {/* FILE UPLOAD */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">Upload File</label>
                                    <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl bg-gray-50">
                                        <input
                                            type="file"
                                            accept=".jpg,.jpeg,.png,.mp4"
                                            className="w-full text-sm"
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
                                        <p className="mt-2 text-xs text-gray-500">Only JPG, JPEG, PNG and MP4 files supported (up to 125 MB)</p>
                                    </div>
                                </div>

                                {/* PREVIEW */}
                                {(file || selectedItem.fileUrl) && (
                                    <div className="md:col-span-2">
                                        <label className="block mb-3 text-sm font-semibold text-gray-700">Preview</label>
                                        <div className="overflow-hidden border border-gray-200 shadow-sm rounded-3xl bg-slate-50 flex items-center justify-center min-h-[220px]">
                                            {selectedItem.contentType === "VIDEO" || (file && file.type.startsWith("video/")) ? (
                                                <video
                                                    controls
                                                    className="object-cover w-full h-[350px]"
                                                    src={file ? URL.createObjectURL(file) : getImageUrl(selectedItem.imageUrl)}
                                                />
                                            ) : (
                                                <img
                                                    src={file ? URL.createObjectURL(file) : getImageUrl(selectedItem.imageUrl)}
                                                    alt="preview"
                                                    className="object-contain w-full max-h-[350px]"
                                                />
                                            )}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50">

                            <button
                                onClick={() =>
                                    setSelectedItem(null)
                                }
                                className="px-4 py-2 font-semibold transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSave}
                                className="px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-2xl hover:bg-orange-600"
                            >
                                {selectedItem?.id
                                    ? "Update Gallery"
                                    : "Save Gallery"}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            {/* DELETE MODAL */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">

                    <div className="w-full max-w-md p-5 bg-white shadow-2xl rounded-3xl">

                        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-3 bg-red-100 rounded-full">
                            <span className="text-4xl text-red-500">
                                🗑
                            </span>
                        </div>

                        <h3 className="text-2xl font-bold text-center text-gray-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-center text-gray-500">
                            Are you sure you want to
                            delete this gallery item?
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() =>
                                    setShowDeleteModal(false)
                                }
                                className="w-1/2 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="w-1/2 py-2 font-semibold text-white transition bg-red-500 rounded-2xl hover:bg-red-600"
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
