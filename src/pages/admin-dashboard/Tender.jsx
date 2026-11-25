
import { useState, useEffect } from "react";
import {
    FiEdit2,
    FiTrash2,
    FiPlus,
    FiX,
    FiSearch,
    FiRefreshCw,
    FiFileText,
    FiCalendar,
    FiCheckCircle,
    FiLayers,
    FiUploadCloud,
    FiArrowUpRight,
    FiDownload,
} from "react-icons/fi";

import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";

const Tender = () => {
    const [deleteId, setDeleteId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [filters, setFilters] = useState({
        title: "",
        publishDate: "",
        archiveDate: "",
    });

    const [showModal, setShowModal] = useState(false);
    const [tenders, setTenders] = useState([]);
    const [editId, setEditId] = useState(null);
    const [showCorrigendumModal, setShowCorrigendumModal] = useState(false);

    const [selectedContent, setSelectedContent] = useState({
        id: null,
        title: "",
        description: "",
        isNew: "",
        contentType: "",
        pageStatus: "",
        startDate: "",
        endDate: "",
        file: null,
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const contentType = "TENDER";

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    // ================= FETCH =================

    const fetchTenders = async () => {
        await RESTClient.get("cms/admin/contents", {
            params: {
                contentType: contentType,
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

                setTenders(content);
                setTotalElements(totalElements);
                setPageSize(pageSize);
                setTotalPages(totalPages);
            })
            .catch((error) => console.log("ERROR: ", error));
    };

    useEffect(() => {
        fetchTenders();
    }, [currentPage]);

    // ================= PAGINATION =================

    const indexOfLastItem = currentPage * pageSize;
    const indexOfFirstItem = indexOfLastItem - pageSize;

    // ================= DELETE =================

    const handleDelete = async (contentId) => {
        await RESTClient.patch(
            "cms/admin/content/delete?contentId=" + contentId
        )
            .then((response) => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchTenders();
            })
            .catch((error) => console.error("ERROR: ", error));
    };

    // ================= STATUS =================

    const handleStatusChange = async (item) => {};

    // ================= SUBMIT =================

    const handleSubmit = async () => {
        const formData = new FormData();

        let payload = {
            ...selectedContent,
            contentType: contentType,
        };

        formData.append("file", selectedContent.file);
        delete payload.file;

        formData.append(
            "request",
            new Blob([JSON.stringify(payload)], {
                type: "application/json",
            })
        );

        await RESTClient.postFormData("/cms/admin/content", formData)
            .then((response) => {
                toast.success(response.data);
                setShowModal(false);
                fetchTenders();
            })
            .catch((error) => console.error("ERROR: ", error));
    };

    // ================= EDIT =================

    const handleEdit = (item) => {
        setEditId(item.id);

        setSelectedContent({
            id: item.id,
            title: item.title || "",
            description: item.description || "",
            isNew: item.isNew || "",
            contentType: item.contentType,
            pageStatus: item.pageStatus || "",
            startDate: item.startDate || "",
            endDate: item.endDate || "",
            file: null,
        });

        setShowModal(true);
    };

    // ================= CORRIGENDUM =================

    const handleCorrigendum = (item) => {
        setSelectedContent({
            ...item,
            originalStartDate: item.startDate,
            originalEndDate: item.endDate,
            startDate: item.startDate || "",
            endDate: item.endDate || "",
        });

        setShowCorrigendumModal(true);
    };

    const submitCorrigendum = async () => {
        if (!selectedContent.title) {
            alert("Title can't be empty.");
            return;
        }

        if (!selectedContent.startDate || !selectedContent.endDate) {
            alert("Please select both dates.");
            return;
        }

        if (selectedContent.endDate < selectedContent.startDate) {
            alert("Archive date cannot be before publish date.");
            return;
        }

        try {
            let payload = {
                id: selectedContent.id,
                title: selectedContent.title,
                startDate: selectedContent.startDate,
                endDate: selectedContent.endDate,
            };

            const formData = new FormData();

            formData.append(
                "request",
                new Blob([JSON.stringify(payload)], {
                    type: "application/json",
                })
            );

            formData.append("file", selectedContent.file);

            const response = await RESTClient.postFormData(
                "cms/admin/content/corrigendum",
                formData
            );

            toast.success(response.data);
            setShowCorrigendumModal(false);
            fetchTenders();
        } catch (error) {
            console.error(error);
            alert("Unable to submit corrigendum.");
        }
    };

    // ================= RESET FILTERS =================

    const resetFilters = () => {
        setFilters({
            title: "",
            publishDate: "",
            archiveDate: "",
        });
        setCurrentPage(1);
        fetchTenders();
    };

    return (
        <div className="tender-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">

            <style>{`
                @keyframes tenderEnter {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes tenderModalEnter {
                    from {
                        opacity: 0;
                        transform: scale(.96) translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                .tender-enter {
                    animation: tenderEnter .45s ease both;
                }

                .tender-panel {
                    border: 1px solid #e8edf5;
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
                    transition: box-shadow .3s ease;
                }

                .tender-panel:hover {
                    box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
                }

                .tender-header {
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                    position: relative;
                    overflow: hidden;
                }

                .tender-header::after {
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

                .tender-btn {
                    transition: all .25s ease;
                }

                .tender-btn:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.06);
                }

                .tender-row {
                    transition: background .2s ease;
                }

                .tender-row:hover {
                    background: #f5f8fd;
                }

                .tender-modal {
                    animation: tenderModalEnter .25s ease both;
                }

                .tender-upload {
                    transition: all .3s ease;
                }

                .tender-upload:hover {
                    background: #f0f6ff;
                    border-color: #315e98;
                }

                @media (prefers-reduced-motion: reduce) {
                    .tender-enter,
                    .tender-modal {
                        animation: none;
                    }

                    .tender-btn,
                    .tender-panel,
                    .tender-row,
                    .tender-upload {
                        transition: none;
                    }
                }
            `}</style>

            {/* MAIN CARD */}

            <div className="tender-panel tender-enter overflow-hidden">

                {/* HEADER */}

                <div className="tender-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
                    <div className="relative z-10">
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                            <FiLayers size={14} />
                            <span>Content Management</span>
                        </div>

                        <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                            Tender Management
                        </h2>

                        <p className="mt-1.5 text-xs text-blue-100/80">
                            Manage and publish tender notices
                        </p>
                    </div>

                    <button
                        onClick={() => {
                            setEditId(null);

                            setSelectedContent({
                                id: null,
                                title: "",
                                description: "",
                                isNew: "",
                                contentType: "",
                                pageStatus: "",
                                startDate: "",
                                endDate: "",
                                file: null,
                            });

                            setShowModal(true);
                        }}
                        className="tender-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"
                    >
                        <FiPlus size={17} />
                        Add Tender
                    </button>
                </div>

                <div className="p-4 md:p-5">

                    {/* SECTION TITLE */}

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-base font-bold text-slate-800">
                                All Tenders
                            </h3>

                            <p className="mt-1 text-xs text-slate-400">
                                View and manage available tender notices
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            <span className="text-xs font-bold text-blue-800">
                                {totalElements} Tenders
                            </span>
                        </div>
                    </div>

                    {/* FILTER SECTION */}

                    <div className="mb-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                        <div className="mb-4 flex items-center gap-2">
                            <FiSearch className="text-blue-700" />
                            <h3 className="text-xs font-bold tracking-wide text-slate-700">
                                SEARCH & FILTER TENDERS
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

                            <div>
                                <label className="mb-2 block text-xs font-bold text-slate-600">
                                    TITLE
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
                                <label className="mb-2 block text-xs font-bold text-slate-600">
                                    PUBLISHED DATE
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
                                <label className="mb-2 block text-xs font-bold text-slate-600">
                                    ARCHIVE DATE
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
                                    onClick={resetFilters}
                                    className="tender-btn flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/10"
                                >
                                    <FiRefreshCw size={15} />
                                    Reset Filter
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* TABLE */}

                    <div className="overflow-hidden rounded-2xl border border-slate-200">

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1100px] text-sm">

                                <thead className="bg-gradient-to-r from-[#17365d] to-[#285888]">
                                    <tr>
                                        {[
                                            "S.No",
                                            "Title",
                                            "Is New",
                                            "Download",
                                            "Published Date",
                                            "Archive Date",
                                            "Status",
                                            "Action",
                                        ].map((heading, index) => (
                                            <th
                                                key={heading}
                                                className={`border-r border-white/10 px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-white last:border-r-0 ${
                                                    index === 6 || index === 7
                                                        ? "text-center"
                                                        : "text-left"
                                                }`}
                                            >
                                                {heading}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>

                                <tbody className="bg-white">

                                    {tenders.length > 0 ? (
                                        tenders.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="tender-row border-b border-slate-100 last:border-b-0"
                                            >
                                                <td className="px-4 py-4 text-xs font-semibold text-slate-500">
                                                    {indexOfFirstItem + index + 1}
                                                </td>

                                                <td className="max-w-[260px] px-4 py-4">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                                            <FiFileText size={16} />
                                                        </div>

                                                        <span className="font-bold text-slate-700">
                                                            {item.title}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 text-xs text-slate-600">
                                                    {Number(item.isNew) === 0 ? "No" : "Yes"}
                                                </td>

                                                <td className="px-4 py-4">
                                                    <a
                                                        href={item.documentUrl}
                                                        target="_blank"
                                                        rel="noreferrer"
                                                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                                                    >
                                                        <FiDownload size={14} />
                                                        Download
                                                    </a>
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-600">
                                                    <div className="flex items-center gap-2">
                                                        <FiCalendar className="text-blue-600" />
                                                        {item.startDate || "-"}
                                                    </div>
                                                </td>

                                                <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-600">
                                                    <div className="flex items-center gap-2">
                                                        <FiCalendar className="text-blue-600" />
                                                        {item.endDate || "-"}
                                                    </div>
                                                </td>

                                                <td className="px-4 py-4 text-center">
                                                    <span
                                                        onClick={() => handleStatusChange(item)}
                                                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold ${
                                                            item.pageStatus === "LIVE"
                                                                ? "bg-emerald-50 text-emerald-700"
                                                                : item.pageStatus === "DRAFT"
                                                                    ? "bg-amber-50 text-amber-700"
                                                                    : "bg-red-50 text-red-700"
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                item.pageStatus === "LIVE"
                                                                    ? "bg-emerald-500"
                                                                    : item.pageStatus === "DRAFT"
                                                                        ? "bg-amber-500"
                                                                        : "bg-red-500"
                                                            }`}
                                                        />
                                                        {item.pageStatus || "DRAFT"}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="flex items-center justify-center gap-2">

                                                        <button
                                                            onClick={() => handleEdit(item)}
                                                            title="Edit Tender"
                                                            className="tender-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                                                        >
                                                            <FiEdit2 size={15} />
                                                        </button>

                                                        <button
                                                            onClick={() => handleCorrigendum(item)}
                                                            title="Corrigendum"
                                                            className="tender-btn flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white"
                                                        >
                                                            <FiFileText size={15} />
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                setDeleteId(item.id);
                                                                setShowDeleteModal(true);
                                                            }}
                                                            title="Delete Tender"
                                                            className="tender-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
                                                        >
                                                            <FiTrash2 size={15} />
                                                        </button>

                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td
                                                colSpan="8"
                                                className="py-16 text-center"
                                            >
                                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                                    <FiFileText size={25} />
                                                </div>

                                                <h3 className="mt-3 font-bold text-slate-700">
                                                    No Tender Found
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    No tender records available.
                                                </p>
                                            </td>
                                        </tr>
                                    )}

                                </tbody>
                            </table>
                        </div>

                        {/* PAGINATION */}

                        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-4 md:flex-row">

                            <p className="text-xs text-slate-500">
                                Showing
                                <span className="mx-1 font-bold text-slate-700">
                                    {totalElements === 0 ? 0 : indexOfFirstItem + 1}
                                </span>
                                to
                                <span className="mx-1 font-bold text-slate-700">
                                    {Math.min(indexOfLastItem, totalElements)}
                                </span>
                                of
                                <span className="mx-1 font-bold text-slate-700">
                                    {totalElements}
                                </span>
                                entries
                            </p>

                            {totalPages > 0 && (
                                <div className="flex flex-wrap items-center justify-center gap-2">

                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(currentPage - 1)}
                                        className="tender-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
                                    >
                                        Prev
                                    </button>

                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`tender-btn rounded-xl px-4 py-2.5 text-xs font-bold ${
                                                currentPage === i + 1
                                                    ? "bg-gradient-to-r from-[#17365d] to-[#285888] text-white shadow-md shadow-blue-900/10"
                                                    : "border border-slate-200 bg-white text-slate-600 hover:bg-blue-50"
                                            }`}
                                        >
                                            {i + 1}
                                        </button>
                                    ))}

                                    <button
                                        disabled={currentPage === totalPages}
                                        onClick={() => setCurrentPage(currentPage + 1)}
                                        className="tender-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
                                    >
                                        Next
                                    </button>

                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* ADD / EDIT MODAL */}

            {showModal && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
                    onClick={() => {
                        setShowModal(false);
                        setEditId(null);
                    }}
                >
                    <div
                        className="tender-panel tender-modal w-full max-w-3xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* HEADER */}

                        <div className="tender-header flex items-center justify-between px-5 py-5 md:px-6">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                    <FiEdit2 size={14} />
                                    <span>Tender Details</span>
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    {editId ? "Edit Tender" : "Add Tender"}
                                </h2>

                                <p className="mt-1.5 text-xs text-blue-100/80">
                                    Fill in the tender information
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="tender-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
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
                                            <FiFileText size={15} />
                                        </span>
                                        TITLE
                                    </label>

                                    <input
                                        type="text"
                                        value={selectedContent.title}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                title: e.target.value.replace(
                                                    /[^a-zA-Z0-9\s()]/g,
                                                    ""
                                                ),
                                            })
                                        }
                                        placeholder="Enter tender title"
                                        className={inputClass}
                                    />
                                </div>

                                {/* IS NEW */}

                                <div>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiCheckCircle size={15} />
                                        </span>
                                        IS NEW
                                    </label>

                                    <select
                                        value={selectedContent.isNew}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                isNew: e.target.value,
                                            })
                                        }
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="1">Yes</option>
                                        <option value="0">No</option>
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
                                        value={selectedContent.pageStatus}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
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
                                        value={selectedContent.startDate}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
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
                                        value={selectedContent.endDate}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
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
                                        rows="5"
                                        value={selectedContent.description}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                description: e.target.value.replace(
                                                    /[^a-zA-Z0-9\s.,]/g,
                                                    ""
                                                ),
                                            })
                                        }
                                        placeholder="Write description..."
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                {/* FILE */}

                                <div className="md:col-span-2">
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiUploadCloud size={15} />
                                        </span>
                                        UPLOAD FILE
                                    </label>

                                    <div className="tender-upload rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 px-5 py-7">
                                        <div className="flex flex-col items-center justify-center text-center">
                                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-2xl text-[#17365d]">
                                                <FiUploadCloud />
                                            </div>

                                            <p className="mt-4 text-sm font-bold text-slate-700">
                                                Click to upload file
                                            </p>

                                            <p className="mt-1.5 text-xs text-slate-400">
                                                Select your tender document
                                            </p>

                                            <input
                                                type="file"
                                                onChange={(e) =>
                                                    setSelectedContent({
                                                        ...selectedContent,
                                                        file: e.target.files[0],
                                                    })
                                                }
                                                className="mt-4 w-full cursor-pointer text-xs text-slate-500"
                                            />
                                        </div>
                                    </div>
                                </div>

                            </div>

                            {/* FOOTER BUTTONS */}

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                                <button
                                    onClick={() => {
                                        setShowModal(false);
                                        setEditId(null);
                                    }}
                                    className="tender-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={handleSubmit}
                                    className="tender-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                                >
                                    <FiCheckCircle size={17} />

                                    {editId ? "Update Tender" : "Publish Tender"}

                                    <FiArrowUpRight size={16} />
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* CORRIGENDUM MODAL */}

            {showCorrigendumModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
                    <div className="tender-panel tender-modal w-full max-w-lg overflow-hidden">

                        <div className="tender-header flex items-center justify-between px-5 py-5">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                    <FiFileText size={14} />
                                    <span>Tender Update</span>
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    Issue Corrigendum
                                </h2>

                                <p className="mt-1 text-xs text-blue-100/80">
                                    Update tender dates and document
                                </p>
                            </div>

                            <button
                                onClick={() => setShowCorrigendumModal(false)}
                                className="tender-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                            >
                                <FiX size={18} />
                            </button>
                        </div>

                        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">

                            {/* TITLE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiFileText size={15} />
                                    </span>
                                    TITLE
                                </label>

                                <input
                                    type="text"
                                    value={selectedContent.title}
                                    onChange={(e) =>
                                        setSelectedContent({
                                            ...selectedContent,
                                            title: e.target.value.replace(
                                                /[^a-zA-Z0-9\s()]/g,
                                                ""
                                            ),
                                        })
                                    }
                                    placeholder="Enter title"
                                    className={inputClass}
                                />
                            </div>

                            {/* REVISED PUBLISH DATE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    REVISED PUBLISH DATE
                                </label>

                                <input
                                    type="date"
                                    value={selectedContent.startDate}
                                    onChange={(e) =>
                                        setSelectedContent({
                                            ...selectedContent,
                                            startDate: e.target.value,
                                        })
                                    }
                                    className={inputClass}
                                />
                            </div>

                            {/* REVISED ARCHIVE DATE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiCalendar size={15} />
                                    </span>
                                    REVISED ARCHIVE DATE
                                </label>

                                <input
                                    type="date"
                                    value={selectedContent.endDate}
                                    min={selectedContent.startDate}
                                    onChange={(e) =>
                                        setSelectedContent({
                                            ...selectedContent,
                                            endDate: e.target.value,
                                        })
                                    }
                                    className={inputClass}
                                />
                            </div>

                            {/* UPLOAD FILE */}

                            <div>
                                <label className={labelClass}>
                                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                        <FiUploadCloud size={15} />
                                    </span>
                                    UPLOAD FILE
                                </label>

                                <div className="tender-upload rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/40 p-5">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl text-[#17365d]">
                                            <FiUploadCloud />
                                        </div>

                                        <p className="mt-3 text-sm font-bold text-slate-700">
                                            Click to upload document
                                        </p>

                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setSelectedContent({
                                                    ...selectedContent,
                                                    file: e.target.files[0],
                                                })
                                            }
                                            className="mt-3 w-full text-xs text-slate-500"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* BUTTONS */}

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                                <button
                                    onClick={() => setShowCorrigendumModal(false)}
                                    className="tender-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={submitCorrigendum}
                                    className="tender-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                                >
                                    <FiCheckCircle size={16} />
                                    Submit Corrigendum
                                    <FiArrowUpRight size={16} />
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* DELETE MODAL */}

            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
                    <div className="tender-modal w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500">
                            <FiTrash2 />
                        </div>

                        <h3 className="mt-5 text-center text-xl font-bold text-slate-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to delete this tender item?
                        </p>

                        <div className="mt-7 flex gap-3">

                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="tender-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="tender-btn flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-600 hover:shadow-lg"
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

export default Tender;
