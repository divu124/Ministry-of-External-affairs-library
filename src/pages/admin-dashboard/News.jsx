
import { useEffect, useState } from "react";
import {
    FiEdit2,
    FiTrash2,
    FiEye,
    FiPlus,
    FiX,
    FiUploadCloud,
    FiGlobe,
    FiType,
    FiFileText,
    FiCheckCircle,
    FiLayers,
    FiArrowUpRight,
    FiCalendar,
    FiSearch,
    FiDownload,
    FiRefreshCw,
} from "react-icons/fi";

import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";

const News = () => {
    const [newsList, setNewsList] = useState([]);
    const [filters, setFilters] = useState({
        title: "",
        publishDate: "",
        archiveDate: "",
    });

    const [active, setActive] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [showViewModal, setShowViewModal] = useState(false);
    const [viewData, setViewData] = useState(null);

    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);

    
    // PAGINATION
const [currentPage, setCurrentPage] = useState(1);
const [pageSize, setPageSize] = useState(5);
const [totalPages, setTotalPages] = useState(0);
const [totalElements, setTotalElements] = useState(0);

const indexOfLastItem = currentPage * pageSize;
const indexOfFirstItem = indexOfLastItem - pageSize;

    const [formData, setFormData] = useState({
        title: "",
        lang: "",
        contentType: "",
        startDate: "",
        endDate: "",
        description: "",
        file: null,
        pageStatus: "LIVE",
    });

    // ================= FETCH =================

    useEffect(() => {
        fetchNews();
    }, [currentPage]);

    const fetchNews = async () => {
        setLoading(true);

        await RESTClient.get("/cms/admin/news", {
            params: {
                page: currentPage - 1,
                pageSize: pageSize,
                sortBy: "createdOn",
                direction: "DESC",
                title: filters.title || undefined,
                startDate: filters.publishDate || undefined,
                endDate: filters.archiveDate || undefined,
            },
        })
            .then((response) => {
                let {
                    content,
                    totalElements,
                    pageSize,
                    totalPages,
                } = response.data;

                setNewsList(content || []);
                setPageSize(pageSize);
                setTotalPages(totalPages);
                setTotalElements(totalElements);
            })
            .catch((error) => console.error("ERROR: ", error))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    // ================= RESET =================

    const resetForm = () => {
        setFormData({
            id: "",
            title: "",
            lang: "",
            contentType: "",
            startDate: "",
            endDate: "",
            description: "",
            file: null,
            pageStatus: "LIVE",
        });

        setActive(0);
    };

    // ================= ADD =================

    const handleAddNew = () => {
        resetForm();
        setShowModal(true);
    };

    const handleCloseForm = () => {
        resetForm();
        setShowModal(false);
    };

    // ================= DELETE =================

    const handleDelete = async (id) => {
        await RESTClient.patch("cms/admin/news/delete?newsId=" + id)
            .then((response) => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchNews();
            })
            .catch((error) => console.error("ERROR: ", error));
    };

    // ================= EDIT =================

    const handleEdit = (item) => {
        setActive(item.id);

        setFormData({
            id: item.id,
            title: item.title || "",
            lang: "",
            contentType: item.contentType || "",
            startDate: item.startDate || "",
            endDate: item.endDate || "",
            description: item.description || "",
            file: null,
            pageStatus: item.status || "LIVE",
        });

        setShowModal(true);
    };

    // ================= VIEW =================

    const handleView = (item) => {
        setViewData(item);
        setShowViewModal(true);
    };

    // ================= SUBMIT =================

    const handleSubmit = async () => {
        const payload = new FormData();
        payload.append("file", formData.file);

        const requestData = { ...formData };
        delete requestData.file;

        payload.append(
            "request",
            new Blob([JSON.stringify(requestData)], {
                type: "application/json",
            })
        );

        setSaving(true);

        await RESTClient.postFormData("/cms/admin/news", payload)
            .then((response) => {
                toast.success(response.data);
                setShowModal(false);
                resetForm();
                fetchNews();
            })
            .catch((error) => console.error("ERROR: ", error))
            .finally(() => setSaving(false));
    };

    // ================= FILTER RESET =================

    const handleResetFilters = () => {
        setFilters({
            title: "",
            publishDate: "",
            archiveDate: "",
        });

        setCurrentPage(1);
    };

    // ================= STYLES =================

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
                    box-shadow: 0 5px 22px rgba(25,48,82,.045);
                    transition: box-shadow .3s ease;
                }

                .hero-panel:hover {
                    box-shadow: 0 12px 32px rgba(25,48,82,.075);
                }

                .hero-slide {
                    border: 1px solid #e9edf4;
                    border-radius: 16px;
                    transition: all .3s ease;
                }

                .hero-slide:hover {
                    transform: translateY(-3px);
                    border-color: #c4d5eb;
                    box-shadow: 0 12px 25px rgba(23,54,93,.09);
                }

                .hero-btn {
                    transition: all .25s ease;
                }

                .hero-btn:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.06);
                }

                .hero-header {
                    background: linear-gradient(120deg,#142d4d,#204d7e 65%,#2e6394);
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

                .upload-icon {
                    transition: all .3s ease;
                }

                .hero-upload:hover .upload-icon {
                    transform: translateY(-4px);
                    background: #17365d;
                    color: white;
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

            {/* MAIN CONTENT */}

            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">

                <div className="hero-panel hero-enter overflow-hidden xl:col-span-12">

                    {/* HEADER */}

                    <div className="hero-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">

                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FiLayers size={14} />
                                <span>Homepage Content</span>
                            </div>

                            <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                                News & Announcements
                            </h2>

                            <p className="mt-1.5 text-xs text-blue-100/80">
                                Manage your news and announcements
                            </p>
                        </div>

                        <button
                            onClick={handleAddNew}
                            className="hero-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"
                        >
                            <FiPlus size={17} />
                            Add News
                        </button>
                    </div>

                    <div className="p-4 md:p-5">

                        {/* FILTER SECTION */}

                        <div className="mb-6 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 md:p-5">

                            <div className="mb-4 flex items-center gap-2">
                                <FiSearch className="text-[#244b7b]" size={17} />

                                <h3 className="text-sm font-bold text-slate-800">
                                    Search News
                                </h3>
                            </div>

                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                                <div>
                                    <label className={labelClass}>
                                        News Title
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Search title..."
                                        value={filters.title}
                                        onChange={(e) =>
                                            setFilters({
                                                ...filters,
                                                title: e.target.value,
                                            })
                                        }
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <FiCalendar className="text-blue-600" />
                                        Published Date
                                    </label>

                                    <input
                                        type="date"
                                        value={filters.publishDate}
                                        onChange={(e) =>
                                            setFilters({
                                                ...filters,
                                                publishDate: e.target.value,
                                            })
                                        }
                                        className={inputClass}
                                    />
                                </div>

                                <div>
                                    <label className={labelClass}>
                                        <FiCalendar className="text-blue-600" />
                                        Archive Date
                                    </label>

                                    <input
                                        type="date"
                                        value={filters.archiveDate}
                                        onChange={(e) =>
                                            setFilters({
                                                ...filters,
                                                archiveDate: e.target.value,
                                            })
                                        }
                                        className={inputClass}
                                    />
                                </div>

                                <div className="flex items-end">
                                    <button
                                        onClick={handleResetFilters}
                                        className="hero-btn flex w-full items-center justify-center gap-2 rounded-xl bg-[#17365d] px-4 py-3.5 text-sm font-bold text-white"
                                    >
                                        <FiRefreshCw size={15} />
                                        Reset Filters
                                    </button>
                                </div>

                            </div>
                        </div>

                        {/* NEWS HEADING */}

                        <div className="mb-5 flex items-center justify-between">

                            <div>
                                <h3 className="text-base font-bold text-slate-800">
                                    All News
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    Manage your available news entries
                                </p>
                            </div>

                            <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                                <span className="h-2 w-2 rounded-full bg-blue-600" />

                                <span className="text-xs font-bold text-blue-800">
                                    {totalElements} News
                                </span>
                            </div>
                        </div>

                        {/* NEWS LIST */}

                        {loading ? (

                            <div className="py-16 text-center">
                                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-[#17365d]" />

                                <p className="mt-3 text-sm text-slate-500">
                                    Loading...
                                </p>
                            </div>

                        ) : newsList.length === 0 ? (

                            <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 py-16 text-center">

                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl text-blue-300">
                                    <FiFileText />
                                </div>

                                <h3 className="mt-4 font-bold text-slate-700">
                                    No News Found
                                </h3>

                                <p className="mt-1 text-sm text-slate-400">
                                    Add a new announcement to get started.
                                </p>
                            </div>

                        ) : (

                            <div className="space-y-4">

                                {newsList.map((item, index) => (

                                    <div
                                        key={item.id}
                                        className="hero-slide bg-white p-4 md:p-5"
                                    >

                                        <div className="flex flex-col gap-4">

                                            {/* TITLE AND STATUS */}

                                            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                                                <div className="min-w-0 flex-1">

                                                    <div className="mb-2 flex flex-wrap items-center gap-2">

                                                        <span className="rounded-lg bg-blue-50 px-2.5 py-1 text-[10px] font-bold text-blue-700">
                                                            NEWS {indexOfFirstItem + index + 1}
                                                        </span>

                                                        <span
                                                            className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${
                                                                item.pageStatus === "PUBLISH" ||
                                                                item.pageStatus === "LIVE"
                                                                    ? "bg-emerald-50 text-emerald-700"
                                                                    : item.pageStatus === "DRAFT"
                                                                        ? "bg-amber-50 text-amber-700"
                                                                        : "bg-red-50 text-red-700"
                                                            }`}
                                                        >
                                                            {item.pageStatus || item.status || "DRAFT"}
                                                        </span>

                                                    </div>

                                                    <h3 className="break-words text-[15px] font-bold text-slate-800">
                                                        {item.title || "Untitled News"}
                                                    </h3>

                                                </div>

                                                <div className="flex shrink-0 items-center gap-2">

                                                    <button
                                                        onClick={() => handleView(item)}
                                                        title="View News"
                                                        className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
                                                    >
                                                        <FiEye size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleEdit(item)}
                                                        title="Edit News"
                                                        className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                                                    >
                                                        <FiEdit2 size={15} />
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            setActive(item.id);
                                                            setDeleteId(item.id);
                                                            setShowDeleteModal(true);
                                                        }}
                                                        title="Delete News"
                                                        className="hero-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                                                    >
                                                        <FiTrash2 size={15} />
                                                    </button>

                                                </div>
                                            </div>

                                            {/* DESCRIPTION */}

                                            <p className="line-clamp-3 text-[13px] leading-6 text-slate-500">
                                                {item.description || "No description available"}
                                            </p>

                                            {/* DETAILS */}

                                            <div className="flex flex-wrap items-center gap-2">

                                                <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                    <FiLayers className="text-blue-600" />
                                                    {item.contentType || "Uncategorized"}
                                                </span>

                                                <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                    <FiCalendar className="text-blue-600" />
                                                    Publish: {item.startDate || "-"}
                                                </span>

                                                <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                    <FiCalendar className="text-blue-600" />
                                                    Archive: {item.endDate || "-"}
                                                </span>

                                                {item.lang && (
                                                    <span className="flex items-center gap-1.5 rounded-lg bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-600">
                                                        <FiGlobe className="text-blue-600" />
                                                        {item.lang === "hi" ? "Hindi" : item.lang === "en" ? "English" : item.lang}
                                                    </span>
                                                )}

                                            </div>

                                            {/* DOCUMENT */}

                                            {item.documentUrl && (

                                                <div className="flex items-center justify-between border-t border-slate-100 pt-3">

                                                    <span className="text-[11px] font-medium text-slate-400">
                                                        Attached Document
                                                    </span>

                                                    <a
                                                        href={item.documentUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="hero-btn flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-600 hover:text-white"
                                                    >
                                                        <FiDownload size={14} />
                                                        Download File
                                                        <FiArrowUpRight size={13} />
                                                    </a>

                                                </div>
                                            )}

                                        </div>

                                    </div>

                                ))}

                            </div>
                        )}

                        {/* PAGINATION */}

                        {!loading && totalPages > 0 && (

                            <div className="mt-5 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row">

                                <p className="text-sm text-slate-500">

                                    Showing{" "}

                                    <span className="font-semibold text-slate-800">
                                        {indexOfFirstItem + 1}
                                    </span>

                                    {" "}to{" "}

                                    <span className="font-semibold text-slate-800">
                                        {Math.min(indexOfLastItem, totalElements)}
                                    </span>

                                    {" "}of{" "}

                                    <span className="font-semibold text-slate-800">
                                        {totalElements}
                                    </span>

                                    {" "}entries

                                </p>

                                <div className="flex flex-wrap items-center gap-2">

                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(currentPage - 1)}
                                        className="hero-btn rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Prev
                                    </button>

                                    {[...Array(totalPages)]
                                        .slice(
                                            Math.max(0, currentPage - 3),
                                            Math.min(totalPages, currentPage + 2)
                                        )
                                        .map((_, index) => {

                                            const page =
                                                Math.max(0, currentPage - 3) + index + 1;

                                            return (
                                                <button
                                                    key={page}
                                                    onClick={() => setCurrentPage(page)}
                                                    className={`hero-btn h-9 min-w-9 rounded-lg px-3 text-xs font-bold ${
                                                        currentPage === page
                                                            ? "bg-[#17365d] text-white shadow-md"
                                                            : "border border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            );
                                        })}

                                    <button
                                        disabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(currentPage + 1)}
                                        className="hero-btn rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        Next
                                    </button>

                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>

            {/* ================= ADD / EDIT MODAL ================= */}

            {showModal && (

                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={handleCloseForm}
                >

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
                                    {active === 0 ? "Add News" : "Edit News"}
                                </h2>

                                <p className="mt-1.5 text-xs text-blue-100/80">
                                    Enter your news and announcement information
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
                                        value={formData.title}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(
                                                /[^A-Za-z0-9\s()]/g,
                                                ""
                                            );

                                            setFormData({
                                                ...formData,
                                                title: value,
                                            });
                                        }}
                                        placeholder="Enter news title"
                                        className={inputClass}
                                    />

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
                                        value={formData.contentType}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                contentType: e.target.value.replace(
                                                    /[^A-Za-z\s()]/g,
                                                    ""
                                                ),
                                            })
                                        }
                                        placeholder="Enter category"
                                        className={inputClass}
                                    />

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
                                        value={formData.lang}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                lang: e.target.value,
                                            })
                                        }
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="">Select Language</option>
                                        <option value="hi">Hindi</option>
                                        <option value="en">English</option>
                                    </select>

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
                                        value={formData.pageStatus}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                pageStatus: e.target.value,
                                            })
                                        }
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
                                        value={formData.startDate}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                startDate: e.target.value,
                                            })
                                        }
                                        className={inputClass}
                                    />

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
                                        value={formData.endDate}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                endDate: e.target.value,
                                            })
                                        }
                                        className={inputClass}
                                    />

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
                                        value={formData.description}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(
                                                /[^A-Za-z0-9\s.(),]/g,
                                                ""
                                            );

                                            setFormData({
                                                ...formData,
                                                description: value,
                                            });
                                        }}
                                        placeholder="Write news description..."
                                        className={`${inputClass} resize-none`}
                                    />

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
                                            {formData.file
                                                ? formData.file.name
                                                : "Click to upload document"}
                                        </p>

                                        <p className="mt-1.5 text-xs text-slate-400">
                                            Select a document to upload
                                        </p>

                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    file: e.target.files[0],
                                                })
                                            }
                                            className="hidden"
                                        />

                                    </label>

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
                                    onClick={resetForm}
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
                                        : active === 0
                                            ? "Publish News"
                                            : "Update News"
                                    }

                                    {!saving && <FiArrowUpRight size={16} />}
                                </button>

                            </div>

                        </div>
                    </div>
                </div>
            )}

            {/* ================= VIEW MODAL ================= */}

            {showViewModal && viewData && (

                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
                    onClick={() => setShowViewModal(false)}
                >

                    <div
                        className="hero-modal relative w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-5 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >

                        <div className="mb-4 flex items-center justify-between">

                            <div>
                                <h3 className="font-bold text-slate-800">
                                    {viewData.title}
                                </h3>

                                <p className="mt-1 text-xs text-slate-400">
                                    News Preview
                                </p>
                            </div>

                            <button
                                onClick={() => setShowViewModal(false)}
                                className="hero-btn flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600"
                            >
                                <FiX size={19} />
                            </button>

                        </div>

                        <div className="max-h-[65vh] space-y-4 overflow-y-auto rounded-xl bg-slate-50 p-5">

                            <div className="flex flex-wrap gap-2">

                                <span className="rounded-lg bg-blue-100 px-3 py-1.5 text-xs font-bold text-blue-700">
                                    {viewData.contentType || "News"}
                                </span>

                                <span className="rounded-lg bg-slate-200 px-3 py-1.5 text-xs font-bold text-slate-700">
                                    {viewData.pageStatus || viewData.status || "DRAFT"}
                                </span>

                            </div>

                            <h2 className="text-xl font-bold text-slate-800">
                                {viewData.title}
                            </h2>

                            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-600">
                                {viewData.description || "No description available"}
                            </p>

                            <div className="grid grid-cols-1 gap-3 border-t border-slate-200 pt-4 sm:grid-cols-2">

                                <p className="text-xs text-slate-500">
                                    Publish Date: <strong className="text-slate-700">{viewData.startDate || "-"}</strong>
                                </p>

                                <p className="text-xs text-slate-500">
                                    Archive Date: <strong className="text-slate-700">{viewData.endDate || "-"}</strong>
                                </p>

                            </div>

                            {viewData.documentUrl && (

                                <a
                                    href={viewData.documentUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-xl bg-[#17365d] px-4 py-3 text-xs font-bold text-white"
                                >
                                    <FiDownload size={15} />
                                    Download Document
                                </a>

                            )}

                        </div>

                    </div>
                </div>
            )}

            {/* ================= DELETE MODAL ================= */}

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
                            Are you sure you want to delete this news item?
                        </p>

                        <div className="mt-7 flex gap-3">

                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="hero-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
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

export default News;
