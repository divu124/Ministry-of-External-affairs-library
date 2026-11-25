
import { useEffect, useState } from "react";
import adminAPI from "../../api/AdminAPI";
import { config } from "../../constants";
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

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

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
        await RESTClient.get("/cms/admin/news", {
            params: {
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
                setNewsList(content);
                setPageSize(pageSize);
                setTotalPages(totalPages);
                setTotalElements(totalElements);
            })
            .catch(error => console.error("ERROR: ", error))
    };

    useEffect(() => {
        setCurrentPage(1);
    }, [filters]);

    // ================= PAGINATION =================

    const indexOfLastItem = currentPage * pageSize;
    const indexOfFirstItem = indexOfLastItem - pageSize;

    // ================= RESET =================

    const resetForm = () => {
        setFormData({
            id: "",
            title: "",
            lang: "",
            contentType: "",
            publishDate: "",
            archiveDate: "",
            description: "",
            file: null,
            pageStatus: "LIVE",
        });

        setActive(0);
    };

    // ================= OPEN ADD =================

    const handleAddNew = () => {
        resetForm();
        setShowModal(true);
    };

    // DELETE
    const handleDelete = async (id) => {
        await RESTClient.patch("cms/admin/news/delete?newsId=" + id)
            .then(response => {
                toast.success(response.data);
                setShowDeleteModal(false);
                fetchNews();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    // ================= EDIT =================

    const handleEdit = (item) => {
        setActive(item.id);

        setFormData({
            id: item.id,
            title: item.title || "",
            lang: item.lang || "",
            contentType: item.contentType || "",
            startDate: item.startDate || "",
            endDate: item.endDate || "",
            description: item.description || "",
            file: null,
            pageStatus: item.pageStatus || item.status || "LIVE",
        });

        setShowModal(true);
    };

    // ================= SUBMIT =================

    const handleSubmit = async () => {
        if (!formData.lang) {
            toast.error("Please select language");
            return;
        }

        const payload = new FormData();

        if (formData.file) {
            payload.append("file", formData.file);
        }

        const { file, ...requestData } = formData;

        payload.append(
            "request",
            new Blob([JSON.stringify(requestData)], {
                type: "application/json"
            })
        );

        await RESTClient.postFormData("/cms/admin/news", payload)
            .then(response => {
                toast.success(response.data);
                setShowModal(false);
                resetForm();
                fetchNews();
            })
            .catch(error => console.error("ERROR: ", error));
    };

    return (
        <div className="min-h-screen p-2 bg-[#f3f6fb]">

            {/* MAIN CARD */}
            <div className="overflow-hidden bg-white rounded-md shadow-sm border border-slate-200 rounded-xl">

                {/* HEADER */}
                <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#142d4d] via-[#204d7e] to-[#2e6394]">

                    <h2 className="text-2xl font-bold text-white">
                        Announcements
                    </h2>

                    <button
                        onClick={handleAddNew}
                        className="px-4 py-2 text-sm font-semibold text-[#17365d] transition bg-white rounded-md hover:bg-blue-50"
                    >
                        + Add News
                    </button>
                </div>

                {/* FILTERS */}
                <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-4">

                    {/* TITLE */}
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
                            className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-xl focus:border-[#244b7b] focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* PUBLISHED DATE */}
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
                            className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-xl focus:border-[#244b7b] focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* ARCHIVE DATE */}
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
                            className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-xl focus:border-[#244b7b] focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    {/* BUTTON */}
                    <div className="flex items-end">
                        <button
                            onClick={() => {
                                setFilters({
                                    title: "",
                                    publishDate: "",
                                    archiveDate: "",
                                });
                                setCurrentPage(1);
                            }}
                            className="px-4 py-2 font-semibold text-white transition bg-[#17365d] rounded-xl hover:bg-[#244b7b]"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">
                    <table className="w-full">

                        <thead className="bg-[#17365d]">
                            <tr className="text-sm font-semibold text-white">
                                <th className="px-4 py-2.5 text-left">S.NO</th>
                                <th className="px-4 py-2.5 text-left">TITLE</th>
                                <th className="px-4 py-2.5 text-left">CATEGORY</th>
                                <th className="px-4 py-2.5 text-left">DOWNLOAD</th>
                                <th className="px-4 py-2.5 text-left">PUBLISH DATE</th>
                                <th className="px-4 py-2.5 text-left">ARCHIVE DATE</th>
                                <th className="px-4 py-2.5 text-left">STATUS</th>
                                <th className="px-4 py-2.5 text-left">ACTION</th>
                            </tr>
                        </thead>

                        <tbody>
                            {newsList.map((item, index) => (
                                <tr
                                    key={item.id}
                                    className="border-b border-slate-100 transition hover:bg-slate-50"
                                >
                                    <td className="px-4 py-2.5">
                                        {indexOfFirstItem + index + 1}
                                    </td>

                                    <td className="px-4 py-2.5 font-medium">
                                        {item.title}
                                    </td>

                                    <td className="px-4 py-2.5">
                                        {item.contentType || "-"}
                                    </td>

                                    <td className="px-4 py-2.5">
                                        {item.documentUrl ? (
                                            <a
                                                href={item.documentUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="text-[#244b7b] underline hover:text-[#142d4d]"
                                            >
                                                Download
                                            </a>
                                        ) : "-"}
                                    </td>

                                    <td className="px-4 py-2.5">
                                        {item.startDate || "-"}
                                    </td>

                                    <td className="px-4 py-2.5">
                                        {item.endDate || "-"}
                                    </td>

                                    <td className="px-4 py-2.5">
                                        <span
                                            className={`px-3 py-1 text-xs rounded-md font-medium ${
                                                item.pageStatus === "PUBLISH" ||
                                                item.pageStatus === "LIVE"
                                                    ? "bg-green-100 text-green-700"
                                                    : item.pageStatus === "DRAFT"
                                                        ? "bg-amber-100 text-amber-700"
                                                        : "bg-red-100 text-red-700"
                                            }`}
                                        >
                                            {item.pageStatus || "N/A"}
                                        </span>
                                    </td>

                                    <td className="px-4 py-2.5">
                                        <div className="flex items-center gap-2">

                                            {/* EDIT */}
                                            <button
                                                onClick={() => handleEdit(item)}
                                                className="px-3 py-1 text-sm text-white bg-[#285888] rounded-lg transition hover:bg-[#17365d]"
                                            >
                                                Edit
                                            </button>

                                            {/* DELETE */}
                                            <button
                                                onClick={() => {
                                                    setActive(item.id);
                                                    setDeleteId(item.id);
                                                    setShowDeleteModal(true);
                                                }}
                                                className="px-3 py-1 text-sm text-white bg-red-500 rounded-lg transition hover:bg-red-600"
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* PAGINATION */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-t">

                        <p className="text-sm text-gray-600">
                            Showing{" "}
                            <span className="font-semibold">
                                {totalElements === 0 ? 0 : indexOfFirstItem + 1}
                            </span>
                            {" "} to {" "}
                            <span className="font-semibold">
                                {Math.min(indexOfLastItem, totalElements)}
                            </span>
                            {" "} of {" "}
                            <span className="font-semibold">
                                {totalElements}
                            </span>{" "}
                            entries
                        </p>

                        {totalPages > 0 && (
                            <div className="flex items-center gap-2">

                                <button
                                    disabled={currentPage === 1}
                                    onClick={() =>
                                        setCurrentPage(currentPage - 1)
                                    }
                                    className="px-4 py-2 border rounded-lg disabled:opacity-50"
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
                                                className={`px-4 py-2 rounded-lg transition ${
                                                    currentPage === page
                                                        ? "bg-[#17365d] text-white"
                                                        : "border hover:bg-blue-50"
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        );
                                    })}

                                <button
                                    disabled={currentPage === totalPages}
                                    onClick={() =>
                                        setCurrentPage(currentPage + 1)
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

            {/* ================= MODAL ================= */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-[#142d4d] to-[#285888] rounded-t-3xl">

                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    {active === 0 ? "Add News" : "Edit News"}
                                </h3>

                                <p className="mt-1 text-sm text-blue-100">
                                    Fill all required details
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    resetForm();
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
                                        value={formData.title}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/[^A-Za-z0-9\s()]/g, "");

                                            setFormData({
                                                ...formData,
                                                title: value,
                                            });
                                        }}
                                        placeholder="Enter news title"
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>

                                {/* CATEGORY */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Category
                                    </label>

                                    <input
                                        type="text"
                                        value={formData.contentType}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                contentType: e.target.value.replace(/[^A-Za-z\s()]/g, ""),
                                            })
                                        }
                                        placeholder="Enter category"
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>

                                {/* LANGUAGE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Language
                                    </label>

                                    <select
                                        value={formData.lang}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                lang: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
                                    >
                                        <option value="" disabled>
                                            Select Language
                                        </option>

                                        <option value="hi">
                                            Hindi
                                        </option>

                                        <option value="en">
                                            English
                                        </option>
                                    </select>
                                </div>

                                {/* STATUS */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Status
                                    </label>

                                    <select
                                        value={formData.pageStatus}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                pageStatus: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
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
                                        value={formData.startDate}
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                startDate: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>

                                {/* ARCHIVE DATE */}
                                <div>
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Archive Date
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
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
                                    />
                                </div>

                                {/* DESCRIPTION */}
                                <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Description
                                    </label>

                                    <textarea
                                        rows="5"
                                        value={formData.description}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/[^A-Za-z0-9\s.(),]/g, "");

                                            setFormData({
                                                ...formData,
                                                description: value,
                                            });
                                        }}
                                        placeholder="Write description..."
                                        className="w-full px-4 py-2 transition border border-gray-300 outline-none resize-none rounded-2xl focus:border-[#244b7b] focus:ring-4 focus:ring-blue-100"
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
                                                setFormData({
                                                    ...formData,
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
                        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50 rounded-b-3xl">

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    resetForm();
                                }}
                                className="px-4 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 font-semibold text-white transition bg-[#17365d] rounded-2xl hover:bg-[#244b7b]"
                            >
                                {active === 0 ? "Publish News" : "Update News"}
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
        </div>
    );
};

export default News;
