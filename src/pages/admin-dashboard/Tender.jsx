
import { useState, useEffect } from "react";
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
        "w-full px-4 py-2 transition border border-gray-300 outline-none rounded-xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100";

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
        <div className="p-2 bg-[#f3f6fb]">

            {/* DELETE MODAL */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl">

                        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-3 bg-red-100 rounded-full">
                            <span className="text-4xl text-red-500">
                                🗑
                            </span>
                        </div>

                        <h3 className="text-2xl font-bold text-center text-gray-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-center text-gray-500">
                            Are you sure you want to delete this tender item?
                        </p>

                        <div className="flex gap-3 mt-5">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="w-1/2 py-2 font-medium transition border border-gray-300 rounded-xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={() => handleDelete(deleteId)}
                                className="w-1/2 py-2 font-semibold text-white transition bg-red-500 rounded-xl hover:bg-red-600"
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
                    <div className="relative w-full max-w-3xl overflow-hidden bg-white shadow-2xl rounded-2xl animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#142d4d] via-[#204d7e] to-[#2e6394]">

                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    {editId ? "Edit Tender" : "Add Tender"}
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
                        <div className="max-h-[75vh] overflow-y-auto px-5 py-5">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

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
                                        className={inputClass}
                                    />
                                </div>

                                {/* IS NEW */}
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
                                        className={inputClass}
                                    >
                                        <option value="">--Select--</option>
                                        <option value="1">Yes</option>
                                        <option value="0">No</option>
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
                                        className={inputClass}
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
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Publish Date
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
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Archive Date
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
                                        className={`${inputClass} resize-none`}
                                    />
                                </div>

                                {/* FILE */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Upload File
                                    </label>

                                    <div className="p-4 border-2 border-gray-300 border-dashed rounded-xl">
                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setSelectedContent({
                                                    ...selectedContent,
                                                    file: e.target.files[0],
                                                })
                                            }
                                            className="w-full text-sm"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-slate-200 bg-slate-50">

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="px-4 py-2 font-medium transition border border-gray-300 rounded-xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 font-semibold text-white transition bg-[#17365d] rounded-xl hover:bg-[#244b7b]"
                            >
                                {editId ? "Update Tender" : "Publish Tender"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* CORRIGENDUM MODAL */}
            {showCorrigendumModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                    <div className="w-full max-w-lg overflow-hidden bg-white shadow-2xl rounded-2xl">

                        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-[#142d4d] to-[#2e6394]">
                            <h2 className="text-xl font-bold text-white">
                                Issue Corrigendum
                            </h2>

                            <button
                                onClick={() => setShowCorrigendumModal(false)}
                                className="flex items-center justify-center w-9 h-9 text-2xl text-white rounded-full hover:bg-white/20"
                            >
                                ×
                            </button>
                        </div>

                        <div className="p-6">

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
                                placeholder="Enter title"
                                className={`${inputClass} mb-4`}
                            />

                            <label className="block mb-2 text-sm font-semibold text-gray-700">
                                Revised Publish Date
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
                                className={`${inputClass} mb-4`}
                            />

                            <label className="block mb-2 text-sm font-semibold text-gray-700">
                                Revised Archive Date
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
                                className={`${inputClass} mb-4`}
                            />

                            <label className="block mb-2 text-sm font-semibold text-gray-700">
                                Upload File
                            </label>

                            <div className="p-4 mb-5 border-2 border-gray-300 border-dashed rounded-xl">
                                <input
                                    type="file"
                                    onChange={(e) =>
                                        setSelectedContent({
                                            ...selectedContent,
                                            file: e.target.files[0],
                                        })
                                    }
                                    className="w-full text-sm"
                                />
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    onClick={() => setShowCorrigendumModal(false)}
                                    className="px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={submitCorrigendum}
                                    className="px-4 py-2 font-semibold text-white bg-[#17365d] rounded-xl hover:bg-[#244b7b]"
                                >
                                    Submit Corrigendum
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN CARD */}
            <div className="overflow-hidden bg-white border border-slate-200 rounded-2xl shadow-sm">

                {/* HEADER */}
                <div className="flex items-center justify-between px-4 py-4 bg-gradient-to-r from-[#142d4d] via-[#204d7e] to-[#2e6394]">

                    <div>
                        <h2 className="text-2xl font-bold text-white md:text-3xl">
                            Tender Management
                        </h2>

                        <p className="mt-1 text-sm text-blue-100">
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
                        className="px-4 py-2 text-sm font-semibold text-[#17365d] transition bg-white rounded-xl hover:bg-blue-50"
                    >
                        + Add Tender
                    </button>
                </div>

                {/* FILTERS */}
                <div className="grid grid-cols-1 gap-3 p-4 border-b border-slate-200 md:grid-cols-4">

                    <div>
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                            Title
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
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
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
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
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
                            onClick={resetFilters}
                            className="w-full px-4 py-2 font-semibold text-white transition bg-[#17365d] rounded-xl hover:bg-[#244b7b]"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px] text-sm">

                        <thead className="bg-gradient-to-r from-[#17365d] to-[#285888]">
                            <tr className="text-white">
                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    S.NO
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    TITLE
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    IS NEW
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    DOWNLOAD
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    PUBLISHED DATE
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    ARCHIVE DATE
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    STATUS
                                </th>

                                <th className="px-4 py-3 text-left text-xs font-semibold">
                                    ACTION
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {tenders.length > 0 ? (
                                tenders.map((item, index) => (
                                    <tr
                                        key={item.id}
                                        className="transition border-b border-slate-100 hover:bg-blue-50/50"
                                    >
                                        <td className="px-4 py-3 text-gray-700">
                                            {indexOfFirstItem + index + 1}
                                        </td>

                                        <td className="px-4 py-3 font-medium text-gray-800">
                                            {item.title}
                                        </td>

                                        <td className="px-4 py-3 text-gray-700">
                                            {Number(item.isNew) === 0 ? "No" : "Yes"}
                                        </td>

                                        <td className="px-4 py-3">
                                            <a
                                                href={item.documentUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="font-medium text-[#285888] underline hover:text-[#17365d]"
                                            >
                                                Download
                                            </a>
                                        </td>

                                        <td className="px-4 py-3 text-gray-700">
                                            {item.startDate || "-"}
                                        </td>

                                        <td className="px-4 py-3 text-gray-700">
                                            {item.endDate || "-"}
                                        </td>

                                        <td className="px-4 py-3">
                                            <span
                                                onClick={() => handleStatusChange(item)}
                                                className={`cursor-pointer px-3 py-1 text-xs rounded-full font-semibold ${
                                                    item.pageStatus === "LIVE"
                                                        ? "bg-green-100 text-green-700"
                                                        : item.pageStatus === "DRAFT"
                                                            ? "bg-amber-100 text-amber-700"
                                                            : "bg-red-100 text-red-700"
                                                }`}
                                            >
                                                {item.pageStatus || "DRAFT"}
                                            </span>
                                        </td>

                                        <td className="px-4 py-3">
                                            <div className="flex items-center gap-2">

                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="px-3 py-1.5 text-xs font-medium text-white bg-[#285888] rounded-lg hover:bg-[#17365d]"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() => handleCorrigendum(item)}
                                                    className="px-3 py-1.5 text-xs font-medium text-white bg-[#244b7b] rounded-lg hover:bg-[#17365d]"
                                                >
                                                    Corrigendum
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setDeleteId(item.id);
                                                        setShowDeleteModal(true);
                                                    }}
                                                    className="px-3 py-1.5 text-xs font-medium text-white bg-red-500 rounded-lg hover:bg-red-600"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="8"
                                        className="py-8 text-center text-gray-400"
                                    >
                                        No Tender Found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    {/* PAGINATION */}
                    <div className="flex flex-col items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 md:flex-row">

                        <p className="text-sm text-gray-600">
                            Showing{" "}
                            <span className="font-semibold">
                                {totalElements === 0 ? 0 : indexOfFirstItem + 1}
                            </span>{" "}
                            to{" "}
                            <span className="font-semibold">
                                {Math.min(indexOfLastItem, totalElements)}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold">
                                {totalElements}
                            </span>{" "}
                            entries
                        </p>

                        {totalPages > 0 && (
                            <div className="flex items-center gap-2">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() => setCurrentPage(currentPage - 1)}
                                    className="px-4 py-2 text-sm border border-slate-300 rounded-lg disabled:opacity-50 hover:bg-slate-50"
                                >
                                    Prev
                                </button>

                                {[...Array(totalPages)].map((_, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setCurrentPage(i + 1)}
                                        className={`px-4 py-2 text-sm rounded-lg transition ${
                                            currentPage === i + 1
                                                ? "bg-[#17365d] text-white"
                                                : "border border-slate-300 hover:bg-blue-50"
                                        }`}
                                    >
                                        {i + 1}
                                    </button>
                                ))}

                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() => setCurrentPage(currentPage + 1)}
                                    className="px-4 py-2 text-sm border border-slate-300 rounded-lg disabled:opacity-50 hover:bg-slate-50"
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

export default Tender;
