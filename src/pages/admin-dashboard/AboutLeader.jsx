import { useState, useEffect } from "react";
import adminAPI from "../../api/AdminAPI";
import { config } from "../../constants";
import { Eye, Pencil, Trash2, Camera, User, BadgeAlert, Plus, X, Globe, EyeOff } from "lucide-react";

// const BASE_URL = config.API_BASE_URL.replace(/\/api$/, "/");


// const getImageUrl = (url) => {
//     if (!url) return "";

//     if (
//         url.startsWith("http://") ||
//         url.startsWith("https://")
//     ) {
//         return url;
//     }

//     return `${config.API_BASE_URL}${url}`;
// };
const BASE_URL = config.API_BASE_URL.replace(/\/api$/, "");
const getImageUrl = (url) => {
    if (!url) return "";

    if (
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("blob:") ||
        url.startsWith("data:")
    ) {
        return url;
    }

    return `${BASE_URL}/${url.replace(/^\/+/, "")}`;
};
const AboutLeader = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [officials, setOfficials] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        description: "",
        image: null,
        imagePreview: "",
    });

    const [isImageModalOpen, setIsImageModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState("");
    const [loading, setLoading] = useState(false);
    const [imageError, setImageError] = useState("");

    const fetchCmsContent = async () => {
        try {
            setLoading(true);
            const res = await adminAPI.getCmsContent();
            const leadershipData = (res || []).filter(
                (item) => item.name === "leadership"
            );
            setOfficials(leadershipData);
        } catch (error) {
            console.error("Error fetching leadership data:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCmsContent();
    }, []);

    const handleOpenAddModal = () => {
        setSelectedItem(null);
        setFormData({
            title: "",
            subtitle: "",
            description: "",
            image: null,
            imagePreview: "",
        });
        setIsModalOpen(true);
    };

    const handleEdit = (item) => {
        setSelectedItem(item);
        setFormData({
            title: item.title || "",
            subtitle: item.subtitle || "",
            description: item.description || "",
            image: null,
            // imagePreview: getImageUrl(item.imageUrl),
            imagePreview: getImageUrl(
    item.imageUrl ||
    item.image ||
    item.filePath ||
    item.fileUrl
),
        });
        setIsModalOpen(true);
    };

    const handleDeleteClick = (item) => {
        setSelectedItem(item);
        setIsDeleteModalOpen(true);
    };

    const confirmDelete = async () => {
        if (!selectedItem) return;
        try {
            await adminAPI.deleteCmsContent(selectedItem.id);
            fetchCmsContent();
            setIsDeleteModalOpen(false);
        } catch (error) {
            console.error("Error deleting content:", error);
        }
    };

    // Allowed image MIME types and corresponding extensions
    const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/gif", "image/webp"];
    const ALLOWED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".gif", ".webp"];
    const MAX_FILE_SIZE_MB = 5;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        // e.target.value = "";
        setImageError("");

        if (!file) return;

        if (!ALLOWED_MIME_TYPES.includes(file.type)) {
            setImageError(
                `Invalid file type "${file.type || "unknown"}". Only JPEG, PNG, GIF, and WebP images are allowed.`
            );
            return;
        }

        const ext = "." + file.name.split(".").pop().toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(ext)) {
            setImageError(
                `Invalid file extension "${ext}". Allowed extensions: ${ALLOWED_EXTENSIONS.join(", ")}.`
            );
            return;
        }

        // 3. Validate file size
        if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
            setImageError(
                `File is too large (${(file.size / (1024 * 1024)).toFixed(2)} MB). Maximum allowed size is ${MAX_FILE_SIZE_MB} MB.`
            );
            return;
        }

        setFormData((prev) => ({
            ...prev,
            image: file,
            imagePreview: URL.createObjectURL(file),
        }));
    };

    const handleSave = async () => {
        if (imageError) return;

        try {
            const form = new FormData();
            form.append(
                "content",
                JSON.stringify({
                    name: "leadership",
                    title: formData.title,
                    subtitle: formData.subtitle,
                    description: formData.description,
                    status: "DRAFT",
                    displayOrder: 1,
                })
            );

            if (formData.image) {
                form.append("image", formData.image);
            }

            if (selectedItem) {
                await adminAPI.updateCmsContent(selectedItem.id, form);
            } else {
                await adminAPI.addCmsContent(form);
            }

            fetchCmsContent();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Error saving content:", error);
        }
    };

    const toggleStatus = async (item) => {
        const newStatus = item.status === "LIVE" ? "DRAFT" : "LIVE";
        try {
            await adminAPI.updateCmsContentStatus(item.id, newStatus);
            fetchCmsContent();
        } catch (error) {
            console.error("Error toggling status:", error);
        }
    };

    return (
        <div className="p-2 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5] ">
            <div className="mx-auto space-y-5 max-w-7xl">

                {/* HEADER SECTION */}
                <div className="relative p-4 overflow-hidden shadow-xl bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl shadow-orange-500/10 sm:p-5">
                    <div className="absolute top-0 right-0 w-48 h-48 -mt-16 -mr-16 rounded-full pointer-events-none bg-white/10 blur-2xl" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 -mb-16 -ml-16 rounded-full pointer-events-none bg-orange-700/20 blur-3xl" />

                    <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                                Leadership
                            </h2>
                            <p className="mt-2 text-sm font-medium sm:text-base text-orange-50">
                                Manage leadership profiles, designations, and public visibility.
                            </p>
                        </div>

                        <button
                            onClick={handleOpenAddModal}
                            className="flex items-center justify-center gap-2 self-start sm:self-center px-4 py-3.5 text-sm font-semibold text-orange-600 transition bg-white rounded-2xl hover:bg-orange-50 active:scale-95 shadow-md shadow-orange-950/10"
                        >
                            <Plus size={18} />
                            Add Leadership Member
                        </button>
                    </div>
                </div>

                {/* LOADING & EMPTY STATE */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center p-20 bg-white border border-gray-100 shadow-sm rounded-3xl">
                        <div className="w-10 h-10 border-4 border-orange-500 rounded-full border-t-transparent animate-spin" />
                        <p className="mt-4 text-sm font-medium text-gray-500">Loading leadership records...</p>
                    </div>
                ) : officials.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center bg-white border border-gray-100 shadow-sm rounded-3xl">
                        <div className="p-4 text-orange-500 rounded-full bg-orange-50">
                            <User size={32} />
                        </div>
                        <h3 className="mt-4 text-lg font-bold text-gray-800">No Officials Registered</h3>
                        <p className="max-w-sm mt-1 text-sm text-gray-500">
                            Get started by creating the first profile. Adding profiles will expose them on the portal landing pages.
                        </p>
                        <button
                            onClick={handleOpenAddModal}
                            className="mt-4 px-4 py-2.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 rounded-xl transition"
                        >
                            Add First Member
                        </button>
                    </div>
                ) : (
                    /* LEADERS GRID */
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {officials.map((item) => {
                            // const profileImg = getImageUrl(item.imageUrl);
                            const profileImg = getImageUrl(
    item.imageUrl ||
    item.image ||
    item.filePath ||
    item.fileUrl
);
console.log("IMAGE URL => ", profileImg);
                            return (
                                <div
                                    key={item.id}
                                    className="group relative flex flex-col bg-white border border-gray-100 shadow-sm hover:shadow-xl rounded-[24px] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden"
                                >
                                    {/* Status Banner */}
                                    <div className="absolute z-10 top-4 left-4">
                                        <span
                                            onClick={() => toggleStatus(item)}
                                            className={`cursor-pointer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-sm transition ${item.status === "LIVE"
                                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100"
                                                : "bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100"
                                                }`}
                                        >
                                            <span className={`w-2 h-2 rounded-full ${item.status === "LIVE" ? "bg-emerald-500 animate-pulse" : "bg-amber-500"}`} />
                                            {item.status}
                                        </span>
                                    </div>

                                    {/* Top Header Card Background */}
                                    <div className="h-28 bg-gradient-to-br from-orange-50/50 to-orange-100/20" />

                                    {/* Profile Photo */}
                                    <div className="relative flex justify-center -mt-16">
                                        <div className="w-[130px] h-[130px] overflow-hidden border-4 border-white shadow-md rounded-full bg-gray-50 flex items-center justify-center">
                                            {profileImg ? (
                                                <img
                                                    src={profileImg}
                                                    alt={item.title}
                                                    className="object-cover w-full h-full"
                                                    onError={(e) => {
                                                        e.target.onerror = null;
                                                        // e.target.src = "https://via.placeholder.com/150?text=Profile";
                                                            e.target.style.display = "none";
                                                    }}
                                                />
                                            ) : (
                                                <div className="flex items-center justify-center w-full h-full text-3xl font-extrabold text-white bg-gradient-to-br from-orange-400 to-orange-600">
                                                    {item.title?.[0] || <User size={36} />}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Details */}
                                    <div className="flex flex-col justify-between flex-1 p-4 text-center">
                                        <div>
                                            <h3 className="text-xl font-bold tracking-tight text-gray-800">
                                                {item.title}
                                            </h3>
                                            <p className="mt-1 text-sm font-semibold tracking-wider text-orange-500 uppercase">
                                                {item.subtitle}
                                            </p>
                                            <p className="mt-3 text-sm font-normal leading-relaxed text-gray-500">
                                                {item.description}
                                            </p>
                                        </div>

                                        {/* Actions Panel */}
                                        <div className="flex items-center justify-center gap-2 pt-3 mt-4 border-t border-gray-100">
                                            {/* View Image */}
                                            <button
                                                onClick={() => {
                                                    setSelectedImage(profileImg || "https://via.placeholder.com/400?text=No+Photo");
                                                    setIsImageModalOpen(true);
                                                }}
                                                title="View Photograph"
                                                className="flex items-center justify-center w-10 h-10 text-blue-600 transition-all bg-blue-50/70 hover:bg-blue-600 hover:text-white rounded-xl active:scale-90"
                                            >
                                                <Eye size={17} />
                                            </button>

                                            {/* Edit Details */}
                                            <button
                                                onClick={() => handleEdit(item)}
                                                title="Edit Profile"
                                                className="flex items-center justify-center w-10 h-10 transition-all text-amber-600 bg-amber-50/70 hover:bg-amber-500 hover:text-white rounded-xl active:scale-90"
                                            >
                                                <Pencil size={17} />
                                            </button>

                                            {/* Delete */}
                                            <button
                                                onClick={() => handleDeleteClick(item)}
                                                title="Remove Leader"
                                                className="flex items-center justify-center w-10 h-10 text-red-600 transition-all bg-red-50/70 hover:bg-red-600 hover:text-white rounded-xl active:scale-90"
                                            >
                                                <Trash2 size={17} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* UNIFIED ADD / EDIT MODAL */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-sm">
                    <div className="relative w-full max-w-lg my-8 overflow-hidden bg-white shadow-2xl rounded-3xl animate-fade-in">

                        {/* Modal Title Banner */}
                        <div className="flex items-center justify-between p-4 text-white bg-gradient-to-r from-orange-500 to-orange-600">
                            <div>
                                <h3 className="text-xl font-bold tracking-tight">
                                    {selectedItem ? "Modify Official Details" : "Create Leadership Record"}
                                </h3>
                                <p className="text-xs text-orange-100 font-medium mt-0.5">
                                    Update visible public data block parameters
                                </p>
                            </div>
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="p-1 text-white transition rounded-lg hover:text-orange-200"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Modal Body / Inputs */}
                        <div className="p-4 space-y-4">

                            {/* Photo Upload Zone */}
                            <div className="flex flex-col items-center gap-3">
                                <label className="self-start text-sm font-semibold text-gray-700">Profile Photograph</label>

                                <div className="relative flex items-center justify-center w-32 h-32 overflow-hidden transition border-2 border-gray-300 border-dashed rounded-full group hover:border-orange-500 bg-gray-50">
                                    {formData.imagePreview ? (
                                        <img
                                            src={formData.imagePreview}
                                            alt="Thumbnail Preview"
                                            className="object-cover w-full h-full"
                                        />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center p-4 text-center text-gray-400">
                                            <Camera size={24} />
                                            <span className="text-[10px] font-semibold mt-1">Select Photo</span>
                                        </div>
                                    )}

                                   <input
    type="file"
    accept="image/jpeg,image/png,image/gif,image/webp"
    onChange={handleImageChange}
    className="absolute inset-0 z-20 opacity-0 cursor-pointer"
/>

                                   {formData.imagePreview && (
    <div className="absolute inset-0 flex flex-col items-center justify-center transition-opacity opacity-0 pointer-events-none bg-black/40 group-hover:opacity-100">
        <Camera className="w-6 h-6 text-white" />
        <span className="mt-1 text-xs font-medium text-white">
            Change Photo
        </span>
    </div>
)}
                                </div>
                                <p className="text-[10px] text-gray-400">Accepted: JPG, PNG, GIF, WebP · Max 5 MB · Square crop recommended.</p>

                                {/* Inline file validation error */}
                                {imageError && (
                                    <div className="w-full flex items-start gap-2 bg-red-50 border border-red-200 text-red-700 rounded-xl px-3 py-2.5 text-xs font-medium">
                                        <span className="mt-0.5 shrink-0">⚠</span>
                                        <span>{imageError}</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-3">
                                {/* NAME (TITLE) */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Shri Pema Khandu"
                                        value={formData.title}
//              onChange={(e) => {
//     const value = e.target.value.replace(/[^A-Za-z\s()]/g, "");

//     setFormData({
//         ...formData,
//         title: value,
//     });
// }}
onChange={(e) => {
    const value = e.target.value.replace(/[^A-Za-z\s.,'()-]/g, "");

    setFormData({
        ...formData,
        title: value,
    });
}}
                                        className="w-full px-4 py-2 text-sm transition border border-gray-200 outline-none rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                                    />
                                </div>

                                {/* DESIGNATION (SUBTITLE) */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Designation</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Hon'ble Chief Minister"
                                        value={formData.subtitle}
//                                         onChange={(e) => {
//     const value = e.target.value.replace(/[^A-Za-z\s]/g, "");

//     setFormData({
//         ...formData,
//         subtitle: value,
//     });
// }}
onChange={(e) => {
    const value = e.target.value.replace(/[^A-Za-z\s.,'&/().-]/g, "");

    setFormData({
        ...formData,
        subtitle: value,
    });
}}
                                        className="w-full px-4 py-2 text-sm transition border border-gray-200 outline-none rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description / Department</label>
                                    <textarea
                                        placeholder="e.g., Government of Arunachal Pradesh"
                                        value={formData.description}
//                                         onChange={(e) => {
//     const value = e.target.value.replace(/[^A-Za-z\s,.()]/g, "");

//     setFormData({
//         ...formData,
//         description: value,
//     });
// }}
onChange={(e) => {
    const value = e.target.value.replace(/[^A-Za-z0-9\s,.'()&:/-]/g, "");

    setFormData({
        ...formData,
        description: value,
    });
}}
                                        rows={3}
                                        className="w-full px-4 py-2 text-sm transition border border-gray-200 outline-none resize-none rounded-xl focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10"
                                    />
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex justify-end gap-2 pt-4 border-t border-gray-100">
                                <button
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-4 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100 rounded-xl transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleSave}
                                    disabled={!formData.title.trim()}
                                    className="px-4 py-2.5 text-sm font-semibold text-white bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:pointer-events-none rounded-xl transition shadow-md shadow-orange-500/20"
                                >
                                    Save Profile
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* CONFIRM DELETE MODAL */}
            {isDeleteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <div className="w-full max-w-sm p-4 text-center bg-white shadow-2xl rounded-3xl animate-scale-up">
                        <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 text-red-500 rounded-full bg-red-50">
                            <BadgeAlert size={26} />
                        </div>

                        <h3 className="text-lg font-bold text-gray-800">Confirm Record Removal</h3>
                        <p className="mt-2 text-sm leading-relaxed text-gray-500">
                            Are you sure you want to delete <strong>{selectedItem?.title}</strong>? This action is irreversible.
                        </p>

                        <div className="flex justify-center gap-3 pt-4 mt-4 border-t border-gray-100">
                            <button
                                onClick={() => setIsDeleteModalOpen(false)}
                                className="px-4 py-2 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 rounded-xl"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmDelete}
                                className="px-4 py-2 text-sm font-semibold text-white transition bg-red-500 shadow-lg hover:bg-red-600 rounded-xl shadow-red-500/10"
                            >
                                Confirm Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* FULLSIZE IMAGE VIEW MODAL */}
            {isImageModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
                    <div className="relative w-full max-w-3xl overflow-hidden bg-white border shadow-2xl rounded-3xl border-white/20">

                        {/* Close button */}
                        <button
                            onClick={() => setIsImageModalOpen(false)}
                            className="absolute z-10 flex items-center justify-center text-gray-700 transition duration-200 rounded-full shadow-md w-9 h-9 hover:text-black bg-white/90 hover:bg-white top-4 right-4 hover:rotate-90"
                        >
                            <X size={18} />
                        </button>

                        {/* Lightbox Image Wrapper */}
                        <div className="p-2 bg-gray-50 flex justify-center items-center max-h-[80vh]">
                            <img
                                src={selectedImage}
                                alt="High resolution view"
                                className="max-h-[70vh] w-auto rounded-2xl object-contain shadow-sm"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    // e.target.src = "https://via.placeholder.com/400?text=No+Photo";
                                     e.target.style.display = "none";
                                }}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AboutLeader;