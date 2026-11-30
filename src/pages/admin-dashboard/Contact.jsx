
import { useEffect, useState } from "react";
import {
    FiEdit2,
    FiTrash2,
    FiPlus,
    FiX,
    FiSearch,
    FiRefreshCw,
    FiMapPin,
    FiPhone,
    FiMail,
    FiGlobe,
    FiFileText,
    FiCheckCircle,
    FiLayers,
    FiUser,
    FiArrowUpRight,
} from "react-icons/fi";

import adminAPI from "../../api/AdminAPI";
import { toast } from "react-toastify";
import { useAuth } from "../../context/authContext";

const Contact = () => {
    const { isContentManager, isAdmin } = useAuth();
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

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const currentData = filteredContacts.slice(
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
            newErrors.designationName = "Designation Name is required";
        }

        if (!formData.address.trim()) {
            newErrors.address = "Address is required";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone number is required";
        } else if (!/^[6-9][0-9]{9}$/.test(formData.phone)) {
            newErrors.phone = "Please enter a valid mobile number";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(
                formData.email
            )
        ) {
            newErrors.email = "Enter valid email";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // ================= SUBMIT =================

    const handleSubmit = async () => {
        if (!validateForm()) return;

        try {
            if (editId) {
                await adminAPI.updateContact(editId, formData);
                toast.success("Contact updated successfully");
            } else {
                await adminAPI.createContact(formData);
                toast.success("Contact created successfully");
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
        setErrors({});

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

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div className="contact-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">

            <style>{`
                @keyframes contactEnter {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes contactModalEnter {
                    from {
                        opacity: 0;
                        transform: scale(.96) translateY(10px);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1) translateY(0);
                    }
                }

                .contact-enter {
                    animation: contactEnter .45s ease both;
                }

                .contact-panel {
                    border: 1px solid #e8edf5;
                    border-radius: 20px;
                    background: white;
                    box-shadow: 0 5px 22px rgba(25, 48, 82, .045);
                    transition: box-shadow .3s ease;
                }

                .contact-panel:hover {
                    box-shadow: 0 12px 32px rgba(25, 48, 82, .075);
                }

                .contact-header {
                    background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394);
                    position: relative;
                    overflow: hidden;
                }

                .contact-header::after {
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

                .contact-btn {
                    transition: all .25s ease;
                }

                .contact-btn:hover {
                    transform: translateY(-2px);
                    filter: brightness(1.06);
                }

                .contact-row {
                    transition: background .2s ease;
                }

                .contact-row:hover {
                    background: #f5f8fd;
                }

                .contact-modal {
                    animation: contactModalEnter .25s ease both;
                }

                @media (prefers-reduced-motion: reduce) {
                    .contact-enter,
                    .contact-modal {
                        animation: none;
                    }

                    .contact-btn,
                    .contact-panel,
                    .contact-row {
                        transition: none;
                    }
                }
            `}</style>

            <div className="contact-panel contact-enter overflow-hidden">

                {/* HEADER */}

                <div className="contact-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
                    <div className="relative z-10">
                        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                            <FiLayers size={14} />
                            <span>Contact Management</span>
                        </div>

                        <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">
                            Contact List
                        </h2>

                        <p className="mt-1.5 text-xs text-blue-100/80">
                            Manage your contact information
                        </p>
                    </div>

                    {isContentManager &&
                    <button
                        onClick={() => {
                            resetForm();
                            setShowModal(true);
                        }}
                        className="contact-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"
                    >
                        <FiPlus size={17} />
                        Add Contact
                    </button>
                    }
                </div>

                {/* CONTENT */}

                <div className="p-4 md:p-5">

                    {/* SECTION TITLE */}

                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h3 className="text-base font-bold text-slate-800">
                                All Contacts
                            </h3>

                            <p className="mt-1 text-xs text-slate-400">
                                View and manage available contact details
                            </p>
                        </div>

                        <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2">
                            <span className="h-2 w-2 rounded-full bg-blue-600" />
                            <span className="text-xs font-bold text-blue-800">
                                {filteredContacts.length} Contacts
                            </span>
                        </div>
                    </div>

                    {/* SEARCH */}

                    <div className="mb-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">

                            <div className="flex-1">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600">
                                    <FiSearch className="text-blue-700" />
                                    SEARCH CONTACT
                                </label>

                                <input
                                    type="text"
                                    placeholder="Search designation / email..."
                                    value={search}
                                    onChange={(e) => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className={inputClass}
                                />
                            </div>

                            <button
                                onClick={() => {
                                    setSearch("");
                                    setCurrentPage(1);
                                }}
                                className="contact-btn flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/10"
                            >
                                <FiRefreshCw size={15} />
                                Reset Filter
                            </button>

                        </div>
                    </div>

                    {/* TABLE */}

                    <div className="overflow-hidden rounded-2xl border border-slate-200">

                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[1050px] text-sm">

                                <thead className="bg-gradient-to-r from-[#17365d] to-[#285888]">
                                    <tr>
                                        {[
                                            "S.No",
                                            "Designation",
                                            "Address",
                                            "Phone",
                                            "Email",
                                            "Status",
                                            "Action",
                                        ].map((heading, index) => (
                                            <th
                                                key={heading}
                                                className={`border-r border-white/10 px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-white last:border-r-0 ${
                                                    index === 5 || index === 6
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

                                    {loading ? (
                                        <tr>
                                            <td colSpan="7" className="py-16 text-center">
                                                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-blue-100 border-t-[#17365d]" />
                                                <p className="mt-3 text-sm text-slate-500">
                                                    Loading contacts...
                                                </p>
                                            </td>
                                        </tr>
                                    ) : currentData.length > 0 ? (
                                        currentData.map((item, index) => (
                                            <tr
                                                key={item.id}
                                                className="contact-row border-b border-slate-100 last:border-b-0"
                                            >
                                                <td className="border-r border-slate-100 px-4 py-4 text-xs font-semibold text-slate-500">
                                                    {indexOfFirstItem + index + 1}
                                                </td>

                                                <td className="w-[180px] border-r border-slate-100 px-4 py-4">
                                                    <div className="flex items-center gap-2.5">
                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                                            <FiUser size={16} />
                                                        </div>

                                                        <span className="font-bold text-slate-700">
                                                            {item.designationName || "-"}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="w-[260px] border-r border-slate-100 px-4 py-4 text-xs leading-5 text-slate-500">
                                                    <div className="flex items-start gap-2">
                                                        <FiMapPin className="mt-0.5 shrink-0 text-blue-600" />
                                                        <span>{item.address || "-"}</span>
                                                    </div>
                                                </td>

                                                <td className="whitespace-nowrap border-r border-slate-100 px-4 py-4 text-xs font-medium text-slate-600">
                                                    <div className="flex items-center gap-2">
                                                        <FiPhone className="text-blue-600" />
                                                        {item.phone || "-"}
                                                    </div>
                                                </td>

                                                <td className="border-r border-slate-100 px-4 py-4 text-xs text-slate-600">
                                                    <div className="flex max-w-[180px] items-center gap-2">
                                                        <FiMail className="shrink-0 text-blue-600" />
                                                        <span className="truncate">
                                                            {item.email || "-"}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="border-r border-slate-100 px-4 py-4 text-center">
                                                    <span
                                                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold ${
                                                            item.status === "LIVE"
                                                                ? "bg-emerald-50 text-emerald-700"
                                                                : "bg-amber-50 text-amber-700"
                                                        }`}
                                                    >
                                                        <span
                                                            className={`h-1.5 w-1.5 rounded-full ${
                                                                item.status === "LIVE"
                                                                    ? "bg-emerald-500"
                                                                    : "bg-amber-500"
                                                            }`}
                                                        />
                                                        {item.status}
                                                    </span>
                                                </td>

                                                <td className="px-4 py-4">
                                                    <div className="flex items-center justify-center gap-2">

                                                        <button
                                                            onClick={() => {
                                                                handleEdit(item);
                                                                setShowModal(true);
                                                            }}
                                                            title="Edit Contact"
                                                            className="contact-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"
                                                        >
                                                            <FiEdit2 size={15} />
                                                        </button>

                                                        <button
                                                            onClick={() => {
                                                                setDeleteId(item.id);
                                                                setShowDeleteModal(true);
                                                            }}
                                                            title="Delete Contact"
                                                            className="contact-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"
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
                                                colSpan="7"
                                                className="py-16 text-center"
                                            >
                                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                                                    <FiUser size={25} />
                                                </div>

                                                <h3 className="mt-3 font-bold text-slate-700">
                                                    No Contact Found
                                                </h3>

                                                <p className="mt-1 text-xs text-slate-400">
                                                    No contact information available.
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
                                    {filteredContacts.length === 0 ? 0 : indexOfFirstItem + 1}
                                </span>
                                to
                                <span className="mx-1 font-bold text-slate-700">
                                    {Math.min(indexOfLastItem, filteredContacts.length)}
                                </span>
                                of
                                <span className="mx-1 font-bold text-slate-700">
                                    {filteredContacts.length}
                                </span>
                                entries
                            </p>

                            {totalPages > 1 && (
                                <div className="flex flex-wrap items-center justify-center gap-2">

                                    <button
                                        disabled={currentPage === 1}
                                        onClick={() => setCurrentPage(currentPage - 1)}
                                        className="contact-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
                                    >
                                        Prev
                                    </button>

                                    {[...Array(totalPages)].map((_, i) => (
                                        <button
                                            key={i}
                                            onClick={() => setCurrentPage(i + 1)}
                                            className={`contact-btn rounded-xl px-4 py-2.5 text-xs font-bold ${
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
                                        className="contact-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100"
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
                        resetForm();
                    }}
                >
                    <div
                        className="contact-panel contact-modal w-full max-w-3xl overflow-hidden"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* MODAL HEADER */}

                        <div className="contact-header flex items-center justify-between px-5 py-5 md:px-6">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                    <FiEdit2 size={14} />
                                    <span>Contact Details</span>
                                </div>

                                <h2 className="text-xl font-bold text-white">
                                    {editId ? "Edit Contact" : "Add Contact"}
                                </h2>

                                <p className="mt-1.5 text-xs text-blue-100/80">
                                    Fill in the contact information
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setShowModal(false);
                                    resetForm();
                                }}
                                title="Close form"
                                className="contact-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"
                            >
                                <FiX size={18} />
                            </button>
                        </div>

                        {/* MODAL BODY */}

                        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">

                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

                                {/* DESIGNATION */}

                                <div className="md:col-span-2">
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiUser size={15} />
                                        </span>
                                        DESIGNATION NAME
                                        <span className="text-red-500">*</span>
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

                                            setErrors({
                                                ...errors,
                                                designationName: "",
                                            });
                                        }}
                                        placeholder="Enter designation"
                                        className={inputClass}
                                    />

                                    {errors.designationName && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.designationName}
                                        </p>
                                    )}
                                </div>

                                {/* ADDRESS */}

                                <div className="md:col-span-2">
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiMapPin size={15} />
                                        </span>
                                        ADDRESS
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <textarea
                                        rows={4}
                                        name="address"
                                        value={formData.address}
                                        onChange={(e) => {
                                            const value = e.target.value;

                                            if (/^[a-zA-Z0-9\s,./-]*$/.test(value)) {
                                                setFormData({
                                                    ...formData,
                                                    address: value,
                                                });

                                                setErrors({
                                                    ...errors,
                                                    address: "",
                                                });
                                            }
                                        }}
                                        placeholder="Enter complete address"
                                        className={`${inputClass} resize-none`}
                                    />

                                    {errors.address && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.address}
                                        </p>
                                    )}
                                </div>

                                {/* PHONE */}

                                <div>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiPhone size={15} />
                                        </span>
                                        PHONE
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="text"
                                        name="phone"
                                        maxLength={10}
                                        value={formData.phone}
                                        onChange={(e) => {
                                            const value = e.target.value.replace(/\D/g, "");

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
                                        className={inputClass}
                                    />

                                    {errors.phone && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.phone}
                                        </p>
                                    )}
                                </div>

                                {/* EMAIL */}

                                <div>
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiMail size={15} />
                                        </span>
                                        EMAIL
                                        <span className="text-red-500">*</span>
                                    </label>

                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter email"
                                        className={inputClass}
                                    />

                                    {errors.email && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500">
                                            {errors.email}
                                        </p>
                                    )}
                                </div>

                                {/* STATUS */}

                                <div className="md:col-span-2">
                                    <label className={labelClass}>
                                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                                            <FiCheckCircle size={15} />
                                        </span>
                                        STATUS
                                    </label>

                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleChange}
                                        className={`${inputClass} cursor-pointer`}
                                    >
                                        <option value="LIVE">LIVE</option>
                                        <option value="DRAFT">DRAFT</option>
                                    </select>
                                </div>

                            </div>

                            {/* BUTTONS */}

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowModal(false);
                                        resetForm();
                                    }}
                                    className="contact-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleSubmit}
                                    className="contact-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15"
                                >
                                    <FiCheckCircle size={17} />

                                    {editId ? "Update Contact" : "Publish Contact"}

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

                    <div className="contact-modal w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl">

                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500">
                            <FiTrash2 />
                        </div>

                        <h3 className="mt-5 text-center text-xl font-bold text-slate-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-2 text-center text-sm leading-6 text-slate-500">
                            Are you sure you want to delete this contact?
                        </p>

                        <div className="mt-7 flex gap-3">

                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="contact-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="contact-btn flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-600 hover:shadow-lg"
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

export default Contact;
