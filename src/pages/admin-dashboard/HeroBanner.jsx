import { useEffect, useState } from "react";
import adminAPI from "../../api/AdminAPI";
import { toast } from "react-toastify";
import { config } from "../../constants"; // Import config

import {
    FiEdit2,
    FiTrash2,
    FiEye,
    FiImage,
} from "react-icons/fi";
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

    const [formData, setFormData] =
        useState({
            id: "",
            title: "",
            description: "",
            lang: "",
            pageStatus: "DRAFT",
            file: null,
        });

    // ================= GET =================

    const getAllSlides = async () => {
        await RESTClient.get("/cms/admin/banners")
            .then(response => setSlides(response.data))
            .catch(error => console.error("ERROR: ", error))
    };

    // ================= SAVE =================

    const handleSave = async () => {
        const payload = new FormData();
        payload.append("file", formData.file);
        delete formData.file;
        payload.append("request", new Blob([JSON.stringify(formData)], { type: "application/json" }));
        await RESTClient.postFormData("/cms/admin/banner", payload)
            .then(response => {
                toast.success(response.data);
                resetForm();
                getAllSlides();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    // ================= UPDATE =================

    const handleUpdate = async () => {
    };

    // ================= DELETE =================

    const handleDelete = async (bannerId) => {
        await RESTClient.patch("cms/admin/banner/delete?bannerId="+bannerId)
        .then(response=>{
            toast.success(response.data);
            getAllSlides();
        })
        .catch(error=>console.error("ERROR: ",error));
    };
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

    // ================= FORM =================

    const handleFileChange = async (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const maxSize = 5 * 1024 * 1024;

        if (file.size > maxSize) {
            toast.error("File size should be less than 5 MB");
            e.target.value = "";
            return;
        }
        setFormData((prev) => ({
            ...prev,
            file
        }));
    };



    const handleEdit = (item) => {
        setActiveSlide(item.id);

        setFormData({
            id: item.id,
            title: item.title || "",
            lang: item.lang,
            description: item.description || "",
            pageStatus: item.pageStatus || "DRAFT",
            file: null
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    const handleView = (item) => {

        console.log("VIEW ITEM", item);

        setViewData(item);

        setShowViewModal(true);
    };



    const resetForm = () => {
        setActiveSlide(null);

        setFormData({
            id: "",
            title: "",
            lang: "",
            description: "",
            pageStatus: "DRAFT",
            file: null,
        });
    };

    useEffect(() => {
        getAllSlides();
    }, []);

    return (
        <div className="p-2 bg-[#f5f5f5]">

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">

                {/* LEFT */}
                <div className="overflow-hidden bg-white rounded-md shadow-sm">

                    {/* HEADER */}
                    <div className="flex items-center justify-between px-4 py-3 bg-orange-500">

                        <h2 className="text-3xl font-bold text-white">
                            Hero Banner Slides
                        </h2>

                        <button
                            onClick={resetForm}
                            className="px-4 py-2 text-sm font-semibold text-orange-500 transition bg-white rounded-xl hover:bg-orange-50"
                        >
                            + Add Hero Banner
                        </button>
                    </div>

                    <div className="p-4">
                        {loading ? (
                            <p className="py-10 text-center text-gray-500">Loading...</p>
                        ) : slides?.length === 0 ? (
                            <p className="py-10 text-center text-gray-500">No Slides Found</p>
                        ) : (
                            <div className="grid grid-cols-1 gap-4">
                                {slides?.map((item, index) => (
                                    <div
                                        key={item.id}
                                        className={`flex flex-col gap-4 p-4 transition-all duration-300 border rounded-xl sm:flex-row sm:items-center ${activeSlide === item.id
                                            ? "border-orange-500 bg-orange-50 shadow-md"
                                            : "border-gray-200 bg-white hover:border-orange-300 hover:shadow-sm"
                                            }`}
                                    >
                                        {/* SLIDE IMAGE */}
                                        <div className="relative flex items-center justify-center flex-shrink-0 w-full overflow-hidden bg-gray-100 border rounded-lg sm:w-52 h-36">
                                            {item.imageUrl ? (
                                                <ImageRenderer imageUrl={item.imageUrl} alt={item.title} key={index} />
                                            ) : (
                                                <div className="flex flex-col items-center gap-2 text-gray-400">
                                                    <FiImage size={28} />
                                                    <span className="text-xs">No Image Available</span>
                                                </div>
                                            )}

                                            <span className="absolute px-2 py-1 text-xs font-semibold text-white bg-black rounded-md top-2 left-2 bg-opacity-60">
                                                Slide {index + 1}
                                            </span>
                                        </div>

                                        {/* SLIDE DETAILS */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 mb-2">
                                                <h3 className="text-base font-semibold text-gray-800 break-words">
                                                    {item.title || "Untitled Slide"}
                                                </h3>

                                                <span
                                                    className={`px-3 py-1 text-xs font-medium rounded-full ${item.pageStatus === "LIVE"
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-orange-100 text-orange-700"
                                                        }`}
                                                >
                                                    {item.pageStatus || "DRAFT"}
                                                </span>
                                            </div>

                                            <p className="mb-3 text-sm leading-relaxed text-gray-600 break-words">
                                                {item.description || "No subtitle available"}
                                            </p>

                                            <div className="flex flex-wrap gap-4 text-xs text-gray-500">
                                                <span>
                                                    <strong className="text-gray-700">Slide ID:</strong>{" "}
                                                    {item.id}
                                                </span>
                                            </div>
                                        </div>

                                        {/* ACTION BUTTONS */}
                                        <div className="flex items-center justify-end gap-2 pt-3 border-t sm:pt-0 sm:border-t-0 sm:border-l sm:pl-4">
                                            <button
                                                type="button"
                                                onClick={() => handleView(item)}
                                                title="View Slide"
                                                className="flex items-center justify-center w-10 h-10 text-blue-600 transition rounded-lg bg-blue-50 hover:bg-blue-600 hover:text-white"
                                            >
                                                <FiEye size={17} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => handleEdit(item)}
                                                title="Edit Slide"
                                                className="flex items-center justify-center w-10 h-10 text-orange-600 transition rounded-lg bg-orange-50 hover:bg-orange-600 hover:text-white"
                                            >
                                                <FiEdit2 size={17} />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setFormData({
                                                        ...formData,
                                                        id: item.id,
                                                    });
                                                    setShowDeleteModal(true);
                                                }}
                                                title="Delete Slide"
                                                className="flex items-center justify-center w-10 h-10 text-red-600 transition rounded-lg bg-red-50 hover:bg-red-600 hover:text-white"
                                            >
                                                <FiTrash2 size={17} />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT */}
                <div className="overflow-hidden bg-white rounded-md shadow-sm">

                    <div className="flex items-center justify-between px-4 py-3 bg-orange-500">

                        <h2 className="text-2xl font-bold text-white">
                            {formData.id
                                ? "Edit Hero Banner"
                                : "Add Hero Banner"}
                        </h2>

                        <button
                            onClick={handleSave}
                            className="px-4 py-2 text-sm font-semibold text-orange-500 transition bg-white rounded-xl hover:bg-orange-50"
                        >
                            {formData.id
                                ? "Update"
                                : "Save"}
                        </button>
                    </div>
                    <div className="p-4">
                        <div className="space-y-3">

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    HEADLINE
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}


                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border rounded-md"
                                />
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    Language
                                </label>

                                <select
                                    name="lang"
                                    value={formData.lang}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border rounded-md"
                                >
                                    <option value="hi">
                                        Hindi
                                    </option>

                                    <option value="en">
                                        English
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    SUBTITLE
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}

                                    onChange={handleChange}
                                    rows={3}
                                    className="w-full p-3 mt-1 border rounded-md"
                                />
                            </div>

                            {/* <div className="grid grid-cols-2 gap-3">

                                <div>
                                    <label className="text-xs font-semibold text-gray-500">
                                        CTA BUTTON TEXT
                                    </label>

                                    <input
                                        type="text"
                                        name="ctaButtonText"
                                        value={
                                            formData.ctaButtonText
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-full p-3 mt-1 border rounded-md"
                                    />
                                </div>

                                <div>
                                    <label className="text-xs font-semibold text-gray-500">
                                        CTA LINK
                                    </label>

                                    <input
                                        type="text"
                                        name="ctaLink"
                                        value={
                                            formData.ctaLink
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-full p-3 mt-1 border rounded-md"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    BACKGROUND ACCENT
                                </label>

                                <div className="flex gap-3 mt-1">

                                    <input
                                        type="color"
                                        name="backgroundAccent"
                                        value={
                                            formData.backgroundAccent
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="w-16 h-12 border rounded-md"
                                    />

                                    <input
                                        type="text"
                                        name="backgroundAccent"
                                        value={
                                            formData.backgroundAccent
                                        }
                                        onChange={
                                            handleChange
                                        }
                                        className="flex-1 p-3 border rounded-md"
                                    />
                                </div>
                            </div> */}

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    STATUS
                                </label>

                                <select
                                    name="pageStatus"
                                    value={formData.pageStatus}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border rounded-md"
                                >
                                    {pageStatusList.map((status) => (
                                        <option key={status.key} value={status.value}>
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="text-xs font-semibold text-gray-500">
                                    HERO IMAGE
                                </label>


                                <input
                                    type="file"
                                    accept=".png,.jpg,.jpeg"
                                    onChange={handleFileChange}
                                    className="w-full p-2 mt-1 border rounded-md"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* VIEW MODAL */}
            {showViewModal &&
                viewData && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

                        <div className="relative overflow-hidden bg-white shadow-2xl rounded-2xl">

                            {/* <img
                                src={viewData.imageUrl}
                                alt="banner"
                                className="max-h-[90vh] max-w-[90vw] object-cover"
                                onError={(e) => {
                                    e.target.src =
                                        "https://placehold.co/1200x600?text=No+Image";
                                }}
                            /> */}
                            <ImageRenderer imageUrl={viewData.imageUrl} alt={viewData.title} />
                            <button
                                onClick={() =>
                                    setShowViewModal(false)
                                }
                                className="absolute flex items-center justify-center w-10 h-10 text-white bg-black rounded-full top-4 right-4"
                            >
                                ✕
                            </button>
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
                            delete this banner item?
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
                                onClick={()=>handleDelete(formData.id)}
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

export default HeroBanner;