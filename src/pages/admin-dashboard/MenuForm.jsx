import { useFormik } from 'formik';
import React, { useState } from 'react'
import { FiArrowUpRight, FiCheckCircle, FiClock, FiGlobe, FiLayers, FiLink, FiMenu, FiX } from 'react-icons/fi'
import { toast } from 'react-toastify';
import RESTClient from '../../services/RESTClient';
import { pageStatusList, pageStatusOptions, statusClass } from '../../utils/constants';
import { useAuth } from '../../context/authContext';

const MenuForm = ({ menu, onClose, parentMenus }) => {

    const [pageStatus, setPageStatus] = useState(null);
    const [isUploading, setIsUploading] = useState(false);
    const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors } = useFormik({
        initialValues: menu,
        validationSchema: null,
        enableReinitialize: true,
        onSubmit: async (value, action) => {
            if (Number(value.parentId) === value.id) {
                return showMessage("Menu cannot be parent of itself");
            }
            const formData = new FormData();
            formData.append("file", value.file);
            delete value.file;
            formData.append("request", new Blob([JSON.stringify(value)], { type: "application/json" }));
            await RESTClient.postFormData("/cms/admin/menu", formData)
                .then(response => {
                    toast.success(response.data);
                    action.resetForm();
                    onClose();
                })
                .catch(error => {
                    if (error.response.status === 400) {
                        setErrors(error.response.data);
                    }
                    console.log("Error: ", error);
                });
        }
    })

    const handleUpdate = async (id, status) => {
        await RESTClient.patch(`/cms/admin/menu/change-status?menuId=${id}&status=${status}`)
            .then(response => {
                toast.success(response.data);
                onClose();
            })
            .catch(error => {
                toast.error(error.response.data?.message);
                console.error("ERROR: ", error.response.data);
            });
    }

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setSelectedFile(file);

        try {
            const uploadData = new FormData();
            toast.success("File uploaded successfully");
        } catch (err) {
            console.error("File upload failed:", err);
            toast.error("File upload failed");
        } finally {
            setIsUploading(false);
        }
    };

    const { isContentManager, isAdmin} = useAuth();

    const inputClass =
        "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";
    const labelClass =
        "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

    return (
        <div>
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={onClose}>
                {isContentManager &&
                    <div className="contact-panel contact-modal w-full max-w-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="contact-header flex items-center justify-between px-5 py-5 md:px-6">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100"><FiLayers size={14} /><span>Menu Details</span></div>
                                <h2 className="text-xl font-bold text-white">{values?.id ? "Edit Menu" : "Add Menu"}</h2>
                                <p className="mt-1.5 text-xs text-blue-100/80">Fill in the menu information</p>
                            </div>
                            <button type="button" onClick={onClose} title="Close form" className="contact-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"><FiX size={18} /></button>
                        </div>

                        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiMenu size={15} /></span>MENU NAME <span className="text-red-500">*</span></label>
                                    <input type="text" name="title" value={values.title} onChange={handleChange} placeholder="e.g. Applications" className={inputClass} />
                                    {errors.title && <span className="text-sm text-red-400">{errors.title}</span>}
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLayers size={15} /></span>PARENT MENU</label>
                                    <select name="parentId" value={values.parentId} onChange={handleChange} className={`${inputClass} cursor-pointer`}>
                                        <option value={null}>Top Level Menu — No Parent</option>
                                        {parentMenus.filter((menu) => menu.id !== values.id).map((menu) => <option key={menu.id} value={menu.id}>{menu.title}</option>)}
                                    </select>
                                    {errors.parentId && <span className="text-sm text-red-400">{errors.parentId}</span>}
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLayers size={15} /></span>POSITION <span className="text-red-500">*</span></label>
                                    <select name="location" value={values.location} onChange={handleChange} className={`${inputClass} cursor-pointer`}>
                                        <option value="">--Select Position--</option>
                                        <option value="Header">Header</option>
                                        <option value="Footer">Footer</option>
                                    </select>
                                    {errors.location && <span className="text-sm text-red-400">{errors.location}</span>}
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiGlobe size={15} /></span>LANGUAGE</label>
                                    <select name="lang" value={values.lang} onChange={handleChange} className={`${inputClass} cursor-pointer`}>
                                        <option value="">--Select language--</option>
                                        <option value="hi">Hindi</option>
                                        <option value="en">English</option>
                                    </select>
                                    {errors.lang && <span className="text-sm text-red-400">{errors.lang}</span>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLink size={15} /></span>URL / DOCUMENT PATH <span className="text-red-500">*</span></label>
                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <input type="text" name="webUrl" value={values.webUrl} onChange={handleChange} placeholder="https://example.com/page" className={`${inputClass} flex-1`} />
                                        <label className={`flex items-center justify-center rounded-xl px-4 py-3 text-sm font-bold ${isUploading ? "bg-slate-200 text-slate-500" : "cursor-pointer bg-blue-50 text-blue-700 hover:bg-blue-100"}`}>
                                            {isUploading ? "Uploading..." : "Upload File"}
                                            <input type="file" onChange={handleFileChange} className="hidden" accept=".pdf,.doc,.docx,.xlsx,.png,.jpg" disabled={isUploading} />
                                        </label>
                                        {errors.file && <span className="text-sm text-red-400">{errors.file}</span>}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiMenu size={15} /></span>ICON <span className="font-normal text-slate-400">(Optional)</span></label>
                                    <input type="text" name="icon" value={values.icon} onChange={handleChange} placeholder="☰ or icon class" className={inputClass} />
                                    {errors.icon && <span className="text-sm text-red-400">{errors.icon}</span>}
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiCheckCircle size={15} /></span>DISPLAY ORDER <span className="text-red-500">*</span></label>
                                    <input type="number" name="displayOrder" value={values.displayOrder} onChange={handleChange} placeholder="1" className={inputClass} />
                                    {errors.displayOrder && <span className="text-sm text-red-400">{errors.displayOrder}</span>}
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiCheckCircle size={15} /></span>STATUS</label>
                                    <select name="pageStatus" value={values.pageStatus} onChange={handleChange} className={`${inputClass} cursor-pointer`}>
                                        {pageStatusList.map((status) => <option key={status.key} value={status.value}>{status.value}</option>)}
                                    </select>
                                    {errors.pageStatus && <span className="text-sm text-red-400">{errors.pageStatus}</span>}
                                </div>
                                <label className="md:col-span-2 flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                                    <input type="checkbox" name="externalLink" checked={values.externalLink} onChange={handleChange} className="h-4 w-4 accent-[#17365d]" />
                                    <span><span className="block text-sm font-bold text-slate-700">External Link</span><span className="mt-0.5 block text-xs text-slate-400">Open this menu destination as an external resource.</span></span>
                                </label>
                                {errors.externalLink && <span className="text-sm text-red-400">{errors.externalLink}</span>}
                            </div>

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                                <button type="button" onClick={onClose} className="contact-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50">Cancel</button>
                                <button type="button" onClick={handleSubmit} disabled={isUploading} className="contact-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-50 disabled:cursor-not-allowed">
                                    <FiCheckCircle size={17} /> {values?.id ? "Update Menu" : "Publish Menu"} <FiArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                }
                {isAdmin &&
                    <div className="contact-panel contact-modal w-full max-w-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
                        <div className="contact-header flex items-center justify-between px-5 py-5 md:px-6">
                            <div className="relative z-10">
                                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100"><FiLayers size={14} /><span>Menu Details</span></div>
                                <h2 className="text-xl font-bold text-white">{values?.id ? "Edit Menu" : "Add Menu"}</h2>
                                <p className="mt-1.5 text-xs text-blue-100/80">Fill in the menu information</p>
                            </div>
                            <button type="button" onClick={onClose} title="Close form" className="contact-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"><FiX size={18} /></button>
                        </div>

                        <div className="max-h-[75vh] space-y-5 overflow-y-auto p-5 md:p-6">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiMenu size={15} /></span>MENU NAME <span className="text-red-500">*</span></label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.title || "N/A"}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLayers size={15} /></span>PARENT MENU</label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.parentId || "N/A"}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLayers size={15} /></span>POSITION <span className="text-red-500">*</span></label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.location || "N/A"}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiGlobe size={15} /></span>LANGUAGE</label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.lang || "N/A"}
                                    </div>
                                </div>
                                <div className="md:col-span-2">
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiLink size={15} /></span>URL / DOCUMENT PATH <span className="text-red-500">*</span></label>
                                    <div className="flex flex-col gap-3 sm:flex-row">
                                        <input type="text" name="webUrl" value={values.webUrl} onChange={handleChange} placeholder="https://example.com/page" className={`${inputClass} flex-1`} />
                                        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                            {values.webUrl || "N/A"}
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiMenu size={15} /></span>ICON <span className="font-normal text-slate-400">(Optional)</span></label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.icon || "N/A"}
                                    </div>
                                </div>
                                <div>
                                    <label className={labelClass}><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700"><FiCheckCircle size={15} /></span>DISPLAY ORDER <span className="text-red-500">*</span></label>
                                    <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800">
                                        {values.displayOrder || "N/A"}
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

                            <div className="flex flex-col gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                                <button type="button" onClick={onClose} className="contact-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50">Cancel</button>
                                <button type="button" onClick={() => handleUpdate(menu.id, pageStatus)} disabled={isUploading} className="contact-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-50 disabled:cursor-not-allowed">
                                    <FiCheckCircle size={17} /> Update Menu <FiArrowUpRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}

export default MenuForm