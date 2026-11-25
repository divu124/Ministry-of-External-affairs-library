// src/pages/admin-dashboard/Who.jsx

import { useEffect, useState } from "react";
import adminAPI from "../../api/AdminAPI";
import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";

const Who = () => {
    const [deleteId, setDeleteId] = useState(null);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [whoData, setWhoData] = useState([]);
    const [search, setSearch] = useState("");
    const [departmentSearch, setDepartmentSearch] = useState("");
    const [designationSearch, setDesignationSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);

    const [errors, setErrors] = useState({});

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [formData, setFormData] = useState({
        department: "",
        name: "",
        designation: "",
        contactNo: "",
        email: "",
        pageStatus: "DRAFT",
    });

    // FETCH
    const fetchWhoData = async () => {
        await RESTClient.get("cms/admin/who-is-who")
            .then(response => setWhoData(response.data))
            .catch(error => console.error("ERROR: ", error));
    };

    useEffect(() => {
        fetchWhoData();
    }, []);

    // SEARCH
    const filteredData = whoData.filter((item) => {
        const nameMatch =
            !search ||
            (item.name || "")
                .toLowerCase()
                .includes(search.toLowerCase());

        const departmentMatch =
            !departmentSearch ||
            (item.department || "")
                .toLowerCase()
                .includes(
                    departmentSearch.toLowerCase()
                );

        const designationMatch =
            !designationSearch ||
            (item.designation || "")
                .toLowerCase()
                .includes(
                    designationSearch.toLowerCase()
                );

        return (
            nameMatch &&
            departmentMatch &&
            designationMatch
        );
    });

    // PAGINATION
    const totalPages = Math.ceil(
        filteredData.length / itemsPerPage,
    );

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const endIndex = startIndex + itemsPerPage;
    const currentData = filteredData.slice(
        startIndex,
        endIndex,
    );

    // SUBMIT
    const handleSubmit = async () => {
        try {
            const params = {
                department: formData.department,
                name: formData.name,
                designation: formData.designation,
                contactNo: formData.contactNo,
                email: formData.email,
                pageStatus: formData.pageStatus,
            };

            const payload = new FormData();

            payload.append("request", new Blob([JSON.stringify(params)], { type: "application/json" }));
            payload.append("file", null);

            await RESTClient.postFormData("/cms/admin/who", payload)
                .then(response => toast.success(response.data))
                .catch(error => console.error("ERROR: ", error));

            setShowModal(false);
            setFormData({
                department: "",
                name: "",
                designation: "",
                contactNo: "",
                email: "",
                pageStatus: "DRAFT",
            });

            fetchWhoData();
        } catch (error) {
            console.log("Submit Error:", error);
        }
    };

    // EDIT
    const handleEdit = (item) => {
        setEditId(item.id);
        setFormData({
            id: item.id,
            department: item.department,
            name: item.name,
            designation: item.designation,
            contactNo: item.contactNo,
            email: item.email,
            pageStatus: item.pageStatus,
        });
        setShowModal(true);
    };

    // DELETE
    const handleDelete = async (id) => {
        await RESTClient.patch("cms/admin/who/delete?whoId=" + id)
                    .then(response => {
                        toast.success(response.data);
                        setShowDeleteModal(false);
                        fetchWhoData();
                    })
                    .catch(error => console.error("ERROR: ", error));
    };

    // STATUS
    const handleStatusChange = async (item) => {
    };

    return (
        <div className="who-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">
            <style>{`
                .who-panel {
                    border: 1px solid #e8edf5;
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
                    transition: box-shadow .3s ease;
                }

                .who-panel:hover {
                    box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
                }

                .who-header {
                    position: relative;
                    overflow: hidden;
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                }

                .who-header::after {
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

                .who-table tbody tr {
                    transition: background-color .2s ease;
                }

                .who-table tbody tr:hover {
                    background-color: #f5f8fc;
                }

                @media (prefers-reduced-motion: reduce) {
                    .who-panel,
                    .who-table tbody tr {
                        transition: none;
                    }
                }
            `}</style>

            <div className="who-panel overflow-hidden">
                {/* HEADER */}
                <div className="who-header flex flex-col gap-3 px-5 py-6 md:flex-row md:items-center md:justify-between md:px-6">
                    <div className="relative z-10">
                        <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                            Who's Who
                        </h2>
                    </div>

                    <button
                        onClick={() => {
                            setShowModal(true);
                            setEditId(null);
                            setFormData({
                                department: "",
                                name: "",
                                designation: "",
                                contactNo: "",
                                email: "",
                                pageStatus: "DRAFT",
                            });
                        }}
                        className="relative z-10 w-full rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50 sm:w-auto md:text-sm"
                    >
                        + Add Member
                    </button>
                </div>

                {/* FILTER */}
                <div className="grid grid-cols-1 gap-4 border-b border-slate-100 bg-slate-50/60 p-4 sm:grid-cols-2 xl:grid-cols-4 md:p-5">
                <input
                    type="text"
                    placeholder="Enter name"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                />

                <input
                    type="text"
                    placeholder="Department"
                    value={departmentSearch}
                    onChange={(e) => {
                        setDepartmentSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                />

                <input
                    type="text"
                    placeholder="Designation"
                    value={designationSearch}
                    onChange={(e) => {
                        setDesignationSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-[#244b7b] focus:ring-4 focus:ring-blue-900/10"
                />

                <button
                    onClick={() => {
                        setSearch("");
                        setDepartmentSearch("");
                        setDesignationSearch("");
                        setCurrentPage(1);
                    }}
                    className="w-full rounded-xl bg-[#244b7b] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#17365d] sm:text-base"
                >
                    Reset Filter
                </button>
            </div>

            {/* TABLE */}
            {/* INDUSTRIES DEPARTMENT */}
            <div className="overflow-hidden bg-white">
                <div className="overflow-x-auto">
                    <table className="who-table w-full min-w-[900px] border-collapse">
                        <thead className="bg-[#17365d]">
                            <tr className="text-xs font-bold tracking-wide text-blue-50">
                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-left">
                                    NAME
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-left">
                                    DEPARTMENT
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-left">
                                    DESIGNATION
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-left">
                                    MOBILE NUMBER
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-left">
                                    EMAIL
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-center">
                                    STATUS
                                </th>

                                <th className="border-b border-blue-900/20 px-4 py-3.5 text-center">
                                    ACTION
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {whoData.map(
                                (item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b border-slate-100"
                                    >
                                        <td className="border-b border-slate-100 px-4 py-3.5 text-sm text-slate-700">
                                            {item.name}
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5 text-sm text-slate-700">
                                            {item.department}
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5 text-sm text-slate-700">
                                            {item.designation}
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5 text-sm text-slate-700">
                                            {item.contactNo || "-"}
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5 text-sm text-slate-700">
                                            {item.email || "-"}
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5 text-center">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-bold ${item.status === "LIVE"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-blue-100 text-blue-800"
                                                    }`}
                                            >
                                                {item.pageStatus}
                                            </span>
                                        </td>

                                        <td className="border-b border-slate-100 px-4 py-3.5">
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        handleEdit(item)
                                                    }
                                                    className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>{
                                                        setDeleteId(item.id);
                                                        setShowDeleteModal(true);
                                                    } }
                                                    className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ),
                            )}
                        </tbody>
                    </table>
                </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-100 p-4">

                    <button
                        onClick={() =>
                            setCurrentPage((prev) =>
                                prev > 1 ? prev - 1 : 1
                            )
                        }
                        disabled={currentPage === 1}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${currentPage === 1
                            ? "cursor-not-allowed bg-slate-100 text-slate-400"
                            : "bg-[#244b7b] text-white hover:bg-[#17365d]"
                            }`}
                    >
                        Prev
                    </button>

                    {[...Array(totalPages)].map(
                        (_, index) => (
                            <button
                                key={index}
                                onClick={() =>
                                    setCurrentPage(index + 1)
                                }
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${currentPage === index + 1
                                    ? "bg-[#244b7b] text-white"
                                    : "border border-slate-200 text-slate-600 hover:bg-slate-50"
                                    }`}
                            >
                                {index + 1}
                            </button>
                        ),
                    )}

                    <button
                        onClick={() =>
                            setCurrentPage((prev) =>
                                prev < totalPages
                                    ? prev + 1
                                    : prev
                            )
                        }
                        disabled={
                            currentPage === totalPages
                        }
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition ${currentPage === totalPages
                            ? "cursor-not-allowed bg-slate-100 text-slate-400"
                            : "bg-[#244b7b] text-white hover:bg-[#17365d]"
                            }`}
                    >
                        Next
                    </button>
                </div>
            )}
            </div>
            </div>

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
                            delete this Who's Who item?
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

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
                    <div className="who-panel w-[95%] max-w-2xl overflow-hidden sm:w-full">
                        <div className="who-header px-5 py-5 md:px-6">
                            <h3 className="relative z-10 text-xl font-bold text-white sm:text-2xl">
                                {editId
                                    ? "Edit Member"
                                    : "Add Member"}
                            </h3>
                        </div>

                        <div className="max-h-[70vh] overflow-y-auto p-5 md:p-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            {/* DEPARTMENT */}
                            {/* DEPARTMENT */}
                            <div>
                                <select
                                    value={formData.department}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            department: e.target.value,
                                        })
                                    }
                                    className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-900/10 ${errors.department
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-[#244b7b]"
                                        }`}
                                >
                                    <option value="">
                                        Select Department
                                    </option>

                                    <option value="Industries Department">
                                        Industries Department
                                    </option>

                                    <option value="Factories & Boilers">
                                        Factories & Boilers
                                    </option>

                                    <option value="Assistant Directors">
                                        Assistant Directors
                                    </option>
                                </select>

                                {errors.department && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.department}
                                    </p>
                                )}
                            </div>

                            {/* NAME */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Name"
                                    value={formData.name}
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        });
                                    }}
                                    className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-900/10 ${errors.name
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-[#244b7b]"
                                        }`}
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* DESIGNATION */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Designation"
                                    value={
                                        formData.designation
                                    }
                                    onChange={(e) => {
                                        setFormData({
                                            ...formData,
                                            designation: e.target.value,
                                        });
                                    }}
                                    className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-900/10 ${errors.designation
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-[#244b7b]"
                                        }`}
                                />

                                {errors.designation && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {
                                            errors.designation
                                        }
                                    </p>
                                )}
                            </div>

                            {/* MOBILE */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Mobile"
                                    value={formData.contactNo}
                                    onChange={(e) => {
                                        const value = e.target.value
                                            .replace(/\D/g, "")
                                            .slice(0, 10);

                                        setFormData({
                                            ...formData,
                                            contactNo: value,
                                        });
                                    }}
                                    className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-900/10 ${errors.contactNo
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-[#244b7b]"
                                        }`}
                                />

                                {errors.contactNo && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.contactNo}
                                    </p>
                                )}
                            </div>

                            {/* EMAIL */}
                            <div>
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={(e) => {
                                        const value = e.target.value.replace(
                                            /\s/g,
                                            ""
                                        );

                                        setFormData({
                                            ...formData,
                                            email: value,
                                        });
                                    }}
                                    className={`w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:bg-white focus:ring-4 focus:ring-blue-900/10 ${errors.email
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-[#244b7b]"
                                        }`}
                                />

                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* STATUS */}
                            <div>
                                <select
                                    value={formData.pageStatus}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            pageStatus:
                                                e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                >
                                    {pageStatusList.map((status) => (
                                        <option key={status.key} value={status.value}>
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            </div>

                            {/* BUTTONS */}
                        </div>
                        <div className="flex flex-col justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row md:px-6">
                            <button
                                onClick={() =>
                                    setShowModal(false)
                                }
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="w-full rounded-xl bg-[#244b7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#17365d] sm:w-auto"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Who;