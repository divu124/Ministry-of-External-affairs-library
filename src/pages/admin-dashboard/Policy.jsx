import { useState, useEffect } from "react";
import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";

const Policy = () => {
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
    const contentType = "POLICY";
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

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
                endDate: filters.archiveDate || undefined
            }
        })
            .then(response => {
                let { content, totalElements, pageSize, totalPages } = response.data;
                setTenders(content);
                setTotalElements(totalElements);
                setPageSize(pageSize);
                setTotalPages(totalPages);
            })
            .catch(error => console.log("ERROR: ", error));
    };

    useEffect(() => {
        fetchTenders();
    }, [currentPage]);

    // ================= PAGINATION =================
    const indexOfLastItem = currentPage * pageSize;

    const indexOfFirstItem = indexOfLastItem - pageSize;

    // ================= DELETE =================
    const handleDelete = async (contentId) => {
        await RESTClient.patch("cms/admin/content/delete?contentId=" + contentId)
            .then(response => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchTenders();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    // ================= STATUS =================
    const handleStatusChange = async (item) => {

    };

    // ================= SUBMIT =================
    const handleSubmit = async () => {
        const formData = new FormData();
        let payload = { ...selectedContent, contentType: contentType }
        formData.append("file", selectedContent.file);
        delete payload.file;
        formData.append("request", new Blob([JSON.stringify(payload)], { type: "application/json" }));
        await RESTClient.postFormData("/cms/admin/content", formData)
            .then(response => {
                toast.success(response.data);
                setShowModal(prev => !prev);
                fetchTenders();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    // ================= EDIT =================
    const handleEdit = (item) => {
        setEditId(item.id);
        setSelectedContent({
            id: item.id,
            title: item.title || "",
            description: item.description || "",
            isNew: Number(item.isNew) == 0 ? "0" : "1" || "",
            contentType: item.contentType,
            pageStatus: item.pageStatus || "",
            startDate: item.startDate || "",
            endDate: item.endDate || item.endDate || "",
            file: null,
        });

        setShowModal(true);
    };
    const handleCorrigendum = (item) => {
        setSelectedContent({
            ...item,
            originalStartDate: item.startDate,
            originalEndDate: item.endDate,
            startDate: item.startDate || "",
            endDate: item.endDate || ""
        });

        setShowCorrigendumModal(true);
    };

    const submitCorrigendum = async () => {
        if (!selectedContent.title || !selectedContent.title) {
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
                endDate: selectedContent.endDate
            };
            const formData = new FormData();
            formData.append("request", new Blob([JSON.stringify(payload)], { type: "application/json" }));
            formData.append("file", selectedContent.file);
            const response = await RESTClient.postFormData(`cms/admin/content/corrigendum`, formData);

            toast.success(response.data);
            setShowCorrigendumModal(false);
            fetchTenders();

        } catch (error) {
            console.error(error);
            alert("Unable to submit corrigendum.");
        }
    };
    return (
        <div className="policy-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">
            <style>{`
                .policy-panel {
                    border: 1px solid #e8edf5;
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
                    transition: box-shadow .3s ease;
                }

                .policy-panel:hover {
                    box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
                }

                .policy-header {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                }

                .policy-header::after {
                    content: "";
                    position: absolute;
                    width: 190px;
                    height: 190px;
                    border: 1px solid rgba(255,255,255,.12);
                    border-radius: 50%;
                    right: -50px;
                    top: -105px;
                    box-shadow: 0 0 0 24px rgba(255,255,255,.035), 0 0 0 48px rgba(255,255,255,.025);
                    pointer-events: none;
                }

                .policy-table tbody tr {
                    transition: background-color .2s ease;
                }

                .policy-table tbody tr:hover {
                    background-color: #f5f8fc;
                }

                @media (prefers-reduced-motion: reduce) {
                    .policy-panel,
                    .policy-table tbody tr {
                        transition: none;
                    }
                }
            `}</style>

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
                            delete this news item?
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() => setShowDeleteModal(false)}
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

            {/* ADD / EDIT MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-[#142d4d] to-[#2e6394] rounded-t-3xl">

                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    {editId
                                        ? "Edit Policy"
                                        : "Add Policy"}
                                </h3>

                                <p className="mt-1 text-sm text-blue-100">
                                    Fill all required details
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="flex items-center justify-center w-10 h-10 text-2xl text-white transition rounded-full hover:bg-white/20"
                            >
                                ×
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="max-h-[75vh] overflow-y-auto px-5 py-4">

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                                {/* TITLE */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Title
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
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    />
                                </div>

                                {/* CATEGORY */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Is New
                                    </label>

                                    <select
                                        value={selectedContent.isNew}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                isNew: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    >
                                        <option value="">
                                            --Select--
                                        </option>

                                        <option value="1">
                                            Yes
                                        </option>

                                        <option value="0">
                                            No
                                        </option>
                                    </select>

                                </div>

                                {/* STATUS */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Status
                                    </label>

                                    <select
                                        value={selectedContent.pageStatus}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                pageStatus: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    >
                                        {pageStatusList.map((status) => (
                                            <option key={status.key} value={status.value}>
                                                {status.value}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* PUBLISH DATE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Publish Date
                                    </label>

                                    <input
                                        type="date"
                                        value={selectedContent.startDate}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                startDate:
                                                    e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    />
                                </div>

                                {/* ARCHIVE DATE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Archive Date
                                    </label>

                                    <input
                                        type="date"
                                        value={selectedContent.endDate}
                                        onChange={(e) =>
                                            setSelectedContent({
                                                ...selectedContent,
                                                endDate:
                                                    e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Description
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
                                        className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none resize-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    />
                                </div>

                                {/* FILE */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Upload File
                                    </label>

                                    <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl">
                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setSelectedContent({
                                                    ...selectedContent,
                                                    file:
                                                        e.target.files[0],
                                                })
                                            }
                                            className="w-full text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50 rounded-b-3xl">

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="px-4 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 font-semibold text-white transition bg-[#244b7b] rounded-2xl hover:bg-[#17365d]"
                            >
                                {editId
                                    ? "Update Tender"
                                    : "Publish Tender"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Corrigendum MODAL */}
            {showCorrigendumModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                    <div className="w-full max-w-lg p-6 bg-white rounded-2xl">

                        <h2 className="mb-5 text-xl font-semibold">
                            Issue Corrigendum
                        </h2>

                        <div className="md:col-span-2">
                            <label className="block mb-2 text-sm font-semibold text-gray-700">
                                Title
                            </label>

                            <input
                                type="text"
                                value={selectedContent.title}
                                onChange={(e) =>
                                    setSelectedContent({
                                        ...selectedContent,
                                        title: e.target.value.replace(/[^a-zA-Z0-9\s()]/g, ""),
                                    })
                                }
                                placeholder="Enter title"
                                className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                            />
                        </div>

                        {/* Publish Date */}
                        <label className="block mb-2 font-medium">
                            Revised Publish Date
                        </label>

                        <input
                            type="date"
                            value={selectedContent.startDate}
                            onChange={(e) =>
                                setSelectedContent({
                                    ...selectedContent,
                                    startDate: e.target.value
                                })
                            }
                            className="w-full px-4 py-2 mb-4 border rounded-xl"
                        />

                        {/* Archive Date */}
                        <label className="block mb-2 font-medium">
                            Revised Archive Date
                        </label>

                        <input
                            type="date"
                            value={selectedContent.endDate}
                            min={selectedContent.startDate}
                            onChange={(e) =>
                                setSelectedContent({
                                    ...selectedContent,
                                    endDate: e.target.value
                                })
                            }
                            className="w-full px-4 py-2 mb-5 border rounded-xl"
                        />

                        {/* FILE */}
                        <div className="md:col-span-2 mb-2">
                            <label className="block mb-2 text-sm font-semibold text-gray-700">
                                Upload File
                            </label>

                            <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl">
                                <input
                                    type="file"
                                    onChange={(e) =>
                                        setSelectedContent({
                                            ...selectedContent,
                                            file:
                                                e.target.files[0],
                                        })
                                    }
                                    className="w-full text-sm"
                                />
                            </div>
                        </div>

                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowCorrigendumModal(false)}
                                className="px-4 py-2 border rounded-lg"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={submitCorrigendum}
                                className="px-4 py-2 text-white bg-[#244b7b] rounded-lg"
                            >
                                Submit Corrigendum
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN CARD */}
            <div className="policy-panel overflow-hidden">
                {/* HEADER */}
                <div className="policy-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                            Policy Management
                        </h2>
                    </div>

                    <button
                        onClick={() => {
                            setEditId(null);

                            setSelectedContent({
                                title: "",
                                description: "",
                                isNew: "",
                                pageStatus: "",
                                startDate: "",
                                endDate: "",
                                file: null,
                            });

                            setShowModal(true);
                        }}
                        className="relative z-10 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 md:text-sm"
                    >
                        + Add Policy
                    </button>
                </div>

                {/* SEARCH */}
                {/* FILTERS */}
                <div className="grid grid-cols-1 gap-4 border-b border-slate-100 bg-slate-50/60 p-4 md:grid-cols-4 md:p-5">

                    {/* TITLE */}
                    <div>
                        <label className="block mb-2 text-[13px] font-bold tracking-wide text-slate-700">
                            Title
                        </label>

                        <input
                            type="text"
                            placeholder="Search title..."
                            value={filters.title}
                            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                        />
                    </div>

                    {/* PUBLISHED DATE */}
                    <div>
                        <label className="block mb-2 text-[13px] font-bold tracking-wide text-slate-700">
                            Published Date
                        </label>

                        <input
                            type="date"
                            value={filters.publishDate}
                            onChange={(e) => setFilters({ ...filters, title: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                        />
                    </div>

                    {/* ARCHIVE DATE */}
                    <div>
                        <label className="block mb-2 text-[13px] font-bold tracking-wide text-slate-700">
                            Archive Date
                        </label>

                        <input
                            type="date"
                            value={filters.archiveDate}
                            onChange={(e) => setFilters({ ...filters, archiveDate: e.target.value })}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                        />
                    </div>

                    {/* RESET BUTTON */}
                    <div className="flex items-end">
                        <button
                            onClick={() => {
                                setFilters({
                                    title: "",
                                    publishDate: null,
                                    archiveDate: null
                                })
                            }}
                            className="w-full rounded-xl bg-[#244b7b] px-4 py-2.5 font-semibold text-white transition hover:bg-[#17365d]"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">
                    <table className="policy-table w-full min-w-[900px]">
                        <thead className="bg-[#17365d]">
                            <tr className="text-xs font-bold tracking-wide text-blue-50">
                                <th className="px-4 py-2.5 text-left">
                                    S.NO
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    TITLE
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    IS NEW
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    DOWNLOAD
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    PUBLISHED DATE
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    ARCHIVE DATE
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    STATUS
                                </th>

                                <th className="px-4 py-2.5 text-left">
                                    ACTION
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {tenders.map(
                                (item, index) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-slate-100"
                                    >
                                        <td className="px-4 py-2.5">
                                            {indexOfFirstItem + index + 1}
                                        </td>

                                        <td className="px-4 py-2.5">
                                            {item.title}
                                        </td>

                                        <td className="px-4 py-2.5">
                                            {Number(item.isNew) == 0 ? "No" : "Yes"}
                                        </td>

                                        <td className="px-4 py-2.5">
                                            <a
                                                href={item.documentUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-blue-600 underline"
                                            >
                                                Download
                                            </a>
                                        </td>

                                        <td className="px-4 py-2.5">
                                            {item.startDate || "-"}
                                        </td>

                                        <td className="px-4 py-2.5">
                                            {item.endDate || "-"}
                                        </td>

                                        <td className="px-4 py-2.5">
                                            <span
                                                onClick={() => handleStatusChange(item)}
                                                className={`cursor-pointer px-3 py-1 text-xs rounded-md font-medium ${item.pageStatus === "PUBLISH"
                                                    ? "bg-green-100 text-green-700"
                                                    : item.pageStatus === "DRAFT"
                                                        ? "bg-blue-100 text-blue-800"
                                                        : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {item.pageStatus ||
                                                    "DRAFT"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-2.5">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="px-3 py-1 text-white bg-blue-500 rounded-lg"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleCorrigendum(item)}
                                                    className="px-3 py-1 text-sm text-white bg-[#244b7b] rounded-lg"
                                                >
                                                    Corrigendum
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        setDeleteId(item.id);
                                                        setShowDeleteModal(true);
                                                    }}
                                                    className="px-3 py-1 text-white bg-red-500 rounded-lg"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>

                    {/* SHOWING */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-t">

                        <p className="text-sm text-gray-600">
                            Showing{" "}
                            <span className="font-semibold">
                                {indexOfFirstItem + 1}
                            </span>{" "}
                            to{" "}
                            <span className="font-semibold">
                                {Math.min(
                                    indexOfLastItem,
                                    totalElements
                                )}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold">
                                {totalElements}
                            </span>{" "}
                            entries
                        </p>

                        {/* PAGINATION */}
                        {totalPages > 1 && (
                            <div className="flex items-center gap-2">
                                <button
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage(
                                            currentPage - 1
                                        )
                                    }
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                                >
                                    Prev
                                </button>

                                {[...Array(totalPages)].map(
                                    (_, i) => (
                                        <button
                                            key={i}
                                            onClick={() =>
                                                setCurrentPage(i + 1)
                                            }
                                            className={`px-4 py-2 rounded-lg ${currentPage === i + 1
                                                ? "bg-[#244b7b] text-white"
                                                : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                                                }`}
                                        >
                                            {i + 1}
                                        </button>
                                    )
                                )}

                                <button
                                    disabled={
                                        currentPage === totalPages
                                    }
                                    onClick={() =>
                                        setCurrentPage(
                                            currentPage + 1
                                        )
                                    }
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
                                >
                                    Next
                                </button>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Policy;