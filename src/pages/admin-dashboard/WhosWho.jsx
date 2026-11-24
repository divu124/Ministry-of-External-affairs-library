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
        <div className="p-2 bg-gray-100 sm:p-2">
            {/* HEADER */}
            <div className="flex flex-col gap-3 px-4 py-2.5 mb-4 bg-orange-500 rounded-md shadow sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                    Who's Who
                </h2>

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
                    className="w-full px-4 py-2 text-sm font-medium text-orange-500 bg-white rounded-lg sm:w-auto sm:text-lg"
                >
                    + Add Member
                </button>
            </div>

            {/* FILTER */}
            <div className="grid grid-cols-1 gap-3 mb-4 sm:grid-cols-2 xl:grid-cols-4">
                <input
                    type="text"
                    placeholder="Enter name"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
                />

                <input
                    type="text"
                    placeholder="Department"
                    value={departmentSearch}
                    onChange={(e) => {
                        setDepartmentSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
                />

                <input
                    type="text"
                    placeholder="Designation"
                    value={designationSearch}
                    onChange={(e) => {
                        setDesignationSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
                />

                <button
                    onClick={() => {
                        setSearch("");
                        setDepartmentSearch("");
                        setDesignationSearch("");
                        setCurrentPage(1);
                    }}
                    className="w-full text-sm text-white bg-orange-500 rounded-lg sm:text-xl"
                >
                    Reset Filter
                </button>
            </div>

            {/* TABLE */}
            {/* INDUSTRIES DEPARTMENT */}
            <div className="mb-8 overflow-hidden bg-white rounded-md shadow">
                <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4 text-left border">
                                    NAME
                                </th>

                                <th className="p-4 text-left border">
                                    DEPARTMENT
                                </th>

                                <th className="p-4 text-left border">
                                    DESIGNATION
                                </th>

                                <th className="p-4 text-left border">
                                    MOBILE NUMBER
                                </th>

                                <th className="p-4 text-left border">
                                    EMAIL
                                </th>

                                <th className="p-4 text-center border">
                                    STATUS
                                </th>

                                <th className="p-4 text-center border">
                                    ACTION
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {whoData.map(
                                (item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b"
                                    >
                                        <td className="p-4 border">
                                            {item.name}
                                        </td>

                                        <td className="p-4 border">
                                            {item.department}
                                        </td>

                                        <td className="p-4 border">
                                            {item.designation}
                                        </td>

                                        <td className="p-4 border">
                                            {item.contactNo || "-"}
                                        </td>

                                        <td className="p-4 border">
                                            {item.email || "-"}
                                        </td>

                                        <td className="p-4 text-center border">
                                            <span
                                                className={`px-3 py-1 text-xs font-medium rounded-md ${item.status === "LIVE"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-orange-100 text-orange-700"
                                                    }`}
                                            >
                                                {item.pageStatus}
                                            </span>
                                        </td>

                                        <td className="p-4 border">
                                            <div className="flex justify-center gap-2">
                                                <button
                                                    onClick={() =>
                                                        handleEdit(item)
                                                    }
                                                    className="px-3 py-1 text-white bg-blue-500 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>{
                                                        setDeleteId(item.id);
                                                        setShowDeleteModal(true);
                                                    } }
                                                    className="px-3 py-1 text-white bg-red-500 rounded"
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
            </div>

            {/* PAGINATION */}
            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 p-4 mt-4 bg-white rounded-xl">

                    <button
                        onClick={() =>
                            setCurrentPage((prev) =>
                                prev > 1 ? prev - 1 : 1
                            )
                        }
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded ${currentPage === 1
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-orange-500 text-white"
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
                                className={`px-4 py-2 rounded ${currentPage === index + 1
                                    ? "bg-orange-500 text-white"
                                    : "bg-gray-200"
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
                        className={`px-4 py-2 rounded ${currentPage === totalPages
                            ? "bg-gray-300 cursor-not-allowed"
                            : "bg-orange-500 text-white"
                            }`}
                    >
                        Next
                    </button>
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
                <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black bg-opacity-40">
                    <div className="w-[95%] sm:w-full max-w-2xl p-4 sm:p-4 bg-white rounded-xl shadow-lg max-h-[90vh] overflow-y-auto">
                        <h3 className="mb-3 text-xl font-semibold sm:text-2xl">
                            {editId
                                ? "Edit Member"
                                : "Add Member"}
                        </h3>

                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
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
                                    className={`w-full p-3 border rounded-lg ${errors.department
                                        ? "border-red-500"
                                        : ""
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
                                    className={`w-full p-3 border rounded-lg ${errors.name
                                        ? "border-red-500"
                                        : ""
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
                                    className={`w-full p-3 border rounded-lg ${errors.designation
                                        ? "border-red-500"
                                        : ""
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
                                    className={`w-full p-3 border rounded-lg ${errors.contactNo
                                        ? "border-red-500"
                                        : ""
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
                                    className={`w-full p-3 border rounded-lg ${errors.email
                                        ? "border-red-500"
                                        : ""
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
                                    className="w-full p-3 border rounded-lg"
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
                        <div className="flex flex-col justify-end gap-3 mt-4 sm:flex-row">
                            <button
                                onClick={() =>
                                    setShowModal(false)
                                }
                                className="w-full px-4 py-2 bg-gray-300 rounded-lg sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="w-full px-4 py-2 text-white bg-orange-500 rounded-lg sm:w-auto"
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