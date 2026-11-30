import { useFormik } from 'formik';
import React, { useState } from 'react'
import RESTClient from '../../services/RESTClient';
import { FaEdit } from 'react-icons/fa';
import { ImageRenderer } from '../../utils/ImageRenderer';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { FiCheckCircle, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/authContext';

const LogoForm = ({ logo, onClose }) => {
    const [pageStatus, setPageStatus] = useState(null);
    const { values, handleChange, handleReset, handleSubmit, errors, setErrors, setFieldValue } = useFormik({
        initialValues: logo,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            const formData = new FormData();
            formData.append("file", value.file);
            delete value.file;
            formData.append(
                "request",
                new Blob(
                    [JSON.stringify(value)],
                    { type: "application/json" }
                )
            );
            await RESTClient.postFormData("/cms/admin/logo", formData)
                .then(response => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.error("ERROR: ", error.response);
                })
        }
    })

    const { isContentManager, isAdmin} = useAuth();

    const handleUpdate = async (logoId, pageStatus) => {
        await RESTClient.patch(`/cms/admin/logo/change-status?logoId=${logoId}&status=${pageStatus}`)
            .then(response => {
                toast.success(response.data);
                onClose();
            })
            .catch(error => {
                toast.error(error.response.data?.message);
                console.error("ERROR: ", error.response.data);
            })
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-slate-950/60 backdrop-blur-sm"
            onClick={onClose}
        >
            {isContentManager &&
                <div className="logo-modal relative w-full max-w-3xl overflow-hidden bg-white shadow-2xl rounded-2xl" onClick={(e) => e.stopPropagation()} >

                    {/* HEADER */}

                    <div className="logo-header flex items-center justify-between px-5 py-4 md:px-6">

                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FaEdit />
                                <span>Logo Details</span>
                            </div>

                            <h3 className="text-2xl font-bold text-white">
                                {values.id ? "Edit Logo" : "Add Logo"}
                            </h3>

                            <p className="mt-1 text-sm text-blue-100/80">
                                Configure website logo details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="logo-btn relative z-10 flex items-center justify-center text-2xl text-white transition-all border border-white/20 rounded-xl w-10 h-10 hover:bg-white/20"
                        >
                            ×
                        </button>

                    </div>

                    {/* BODY */}

                    <div className="max-h-[75vh] overflow-y-auto px-5 py-5 bg-white md:px-6">

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* TITLE */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Title *
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={values.title}
                                    onChange={handleChange}
                                    placeholder="Enter logo title"
                                    className="logo-input w-full px-4 py-3 text-sm transition border border-slate-200 bg-slate-50/70 outline-none rounded-xl"
                                />
                                {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
                            </div>

                            {/* STATUS */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Page Status *
                                </label>

                                <select
                                    name="pageStatus"
                                    value={values.pageStatus}
                                    onChange={handleChange}
                                    className="logo-input w-full px-4 py-3 text-sm transition border border-slate-200 bg-slate-50/70 outline-none rounded-xl"
                                >
                                    {pageStatusList.map((status) => (
                                        <option key={status.key} value={status.value}>
                                            {status.value}
                                        </option>
                                    ))}
                                </select>
                                {errors.pageStatus && <span className="text-sm text-red-400">{errors.pageStatus}</span>}
                            </div>

                            {/* FILE UPLOAD */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Upload Logo
                                </label>

                                <div className="logo-upload p-4 border-2 border-blue-200 border-dashed rounded-xl bg-blue-50/40">

                                    <input
                                        type="file"
                                        accept=".jpg,.jpeg,.png"
                                        className="w-full text-sm"
                                        onChange={(e) => setFieldValue("file", e.target.files[0])}
                                    />

                                    <p className="mt-2 text-xs text-slate-500">
                                        JPG, JPEG, PNG supported (up to 5 MB)
                                    </p>
                                    {errors.file && <span className="text-sm text-red-400">{errors.file}</span>}

                                </div>
                            </div>

                            {/* LOGO URL */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Logo URL
                                </label>

                                <input
                                    type="text"
                                    name="logoUrl"
                                    value={values.logoUrl}
                                    onChange={handleChange}
                                    placeholder="Enter logo URL (optional)"
                                    className="logo-input w-full px-4 py-3 text-sm transition border border-slate-200 bg-slate-50/70 outline-none rounded-xl"
                                />
                                {errors.logoUrl && <span className="text-sm text-red-400">{errors.logoUrl}</span>}
                            </div>

                            {/* PREVIEW */}

                            {(values.logoPath) && (

                                <div className="md:col-span-2">

                                    <label className="block mb-3 text-sm font-semibold text-slate-700">
                                        Logo Preview
                                    </label>

                                    <div className="flex items-center justify-center min-h-[220px] p-6 overflow-hidden border border-slate-200 rounded-2xl bg-slate-50">

                                        <ImageRenderer
                                            imageUrl={values.logoPath}
                                            alt="Logo Preview"
                                        />

                                    </div>

                                </div>

                            )}

                        </div>

                    </div>

                    {/* FOOTER */}

                    <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-slate-100 bg-slate-50 md:px-6">

                        <button
                            onClick={onClose}
                            className="logo-btn px-5 py-2.5 text-sm font-semibold transition border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-100"
                        >
                            Cancel
                        </button>

                        <button
                            type='submit'
                            onClick={handleSubmit}
                            className="logo-btn px-5 py-2.5 text-sm font-semibold text-white transition bg-gradient-to-r from-[#17365d] to-[#285888] rounded-xl hover:shadow-lg"
                        >
                            {values.id ? "Update Logo" : "Save Logo"}
                        </button>

                    </div>

                </div>
            }

            {isAdmin &&
                <div
                    className="logo-modal relative w-full max-w-3xl overflow-hidden bg-white shadow-2xl rounded-2xl"
                    onClick={(e) => e.stopPropagation()}
                >

                    {/* HEADER */}

                    <div className="logo-header flex items-center justify-between px-5 py-4 md:px-6">

                        <div className="relative z-10">
                            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100">
                                <FaEdit />
                                <span>Logo Details</span>
                            </div>

                            <h3 className="text-2xl font-bold text-white">
                                {values.id ? "Edit Logo" : "Add Logo"}
                            </h3>

                            <p className="mt-1 text-sm text-blue-100/80">
                                Configure website logo details
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="logo-btn relative z-10 flex items-center justify-center text-2xl text-white transition-all border border-white/20 rounded-xl w-10 h-10 hover:bg-white/20"
                        >
                            ×
                        </button>

                    </div>

                    {/* BODY */}

                    <div className="max-h-[75vh] overflow-y-auto px-5 py-5 bg-white md:px-6">

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                            {/* TITLE */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Title *
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {logo.title || "N/A"}
                                </div>
                            </div>

                            {/* LOGO URL */}

                            <div>
                                <label className="block mb-2 text-sm font-semibold text-slate-700">
                                    Logo URL
                                </label>

                                <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                    {logo.logoUrl || "N/A"}
                                </div>
                            </div>

                            {/* PREVIEW */}

                            {(values.logoPath) && (

                                <div className="md:col-span-2">

                                    <label className="block mb-3 text-sm font-semibold text-slate-700">
                                        Logo Preview
                                    </label>

                                    <div className="flex items-center justify-center min-h-[220px] p-6 overflow-hidden border border-slate-200 rounded-2xl bg-slate-50">

                                        <ImageRenderer
                                            imageUrl={values.logoPath}
                                            alt="Logo Preview"
                                        />

                                    </div>

                                </div>

                            )}
                            <div>
                                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-600">
                                    <FiClock />
                                    CURRENT STATUS
                                </label>

                                <span className={`inline-flex rounded-lg px-3 py-2 text-xs font-bold ${statusClass(logo.pageStatus)}`}>
                                    {logo.pageStatus || "N/A"}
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

                    </div>

                    {/* FOOTER */}

                    <div className="flex items-center justify-end gap-3 px-5 py-4 border-t border-slate-100 bg-slate-50 md:px-6">

                        <button
                            onClick={onClose}
                            className="logo-btn px-5 py-2.5 text-sm font-semibold transition border border-slate-300 rounded-xl text-slate-600 hover:bg-slate-100"
                        >
                            Cancel
                        </button>

                        <button
                            onClick={() => handleUpdate(logo.id, pageStatus)}
                            className="logo-btn px-5 py-2.5 text-sm font-semibold text-white transition bg-gradient-to-r from-[#17365d] to-[#285888] rounded-xl hover:shadow-lg"
                        >
                            {values.id ? "Update Logo" : "Save Logo"}
                        </button>

                    </div>

                </div>

            }
        </div>
    )
}

export default LogoForm