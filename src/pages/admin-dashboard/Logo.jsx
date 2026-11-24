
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

const Logo = () => {

    const [logoData, setLogoData] = useState([]);
    const [selectedItem, setSelectedItem] = useState(null);
    const [file, setFile] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);

    const [previewUrl, setPreviewUrl] = useState("");

    useEffect(() => {
        fetchLogos();
    }, []);

    // ================= FETCH LOGOS =================

    const fetchLogos = async () => {
        try {
            const response = await RESTClient.get("/cms/admin/logos");

            const data = response.data;

            setLogoData(Array.isArray(data) ? data : []);

        } catch (error) {
            console.error("ERROR fetching logos:", error);
            toast.error("Failed to load logos");
        }
    };

    // ================= ADD NEW =================

    const handleAddNew = () => {

        setSelectedItem({
            id: null,
            title: "",
            logoUrl: "",
            pageStatus: "LIVE",
            logoPath: ""
        });

        setFile(null);
        setPreviewUrl("");
    };

    // ================= EDIT =================

    const handleEdit = (item) => {

        setSelectedItem({
            id: item.id,
            title: item.title || "",
            logoUrl: item.logoUrl || "",
            pageStatus: item.pageStatus || "LIVE",
            logoPath: item.logoPath || ""
        });

        setFile(null);
        setPreviewUrl("");
    };

    // ================= FILE SELECTION =================

    const handleFileChange = (e) => {

        const selectedFile = e.target.files[0];

        if (!selectedFile) return;

        const allowedExtensions = [
            ".jpg",
            ".jpeg",
            ".png",
        ];

        const fileName = selectedFile.name.toLowerCase();

        const hasValidExtension = allowedExtensions.some(
            (ext) => fileName.endsWith(ext)
        );

        const maxSize = 5 * 1024 * 1024; // 5 MB

        if (!hasValidExtension) {
            toast.error("Only JPG, JPEG and PNG files are allowed");
            e.target.value = "";
            return;
        }

        if (selectedFile.size > maxSize) {
            toast.error("Logo size should be less than 5 MB");
            e.target.value = "";
            return;
        }

        setFile(selectedFile);

        setPreviewUrl(URL.createObjectURL(selectedFile));
    };

    // ================= SAVE / UPDATE =================

    const handleSave = async () => {

        try {

            if (!selectedItem.title?.trim()) {
                toast.error("Title is required");
                return;
            }

            if (!selectedItem.pageStatus) {
                toast.error("Please select page status");
                return;
            }

            if (!file && !selectedItem.id && !selectedItem.logoPath && !selectedItem.logoUrl) {
                toast.error("Please select a logo file");
                return;
            }

            const formData = new FormData();

            const payload = {
                id: selectedItem.id,
                title: selectedItem.title.trim(),
                logoUrl: selectedItem.logoUrl,
                pageStatus: selectedItem.pageStatus,
                logoPath: selectedItem.logoPath
            };

            formData.append(
                "request",
                new Blob(
                    [JSON.stringify(payload)],
                    { type: "application/json" }
                )
            );

            if (file) {
                formData.append("file", file);
            }

            const response = await RESTClient.postFormData(
                "/cms/admin/logo",
                formData
            );

            toast.success(response.data || "Logo saved successfully");

            setSelectedItem(null);
            setFile(null);
            setPreviewUrl("");

            fetchLogos();

        } catch (error) {

            console.error("ERROR saving logo:", error);

            toast.error(
                error?.response?.data?.message ||
                "Failed to save logo"
            );
        }
    };

    // ================= DELETE =================

    const handleDelete = async (logoId) => {

        await RESTClient.patch("cms/admin/logo/delete?logoId=" + logoId)
            .then(response => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchLogos();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    // ================= CLOSE MODAL =================

    const handleClose = () => {
        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setSelectedItem(null);
        setFile(null);
        setPreviewUrl("");
    };

    // ================= UI =================

    return (
        <div className="bg-[#eef2f7]">

            <div className="overflow-hidden bg-white border shadow-sm border-slate-200">

                {/* HEADER */}

                <div className="flex flex-col gap-3 px-4 py-3 bg-orange-500 md:flex-row md:items-center md:justify-between">

                    <div>
                        <h2 className="text-3xl font-bold text-white capitalize">
                            Logo Management
                        </h2>

                        <p className="mt-1 text-sm text-orange-100">
                            Manage website logos and their language-wise details
                        </p>
                    </div>

                    <button
                        onClick={handleAddNew}
                        className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-orange-600 transition-all bg-white shadow-md rounded-2xl hover:bg-orange-50"
                    >
                        <FaPlus />
                        Add Logo
                    </button>

                </div>

                {/* LOGO LIST */}

                <div className="p-4">

                    {logoData.length === 0 && (
                        <div className="py-8 text-center text-slate-400">
                            No logos found. Click "Add Logo" to create one.
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">

                        {logoData.map((item, index) => (

                            <div
                                key={item.id || index}
                                className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-white border shadow-sm border-slate-200 rounded-2xl hover:-translate-y-1 hover:shadow-lg"
                            >

                                {/* LOGO PREVIEW */}

                                <div className="relative flex items-center justify-center w-full h-[220px] p-6 overflow-hidden bg-slate-50">

                                    <ImageRenderer
                                        imageUrl={item.logoUrl}
                                        alt={item.title}
                                    />

                                    <div className="absolute top-3 right-3 px-3 py-1 text-[11px] font-semibold text-white uppercase rounded-full bg-emerald-600 shadow">
                                        {item.pageStatus}
                                    </div>

                                </div>

                                {/* CONTENT */}

                                <div className="flex flex-col flex-1 p-4">

                                    <h5 className="text-base font-bold text-slate-800 line-clamp-1">
                                        {item.title}
                                    </h5>

                                    <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
                                        <span>
                                            Language: {item.lang?.toUpperCase()}
                                        </span>

                                        <span>
                                            {item.fileType || "Logo"}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 pt-4 mt-auto border-t border-slate-100">

                                        {/* VIEW */}

                                        <a
                                            href={item.logoUrl || item.logoPath}
                                            target="_blank"
                                            rel="noreferrer"
                                            title="View Logo"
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

            </div>

            {/* ================= ADD / EDIT MODAL ================= */}

            {selectedItem && (

                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-4xl overflow-hidden bg-white shadow-2xl rounded-[32px] animate-fadeIn">

                        {/* HEADER */}

                        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-orange-500 to-orange-600">

                            <div>
                                <h3 className="text-3xl font-bold text-white">
                                    {selectedItem.id ? "Edit Logo" : "Add Logo"}
                                </h3>

                                <p className="mt-1 text-sm text-orange-100">
                                    Configure website logo details
                                </p>
                            </div>

                            <button
                                onClick={handleClose}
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
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Title *
                                    </label>

                                    <input
                                        type="text"
                                        value={selectedItem.title}
                                        onChange={(e) =>
                                            setSelectedItem({
                                                ...selectedItem,
                                                title: e.target.value
                                            })
                                        }
                                        placeholder="Enter logo title"
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                {/* STATUS */}

                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Page Status *
                                    </label>

                                    <select
                                        value={selectedItem.pageStatus}
                                        onChange={(e) =>
                                            setSelectedItem({
                                                ...selectedItem,
                                                pageStatus: e.target.value
                                            })
                                        }
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    >
                                        {pageStatusList.map((status) => (
                                            <option key={status.key} value={status.value}>
                                                {status.value}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* FILE UPLOAD */}

                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Upload Logo
                                    </label>

                                    <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl bg-gray-50">

                                        <input
                                            type="file"
                                            accept=".jpg,.jpeg,.png,.svg,.webp"
                                            className="w-full text-sm"
                                            onChange={handleFileChange}
                                        />

                                        <p className="mt-2 text-xs text-gray-500">
                                            JPG, JPEG, PNG, SVG and WEBP supported (up to 5 MB)
                                        </p>

                                    </div>
                                </div>

                                {/* LOGO URL */}

                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Logo URL
                                    </label>

                                    <input
                                        type="text"
                                        value={selectedItem.logoUrl}
                                        onChange={(e) =>
                                            setSelectedItem({
                                                ...selectedItem,
                                                logoUrl: e.target.value
                                            })
                                        }
                                        placeholder="Enter logo URL (optional)"
                                        className="w-full px-4 py-2.5 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />
                                </div>

                                {/* PREVIEW */}

                                {(file || selectedItem.logoUrl || selectedItem.logoPath) && (

                                    <div className="md:col-span-2">

                                        <label className="block mb-3 text-sm font-semibold text-gray-700">
                                            Logo Preview
                                        </label>

                                        <div className="flex items-center justify-center min-h-[220px] p-6 overflow-hidden border border-gray-200 shadow-sm rounded-3xl bg-slate-50">

                                            {/* <img
                                                src={
                                                    previewUrl
                                                }
                                                alt="Logo Preview"
                                                className="object-contain max-w-full max-h-[250px]"
                                                onError={(e) => {
                                                    e.target.style.display = "none";
                                                }}
                                            /> */}

                                            <ImageRenderer
                                                imageUrl={previewUrl || selectedItem.logoUrl || selectedItem.logoPath}
                                                alt="Logo Preview"
                                            />

                                        </div>

                                    </div>

                                )}

                            </div>

                        </div>

                        {/* FOOTER */}

                        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50">

                            <button
                                onClick={handleClose}
                                className="px-4 py-2 font-semibold transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSave}
                                className="px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-2xl hover:bg-orange-600"
                            >
                                {selectedItem.id ? "Update Logo" : "Save Logo"}
                            </button>

                        </div>

                    </div>

                </div>

            )}

            {/* ================= DELETE MODAL ================= */}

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
                            Are you sure you want to delete this logo?
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() => {
                                    setShowDeleteModal(false);
                                    setDeleteId(null);
                                }}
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

        </div>
    );
};

export default Logo;
