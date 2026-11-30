import React, { useState } from 'react'
import RESTClient from '../../services/RESTClient';
import { toast } from 'react-toastify';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { useFormik } from 'formik';
import { FiCalendar, FiCheckCircle, FiClock } from 'react-icons/fi';
import { useAuth } from '../../context/authContext';

const WhoIsWhoForm = ({ who, onClose }) => {
    const [pageStatus, setPageStatus] = useState(null);
    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors, setFieldValue } = useFormik({
        initialValues: who,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const payload = new FormData();
            payload.append("file", value.file);
            delete value.file;
            payload.append("request", new Blob([JSON.stringify(value)], { type: "application/json" }));

            await RESTClient.postFormData("/cms/admin/who", payload)
                .then(response => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.error("ERROR: ", error);
                });
        }
    })

    const handleUpdate = async (id,status) => {
        await RESTClient.patch(`/cms/admin/who/change-status?id=${id}&status=${status}`)
            .then(response => {
                toast.success(response.data);
                onClose();
            })
            .catch(error => {
                toast.error(error.response.data?.message);
                console.error("ERROR: ", error.response.data);
            })
    }

    const { isContentManager, isAdmin} = useAuth();

    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
                {isContentManager &&
                    <div className="who-panel w-[95%] max-w-2xl overflow-hidden sm:w-full">
                        <div className="who-header px-5 py-5 md:px-6">
                            <h3 className="relative z-10 text-xl font-bold text-white sm:text-2xl">
                                {values?.id
                                    ? "Edit Member"
                                    : "Add Member"}
                            </h3>
                        </div>

                        <div className="max-h-[70vh] overflow-y-auto p-5 md:p-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* DEPARTMENT */}
                                <div>
                                    <select
                                        name="department"
                                        value={values.department}
                                        onChange={handleChange}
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
                                        name="name"
                                        placeholder="Name"
                                        value={values.name}
                                        onChange={handleChange}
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
                                        name="designation"
                                        placeholder="Designation"
                                        value={values.designation}
                                        onChange={handleChange}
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
                                        name="contactNo"
                                        placeholder="Mobile"
                                        value={values.contactNo}
                                        onChange={handleChange}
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
                                        name="email"
                                        placeholder="Email"
                                        value={values.email}
                                        onChange={handleChange}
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
                                        name="pageStatus"
                                        value={values.pageStatus}
                                        onChange={handleChange}
                                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                    >
                                        {pageStatusList.map((status) => (
                                            <option key={status.key} value={status.value}>
                                                {status.value}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.pageStatus && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {errors.pageStatus}
                                        </p>
                                    )}
                                </div>
                            </div>

                            {/* BUTTONS */}
                        </div>
                        <div className="flex flex-col justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row md:px-6">
                            <button
                                onClick={onClose}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={handleSubmit}
                                className="w-full rounded-xl bg-[#244b7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#17365d] sm:w-auto"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                }
                {isAdmin &&
                    <div className="who-panel w-[95%] max-w-2xl overflow-hidden sm:w-full">
                        <div className="who-header px-5 py-5 md:px-6">
                            <h3 className="relative z-10 text-xl font-bold text-white sm:text-2xl">
                                Update Member Details
                            </h3>
                        </div>

                        <div className="max-h-[70vh] overflow-y-auto p-5 md:p-6">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {/* DEPARTMENT */}
                                <div>
                                    <label className={labelClass}>
                                        Department
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.department || "N/A"}
                                    </div>
                                </div>

                                {/* NAME */}
                                <div>
                                    <label className={labelClass}>
                                        Name
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.name || "N/A"}
                                    </div>
                                </div>

                                {/* DESIGNATION */}
                                <div>
                                    <label className={labelClass}>
                                        Designation
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.designation || "N/A"}
                                    </div>
                                </div>

                                {/* MOBILE */}
                                <div>
                                    <label className={labelClass}>
                                        Mobile Number
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.contactNo || "N/A"}
                                    </div>
                                </div>
                                {/* EMAIL */}
                                <div>
                                    <label className={labelClass}>
                                        Email Id
                                    </label>

                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.email || "N/A"}
                                    </div>
                                </div>
                                {/* CURRENT STATUS */}
                                <div>
                                    <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-600">
                                        <FiClock />
                                        CURRENT STATUS
                                    </label>

                                    <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(values.pageStatus)}`}>
                                        {values.pageStatus || "N/A"}
                                    </span>
                                </div>

                                {/* ADMIN STATUS UPDATE */}
                                <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">

                                    <label className="mb-2 flex items-center gap-2 text-sm font-bold text-slate-700">
                                        <FiCheckCircle className="text-blue-700" />
                                        CHANGE PAGE STATUS
                                    </label>

                                    <select
                                        value={pageStatus}
                                        onChange={(e) => setPageStatus(e.target.value)}
                                        className="w-full rounded-xl border border-slate-300
                                                                bg-white px-4 py-3 text-sm font-medium
                                                                text-slate-700 outline-none
                                                                focus:border-blue-500 focus:ring-2
                                                                focus:ring-blue-100"
                                    >
                                        <option value="PENDING_APPROVAL" disabled>
                                            Pending Approval
                                        </option>

                                        {pageStatusOptions.map((status) => (
                                            <option
                                                key={status.value}
                                                value={status.value}
                                            >
                                                {status.label}
                                            </option>
                                        ))}
                                    </select>

                                    <p className="mt-2 text-xs text-slate-500">
                                        Admin can publish this banner or return it
                                        to the draft stage.
                                    </p>
                                </div>

                            </div>

                            {/* BUTTONS */}
                        </div>
                        <div className="flex flex-col justify-end gap-3 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:flex-row md:px-6">
                            <button
                                onClick={onClose}
                                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={()=>handleUpdate(who.id, pageStatus)}
                                className="w-full rounded-xl bg-[#244b7b] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#17365d] sm:w-auto"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export default WhoIsWhoForm