import React, { useState } from 'react'
import { toast } from 'react-toastify';
import RESTClient from '../../services/RESTClient';
import { useFormik } from 'formik';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { FiCheckCircle, FiClock } from 'react-icons/fi';
import { useAuth } from '../../context/authContext';

const PolicyForm = ({ policy, onClose, contentType }) => {
    const [pageStatus, setPageStatus] = useState(null);

    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors, setFieldValue } = useFormik({
        initialValues: policy,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const formData = new FormData();
            formData.append("file", value.file);
            delete value.file;
            let payload = {
                ...value,
                contentType: contentType,
            };
            formData.append(
                "request",
                new Blob([JSON.stringify(payload)], {
                    type: "application/json",
                })
            );

            await RESTClient.postFormData("/cms/admin/content/policy", formData)
                .then((response) => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch((error) => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.error("ERROR: ", error);
                });
        }
    })

    const handleUpdate = async (id, status) => {
        await RESTClient.patch(`/cms/admin/content/change-status?contentId=${id}&status=${status}`)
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

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">
            {isContentManager &&
                <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl animate-fadeIn">

                    {/* HEADER */}
                    <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-[#142d4d] to-[#2e6394] rounded-t-3xl">

                        <div>
                            <h3 className="text-2xl font-bold text-white">
                                {values?.id
                                    ? "Edit Policy"
                                    : "Add Policy"}
                            </h3>

                            <p className="mt-1 text-sm text-blue-100">
                                Fill all required details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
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
                                    name="title"
                                    value={values.title}
                                    onChange={handleChange}
                                    placeholder="Enter tender title"
                                    className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                />
                                {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
                            </div>

                            {/* CATEGORY */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Is New
                                </label>

                                <select
                                    name="isNew"
                                    value={values.isNew}
                                    onChange={handleChange}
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
                                {errors.isNew && <span className="text-sm text-red-400">{errors.isNew}</span>}

                            </div>

                            {/* STATUS */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Status
                                </label>

                                <select
                                    name="pageStatus"
                                    value={values.pageStatus}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                >
                                    {pageStatusList.map((status) => (
                                        <option key={status.key} value={status.value}>
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                                {errors.pageStatus && <span className="text-sm text-red-400">{errors.pageStatus}</span>}
                            </div>

                            {/* PUBLISH DATE */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Publish Date
                                </label>

                                <input
                                    type="date"
                                    name="startDate"
                                    value={values.startDate}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                />
                                {errors.startDate && <span className="text-sm text-red-400">{errors.startDate}</span>}
                            </div>

                            {/* ARCHIVE DATE */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Archive Date
                                </label>

                                <input
                                    type="date"
                                    name="endDate"
                                    value={values.endDate}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                />
                                {errors.endDate && <span className="text-sm text-red-400">{errors.endDate}</span>}
                            </div>

                            {/* DESCRIPTION */}
                            <div className="md:col-span-2">
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Description
                                </label>

                                <textarea
                                    rows="5"
                                    name="description"
                                    value={values.description}
                                    onChange={handleChange}
                                    placeholder="Write description..."
                                    className="w-full px-4 py-2 transition border border-slate-200 bg-slate-50/70 outline-none resize-none rounded-2xl focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10"
                                />
                                {errors.description && <span className="text-sm text-red-400">{errors.description}</span>}
                            </div>

                            {/* FILE */}
                            <div className="md:col-span-2">
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Upload File
                                </label>

                                <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl">
                                    <input
                                        type="file"
                                        onChange={(e) => setFieldValue("file", e.target.files[0])}
                                        className="w-full text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50 rounded-b-3xl">

                        <button
                            onClick={onClose}
                            className="px-4 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={handleSubmit}
                            className="px-4 py-2 font-semibold text-white transition bg-[#244b7b] rounded-2xl hover:bg-[#17365d]"
                        >
                            {values?.id
                                ? "Update Policy"
                                : "Add Policy"}
                        </button>
                    </div>
                </div>
            }
            {isAdmin &&
                <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl animate-fadeIn">

                    {/* HEADER */}
                    <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-[#142d4d] to-[#2e6394] rounded-t-3xl">

                        <div>
                            <h3 className="text-2xl font-bold text-white">
                                {values?.id
                                    ? "Edit Policy"
                                    : "Add Policy"}
                            </h3>

                            <p className="mt-1 text-sm text-blue-100">
                                Fill all required details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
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

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {policy.title || "N/A"}
                                </div>
                            </div>

                            {/* CATEGORY */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Is New
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {policy.isNew || "N/A"}
                                </div>

                            </div>

                            {/* PUBLISH DATE */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Publish Date
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {policy.startDate || "N/A"}
                                </div>
                            </div>

                            {/* ARCHIVE DATE */}
                            <div>
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Archive Date
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {policy.endDate || "N/A"}
                                </div>
                            </div>

                            {/* DESCRIPTION */}
                            <div className="md:col-span-2">
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Description
                                </label>

                                <div className="min-h-24 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                                    {policy.description || "No description available"}
                                </div>
                            </div>

                            {/* FILE */}
                            <div className="md:col-span-2">
                                <label className="block mb-2 text-sm font-semibold text-gray-700">
                                    Upload File
                                </label>

                                {values.imageUrl ? (
                                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                                        {policy.imageUrl}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-sm text-slate-400">
                                        Document not available
                                    </div>
                                )}
                            </div>

                            {/* CURRENT STATUS */}
                            <div>
                                <label className="mb-2 flex items-center gap-2
                                                        text-sm font-semibold text-slate-600">
                                    <FiClock />
                                    CURRENT STATUS
                                </label>

                                <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(policy.pageStatus)}`}>
                                    {policy.pageStatus || "N/A"}
                                </span>
                            </div>

                            {/* ADMIN STATUS UPDATE */}
                            <div className="rounded-xl border border-blue-100
                                                    bg-blue-50/60 p-4">

                                <label className="mb-2 flex items-center gap-2
                                                        text-sm font-bold text-slate-700">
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
                    </div>

                    {/* FOOTER */}
                    <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50 rounded-b-3xl">

                        <button
                            onClick={onClose}
                            className="px-4 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={() => handleUpdate(policy.id, pageStatus)}
                            className="px-4 py-2 font-semibold text-white transition bg-[#244b7b] rounded-2xl hover:bg-[#17365d]"
                        >
                            Update Policy
                        </button>
                    </div>
                </div>
            }
        </div>
    )
}

export default PolicyForm