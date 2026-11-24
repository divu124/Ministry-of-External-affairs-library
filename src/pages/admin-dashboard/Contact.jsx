import { useEffect, useState } from "react";
import adminAPI from "../../api/AdminAPI";
import { toast } from "react-toastify";

const Contact = () => {
    const [contacts, setContacts] = useState([]);

    const [formData, setFormData] = useState({
        designationName: "",
        address: "",
        phone: "",
        email: "",
        website: "",
        googleMapLink: "",
        status: "LIVE",
    });
const [showModal, setShowModal] = useState(false);
const [showDeleteModal, setShowDeleteModal] = useState(false);
const [deleteId, setDeleteId] = useState(null);
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState(null);
    const [errors, setErrors] = useState({});
    const [search, setSearch] = useState("");

// const [statusFilter, setStatusFilter] = useState("");

const [currentPage, setCurrentPage] = useState(1);

const itemsPerPage = 10;

    // ================= GET CONTACTS =================
    const fetchContacts = async () => {
        try {
            setLoading(true);

            const res = await adminAPI.getAllContacts();

            console.log("CONTACT API RESPONSE", res);

            setContacts(res?.data || res || []);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

  useEffect(() => {
    fetchContacts();
}, []);

// ================= FILTER =================

const filteredContacts = contacts.filter((item) => {

    return (
        (item.designationName || "")
            .toLowerCase()
            .includes(search.toLowerCase()) ||

        (item.email || "")
            .toLowerCase()
            .includes(search.toLowerCase())
    );
});

// ================= PAGINATION =================

const indexOfLastItem =
    currentPage * itemsPerPage;

const indexOfFirstItem =
    indexOfLastItem - itemsPerPage;

const currentData =
    filteredContacts.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

const totalPages = Math.ceil(
    filteredContacts.length / itemsPerPage
);



    // ================= HANDLE CHANGE =================
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        setErrors({
            ...errors,
            [name]: "",
        });
    };
    // ================= VALIDATION =================
    const validateForm = () => {
        let newErrors = {};

        if (!formData.designationName.trim()) {
            newErrors.designationName =
                "Designation Name is required";
        }

        if (!formData.address.trim()) {
            newErrors.address =
                "Address is required";
        }

        if (!formData.phone.trim()) {
            newErrors.phone =
                "Phone number is required";
        } else if (
            !/^[6-9][0-9]{9}$/.test(
                formData.phone
            )
        ) {
            newErrors.phone =
                "Please enter a valid mobile number";
        }

        if (!formData.email.trim()) {
            newErrors.email =
                "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
                formData.email
            )
        ) {
            newErrors.email =
                "Enter valid email";
        }

        setErrors(newErrors);

        return (
            Object.keys(newErrors)
                .length === 0
        );
    };
    // ================= SUBMIT =================
    const handleSubmit = async () => {

        if (!validateForm()) {
            return;
        }
        try {
            if (editId) {
                await adminAPI.updateContact(editId, formData);

                toast.success(
                    "Contact updated successfully"
                );
            } else {
                await adminAPI.createContact(formData);

                toast.success(
                    "Contact created successfully"
                );
            }

            fetchContacts();
setShowModal(false);
            resetForm();
        } catch (error) {
            console.log(error);
            alert("Something went wrong");
        }
    };

    // ================= EDIT =================
    const handleEdit = (item) => {
        setEditId(item.id);

        setFormData({
            designationName: item.designationName || "",
            address: item.address || "",
            phone: item.phone || "",
            email: item.email || "",
            website: item.website || "",

            googleMapLink: item.googleMapLink || "",

            status: item.status || "LIVE",
        });
    };

    // ================= DELETE =================
   const handleDelete = async () => {
    try {
        await adminAPI.deleteContact(deleteId);

        toast.success("Deleted Successfully");

        setShowDeleteModal(false);

        fetchContacts();
    } catch (error) {
        console.log(error);
    }
};

    // ================= RESET =================
    const resetForm = () => {
        setEditId(null);

        setFormData({
            designationName: "",
            address: "",
            phone: "",
            email: "",
            website: "",
            googleMapLink: "",
            status: "LIVE",
        });
    };

 return (
    <div className="p-2 bg-[#f5f5f5]">

        {/* MAIN CARD */}
        <div className="overflow-hidden bg-white rounded-md shadow-sm">

            {/* HEADER */}
            <div className="flex items-center justify-between px-4 py-3 bg-orange-500">

                <h2 className="text-3xl font-bold text-white">
                    Contact  List
                </h2>

                <button
                    onClick={() => {
                        resetForm();
                        setShowModal(true);
                    }}
                    className="px-4 py-2 text-sm font-semibold text-orange-500 transition bg-white rounded-xl hover:bg-orange-50"
                >
                    + Add Contact
                </button>
            </div>
{/* FILTER SECTION */}
<div className="grid grid-cols-1 gap-3 p-4 bg-white border-b md:grid-cols-3">

    {/* SEARCH */}
    <div>
        <label className="block mb-2 text-sm font-semibold text-gray-700">
            Search Contact
        </label>

        <input
            type="text"
            placeholder="Search designation / email..."
            value={search}
            onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
            }}
            className="w-full px-4 py-2 transition border border-gray-300 outline-none rounded-xl focus:border-orange-500 focus:ring-2 focus:ring-orange-100"
        />
    </div>

    {/* STATUS FILTER */}
    

    {/* RESET */}
    <div className="flex items-end">
        <button
            onClick={() => {
                setSearch("");
                setCurrentPage(1);
            }}
            className="w-full px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-xl hover:bg-orange-600"
        >
            Reset Filter
        </button>
    </div>
</div>
          
           {/* TABLE */}
<div className="overflow-x-auto">

<table className="w-full min-w-[1100px] text-sm">

        <thead className="bg-orange-500">

            <tr>

                <th className="px-2 py-2 text-[10px] font-semibold tracking-wide text-left text-white uppercase border-r border-orange-400">
                    S.No
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-left text-white uppercase border-r border-orange-400">
                    Designation
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-left text-white uppercase border-r border-orange-400">
                    Address
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-left text-white uppercase border-r border-orange-400">
                    Phone
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-left text-white uppercase border-r border-orange-400">
                    Email
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-center text-white uppercase border-r border-orange-400">
                    Status
                </th>

                <th className="px-2 py-2 text-xs font-semibold tracking-wide text-center text-white uppercase">
                    Action
                </th>

            </tr>

        </thead>

        <tbody className="bg-white">

           {currentData?.map((item, index) => (

                <tr
                    key={item.id}
                    className="transition border-b hover:bg-orange-50/40"
                >

                    {/* SNO */}
                    <td className="px-2 py-2 text-gray-700 border-r">
                    {indexOfFirstItem + index + 1}
                    </td>

                    {/* DESIGNATION */}
                    <td className="px-2 py-2 font-semibold text-gray-800 border-r w-[180px]">
                        {item.designationName || "-"}
                    </td>

                    {/* ADDRESS */}
                    <td className="px-2 py-2 text-gray-600 border-r w-[260px]">
                        {item.address || "-"}
                    </td>

                    {/* PHONE */}
                    <td className="px-2 py-2 text-gray-700 border-r whitespace-nowrap">
                        {item.phone || "-"}
                    </td>

                    {/* EMAIL */}
                    <td className="px-2 py-2 text-gray-700 border-r">
                        <div className="max-w-[160px] truncate">
                            {item.email || "-"}
                        </div>
                    </td>

                    {/* STATUS */}
                    <td className="px-2 py-2 text-center border-r">

                        <span
                            className={`px-2.5 py-1 text-[11px] rounded-full font-semibold ${item.status === "LIVE"
                                ? "bg-green-100 text-green-700"
                                : "bg-orange-100 text-orange-700"
                                }`}
                        >
                            {item.status}
                        </span>

                    </td>

                    {/* ACTION */}
                    <td className="px-2 py-2">

                        <div className="flex items-center justify-center gap-1">

                            <button
                                onClick={() => {
                                    handleEdit(item);
                                    setShowModal(true);
                                }}
                                className="px-2 py-1 text-xs font-medium text-white transition bg-blue-500 rounded-lg hover:bg-blue-600"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => {
                                    setDeleteId(item.id);
                                    setShowDeleteModal(true);
                                }}
                                className="px-3 py-1.5 text-xs font-medium text-white transition bg-red-500 rounded-lg hover:bg-red-600"
                            >
                                Delete
                            </button>

                        </div>

                    </td>

                </tr>

            ))}

            {contacts?.length === 0 && (

                <tr>

                    <td
                        colSpan="7"
                        className="py-6 text-center text-gray-400"
                    >
                        No Contact Found
                    </td>

                </tr>

            )}

        </tbody>

    </table>
{/* PAGINATION */}
<div className="flex flex-col items-center justify-between gap-3 px-4 py-2.5 border-t md:flex-row">

    <p className="text-sm text-gray-600">

        Showing

        <span className="mx-1 font-semibold">
            {filteredContacts.length === 0
                ? 0
                : indexOfFirstItem + 1}
        </span>

        to

        <span className="mx-1 font-semibold">
            {Math.min(
                indexOfLastItem,
                filteredContacts.length
            )}
        </span>

        of

        <span className="mx-1 font-semibold">
            {filteredContacts.length}
        </span>

        entries
    </p>

    {totalPages > 1 && (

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

            {[...Array(totalPages)].map((_, i) => (

                <button
                    key={i}
                    onClick={() =>
                        setCurrentPage(i + 1)
                    }
                    className={`px-4 py-2 rounded-lg ${
                        currentPage === i + 1
                            ? "bg-orange-500 text-white"
                            : "border"
                    }`}
                >
                    {i + 1}
                </button>
            ))}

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
            {/* MODAL */}
            {showModal && (

                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-orange-500 to-orange-600 rounded-t-3xl">

                            <div>

                                <h3 className="text-2xl font-bold text-white">

                                    {editId
                                        ? "Edit Contact"
                                        : "Add Contact"}

                                </h3>

                                <p className="mt-1 text-sm text-orange-100">
                                    Fill all required details
                                </p>

                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    resetForm();
                                }}
                                className="flex items-center justify-center w-10 h-10 text-2xl text-white rounded-full hover:bg-white/20"
                            >
                                ×
                            </button>

                        </div>

                        {/* BODY */}
                        <div className="max-h-[75vh] overflow-y-auto px-5 py-4">

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                                {/* DESIGNATION */}
                                <div className="md:col-span-2">

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Designation Name
                                    </label>

                                    <input
                                        type="text"
                                        name="designationName"
                                        value={formData.designationName}
                                       onChange={(e) => {
    const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");

    setFormData({
        ...formData,
        designationName: value,
    });
}}
                                        placeholder="Enter designation"
                                        className="w-full px-2 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />

                                    {errors.designationName && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.designationName}
                                        </p>
                                    )}

                                </div>

                                {/* ADDRESS */}
                                <div className="md:col-span-2">

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Address
                                    </label>

                                    <textarea
                                        rows={4}
                                        name="address"
                                        value={formData.address}
                                           onChange={(e) => {
        const value = e.target.value;

        // Only letters, numbers, space, comma, dot, slash, hyphen
        if (/^[a-zA-Z0-9\s,./-]*$/.test(value)) {
            setFormData({
                ...formData,
                address: value,
            });
        }
    }}
                                        className="w-full px-2 py-2 transition border border-gray-300 outline-none resize-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />

                                    {errors.address && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.address}
                                        </p>
                                    )}

                                </div>

                                {/* PHONE */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Phone
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        maxLength={10}
                                        value={formData.phone}
                                        onChange={(e) => {
                                            const value =
                                                e.target.value.replace(/\D/g, "");

                                            setFormData({
                                                ...formData,
                                                phone: value,
                                            });

                                            setErrors({
                                                ...errors,
                                                phone: "",
                                            });
                                        }}
                                        placeholder="Enter phone number"
                                        className="w-full px-2 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />

                                    {errors.phone && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.phone}
                                        </p>
                                    )}

                                </div>

                                {/* EMAIL */}
                                <div>

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Email
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter email"
                                        className="w-full px-2 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    />

                                    {errors.email && (
                                        <p className="mt-1 text-xs text-red-500">
                                            {errors.email}
                                        </p>
                                    )}

                                </div>

                                {/* STATUS */}
                                <div className="md:col-span-2">

                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Status
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className="w-full px-2 py-2 transition border border-gray-300 outline-none rounded-2xl focus:border-orange-500 focus:ring-4 focus:ring-orange-100"
                                    >
                                        <option value="LIVE">
                                            LIVE
                                        </option>

                                        <option value="DRAFT">
                                            DRAFT
                                        </option>

                                    </select>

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
                                className="px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-2xl hover:bg-orange-600"
                            >
                                {editId
                                    ? "Update Contact"
                                    : "Publish Contact"}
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

                        <p className="mt-3 text-sm text-center text-gray-500">
                            Are you sure you want to delete this contact?
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() =>
                                    setShowDeleteModal(false)
                                }
                                className="w-1/2 py-2 border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="w-1/2 py-2 font-semibold text-white bg-red-500 rounded-2xl hover:bg-red-600"
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                </div>

            )}

        </div>
    </div>
);
};

export default Contact;