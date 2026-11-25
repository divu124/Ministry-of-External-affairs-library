import { useState, useEffect, Fragment } from "react";
import adminAPI from "../../api/AdminAPI";
import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";
import {
  FiEdit2,
  FiTrash2,
  FiPlus,
  FiX,
  FiSearch,
  FiRefreshCw,
  FiMenu,
  FiLink,
  FiLayers,
  FiCheckCircle,
  FiArrowUpRight,
  FiGlobe,
} from "react-icons/fi";
import { useFormik } from "formik";

const Menu = () => {
  const [menus, setMenus] = useState([]);
  const [parentMenus, setParentMenus] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const [formData, setFormData] = useState({
    id: null,
    title: "",
    lang: "",
    contentType: "",
    location: "",
    parentId: null,
    webUrl: "",
    icon: "",
    displayOrder: "",
    externalLink: false,
    pageStatus: "DRAFT",
  });

  const { values, handleChange, handleBlur, handleReset, handleSubmit, errors, setErrors } = useFormik({
    initialValues: formData,
    validationSchema: null,
    enableReinitialize: true,
    onSubmit: async (value, action) => {
      if (editId && Number(value.parentId) === editId) {
        return showMessage("Menu cannot be parent of itself");
      }
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("request", new Blob([JSON.stringify(value)], { type: "application/json" }));
      await RESTClient.postFormData("/cms/admin/menu", formData)
        .then(response => {
          toast.success(response.data);
          fetchMenus();
          closeModal();
        })
        .catch(error => {
          if (error.response.status === 400) {
            setErrors(error.response.data);
          }
          console.log("Error: ", error);
        });
    }
  })
  // ================= PAGINATION =================
  const indexOfLastItem = currentPage * pageSize;
  const indexOfFirstItem = indexOfLastItem - pageSize;

  const showMessage = (message) => {
    setToastMsg(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2200);
  };

  const flattenMenuTree = (menuList, prefix = "") => {
    let result = [];
    menuList.forEach((item) => {
      const displayName = prefix ? `${prefix} > ${item.title}` : item.title;
      result.push({
        id: item.id,
        title: displayName,
        originalName: item.title,
        parentId: item.parentId,
      });
      result = result.concat(flattenMenuTree(item.children, displayName));

    });
    return result;
  };

  const fetchMenus = async () => {
    try {
      const response = await RESTClient.get("cms/admin/menus", {
        params: {
          page: currentPage - 1,
          pageSize: pageSize,
          sortBy: "createdOn",
          direction: "DESC",
          title: search
        }
      });
      let { content, totalElements, totalPages } = response.data;
      setMenus(content);
      setTotalElements(totalElements);
      setTotalPages(totalPages);
      setPageSize(response.data?.pageSize);
      setParentMenus(flattenMenuTree(content));
    } catch (err) {
      console.error("Failed to fetch menus:", err);
      showMessage("Unable to load menus");
    }
  };

  useEffect(() => {
    fetchMenus();
  }, [currentPage]);

  const resetForm = () => {
    setEditId(null);
    setSelectedFile(null);
    setFormData({
      id: null,
      title: "",
      lang: "",
      contentType: "",
      location: "",
      parentId: "",
      webUrl: "",
      icon: "",
      displayOrder: "",
      externalLink: false,
      pageStatus: "DRAFT",
    });
  };

  const openAddModal = () => {
    resetForm();
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setSelectedFile(null);
    setFormData(item);
    setShowModal(true);
  };

  const handleDelete = async (menuId) => {
    await RESTClient.patch("cms/admin/menu/delete?menuId=" + menuId)
      .then(response => {
        toast.success(response.data);
        setShowDeleteModal(false);
        fetchMenus();
      })
      .catch(error => console.error("ERROR: ", error));
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setSelectedFile(file);
    setIsUploading(true);

    try {
      const uploadData = new FormData();
      uploadData.append("file", file);
      showMessage("File uploaded successfully");
    } catch (err) {
      console.error("File upload failed:", err);
      showMessage("File upload failed");
    } finally {
      setIsUploading(false);
    }
  };

  const renderMenuRows = (items, depth = 0) => {
    return items.map((item, index) => {
      return (
        <Fragment key={item.id}>
          <tr className="group border-b border-slate-100 transition hover:bg-orange-50">

            <td className="px-3 py-2.5">
              {indexOfFirstItem + index + 1}
            </td>
            <td className="px-4 py-2.5">
              <div className="flex items-center min-w-0">
                <div className="flex items-center min-w-0 gap-2">
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-800 truncate" title={item.title}>
                      {item.title}
                    </div>
                  </div>
                </div>
              </div>
            </td>

            <td className="hidden px-3 py-2.5 text-sm text-slate-500 lg:table-cell">
              {item.menuType == "1" ? <span className="text-slate-300">Root</span> : <span className="text-slate-300">Child</span>}
            </td>

            <td className="hidden px-3 py-2.5 max-w-[280px] lg:table-cell">
              <div className="px-3 py-2 font-mono text-xs truncate border rounded-lg bg-slate-50 border-slate-100 text-slate-500" title={item.url}>
                {item.web || "—"}
              </div>
            </td>

            <td className="px-3 py-2.5 text-sm font-semibold text-slate-600 text-center">{item.contentType}</td>

            <td className="hidden px-3 py-2.5 md:table-cell">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${item.pageStatus === "PUBLISH" ? "bg-green-100 text-green-700" : "bg-red-50 text-red-500"}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${item.pageStatus === "PUBLISH" ? "bg-green-500" : "bg-rose-500"}`} />
                {item.pageStatus}
              </span>
            </td>

            <td className="px-2 py-2 sm:px-3 sm:py-2.5">
              <div className="flex items-center gap-1 sm:gap-2 opacity-80 group-hover:opacity-100">
                <button
                  type="button"
                  onClick={() => handleEdit(item)}
                  className="px-2 py-1.5 text-[11px] font-semibold rounded-lg bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                  title="Edit menu"
                >
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteId(item.id);
                    setShowDeleteModal(true);
                  }}
                  className="px-2 py-1.5 text-[11px] font-semibold rounded-lg bg-red-50 text-red-500 transition hover:bg-rose-600 hover:text-white"
                  title="Delete menu"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </Fragment>
      );
    });
  };

  const totalMenus = flattenMenuTree(menus).length;
  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-700 outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-blue-300 hover:bg-white focus:border-[#244b7b] focus:bg-white focus:ring-4 focus:ring-blue-900/10";
  const labelClass =
    "mb-2.5 flex items-center gap-2 text-[13px] font-bold tracking-wide text-slate-700";

  return (
    <div className="contact-page min-h-screen bg-[#f3f6fb] p-4 md:p-6">
      <style>{`
        @keyframes contactEnter { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes contactModalEnter { from { opacity: 0; transform: scale(.96) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .contact-enter { animation: contactEnter .45s ease both; }
        .contact-panel { border: 1px solid #e8edf5; border-radius: 20px; background: white; box-shadow: 0 5px 22px rgba(25,48,82,.045); transition: box-shadow .3s ease; }
        .contact-panel:hover { box-shadow: 0 12px 32px rgba(25,48,82,.075); }
        .contact-header { background: linear-gradient(120deg, #142d4d, #204d7e 65%, #2e6394); position: relative; overflow: hidden; }
        .contact-header::after { content: ""; position: absolute; width: 190px; height: 190px; border: 1px solid rgba(255,255,255,.12); border-radius: 50%; right: -50px; top: -105px; box-shadow: 0 0 0 24px rgba(255,255,255,.035), 0 0 0 48px rgba(255,255,255,.025); pointer-events: none; }
        .contact-btn { transition: all .25s ease; }
        .contact-btn:hover { transform: translateY(-2px); filter: brightness(1.06); }
        .contact-row { transition: background .2s ease; }
        .contact-row:hover { background: #f5f8fd; }
        .contact-modal { animation: contactModalEnter .25s ease both; }
        @media (prefers-reduced-motion: reduce) { .contact-enter, .contact-modal { animation: none; } .contact-btn, .contact-panel, .contact-row { transition: none; } }
      `}</style>

      {showToast && (
        <div className="fixed top-5 right-5 z-[9999] flex items-center gap-3 px-4 py-3.5 text-sm font-semibold text-white bg-gradient-to-r from-[#17365d] to-[#285888] rounded-xl shadow-lg">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500">✓</span>
          {toastMsg}
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
          <div className="contact-modal w-full max-w-md rounded-3xl border border-slate-100 bg-white p-7 shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-3xl text-red-500"><FiTrash2 /></div>
            <h3 className="mt-5 text-center text-xl font-bold text-slate-800">Confirm Delete</h3>
            <p className="mt-2 text-center text-sm leading-6 text-slate-500">Are you sure you want to delete this menu?</p>
            <div className="mt-7 flex gap-3">
              <button type="button" onClick={() => setShowDeleteModal(false)} className="contact-btn flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50">Cancel</button>
              <button type="button" onClick={() => handleDelete(deleteId)} className="contact-btn flex-1 rounded-xl bg-red-500 py-3 text-sm font-bold text-white hover:bg-red-600 hover:shadow-lg">Delete</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm" onClick={closeModal}>
          <div className="contact-panel contact-modal w-full max-w-3xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="contact-header flex items-center justify-between px-5 py-5 md:px-6">
              <div className="relative z-10">
                <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100"><FiLayers size={14} /><span>Menu Details</span></div>
                <h2 className="text-xl font-bold text-white">{editId ? "Edit Menu" : "Add Menu"}</h2>
                <p className="mt-1.5 text-xs text-blue-100/80">Fill in the menu information</p>
              </div>
              <button type="button" onClick={closeModal} title="Close form" className="contact-btn relative z-10 flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-white/20"><FiX size={18} /></button>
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
                    {parentMenus.filter((menu) => menu.id !== editId).map((menu) => <option key={menu.id} value={menu.id}>{menu.title}</option>)}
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
                  {selectedFile && <p className="mt-2 text-xs text-slate-500">Selected: <span className="font-semibold text-slate-700">{selectedFile.name}</span></p>}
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
                <button type="button" onClick={closeModal} className="contact-btn flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm font-bold text-slate-600 hover:border-slate-300 hover:bg-slate-50">Cancel</button>
                <button type="button" onClick={handleSubmit} disabled={isUploading} className="contact-btn flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/15 disabled:opacity-50 disabled:cursor-not-allowed">
                  <FiCheckCircle size={17} /> {editId ? "Update Menu" : "Publish Menu"} <FiArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="contact-panel contact-enter overflow-hidden">
        <div className="contact-header flex items-center justify-between gap-3 px-5 py-6 md:px-6">
          <div className="relative z-10">
            <div className="mb-2 flex items-center gap-2 text-xs font-medium text-blue-100"><FiLayers size={14} /><span>Menu Management</span></div>
            <h2 className="text-xl font-bold tracking-tight text-white md:text-2xl">Menu List</h2>
            <p className="mt-1.5 text-xs text-blue-100/80">Manage your website navigation and menu hierarchy</p>
          </div>
          <button type="button" onClick={openAddModal} className="contact-btn relative z-10 flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-bold text-[#17365d] shadow-lg md:text-sm"><FiPlus size={17} />Add Menu</button>
        </div>

        <div className="p-4 md:p-5">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div><h3 className="text-base font-bold text-slate-800">All Menus</h3><p className="mt-1 text-xs text-slate-400">View and manage available menu items</p></div>
            <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-3 py-2"><span className="h-2 w-2 rounded-full bg-blue-600" /><span className="text-xs font-bold text-blue-800">{totalElements} Menus</span></div>
          </div>

          <div className="mb-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
              <div className="flex-1">
                <label className="mb-2 flex items-center gap-2 text-xs font-bold tracking-wide text-slate-600"><FiSearch className="text-blue-700" />SEARCH MENU</label>
                <input type="text" placeholder="Search menu name, URL or status..." value={search} onChange={(e) => setSearch(e.target.value)} className={inputClass} />
              </div>
              <button type="button" onClick={() => setSearch("")} className="contact-btn flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#17365d] to-[#285888] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/10"><FiRefreshCw size={15} />Reset Filter</button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1050px] text-sm">
                <thead className="bg-gradient-to-r from-[#17365d] to-[#285888]">
                  <tr>{["S.No", "Menu", "Parent", "URL", "Position", "Status", "Action"].map((heading, index) => (
                    <th key={heading} className={`border-r border-white/10 px-4 py-4 text-[11px] font-bold uppercase tracking-wider text-white last:border-r-0 ${index === 5 || index === 6 ? "text-center" : "text-left"}`}>{heading}</th>
                  ))}</tr>
                </thead>
                <tbody className="bg-white">
                  {menus.length > 0 ? menus.map((item, index) => (
                    <tr key={item.id} className="contact-row border-b border-slate-100 last:border-b-0">
                      <td className="border-r border-slate-100 px-4 py-4 text-xs font-semibold text-slate-500">{indexOfFirstItem + index + 1}</td>
                      <td className="w-[180px] border-r border-slate-100 px-4 py-4"><div className="flex items-center gap-2.5"><div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><FiMenu size={16} /></div><span className="font-bold text-slate-700">{item.title || "-"}</span></div></td>
                      <td className="border-r border-slate-100 px-4 py-4 text-xs text-slate-500">{item.menuType == "1" ? "Root" : "Child"}</td>
                      <td className="w-[260px] border-r border-slate-100 px-4 py-4 text-xs text-slate-600"><div className="flex max-w-[240px] items-center gap-2"><FiLink className="shrink-0 text-blue-600" /><span className="truncate">{item.web || "-"}</span></div></td>
                      <td className="border-r border-slate-100 px-4 py-4 text-center text-xs font-medium text-slate-600">{item.contentType || "-"}</td>
                      <td className="border-r border-slate-100 px-4 py-4 text-center"><span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold ${item.pageStatus === "PUBLISH" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}><span className={`h-1.5 w-1.5 rounded-full ${item.pageStatus === "PUBLISH" ? "bg-emerald-500" : "bg-amber-500"}`} />{item.pageStatus}</span></td>
                      <td className="px-4 py-4"><div className="flex items-center justify-center gap-2"><button type="button" onClick={() => handleEdit(item)} title="Edit Menu" className="contact-btn flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 hover:bg-amber-500 hover:text-white"><FiEdit2 size={15} /></button><button type="button" onClick={() => { setDeleteId(item.id); setShowDeleteModal(true); }} title="Delete Menu" className="contact-btn flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600 hover:bg-red-600 hover:text-white"><FiTrash2 size={15} /></button></div></td>
                    </tr>
                  )) : (
                    <tr><td colSpan="7" className="py-16 text-center"><div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><FiMenu size={25} /></div><h3 className="mt-3 font-bold text-slate-700">No Menus Found</h3><p className="mt-1 text-xs text-slate-400">No menu information available.</p></td></tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/70 px-4 py-4 md:flex-row">
              <p className="text-xs text-slate-500">Showing <span className="mx-1 font-bold text-slate-700">{totalElements === 0 ? 0 : indexOfFirstItem + 1}</span> to <span className="mx-1 font-bold text-slate-700">{Math.min(indexOfLastItem, totalElements)}</span> of <span className="mx-1 font-bold text-slate-700">{totalElements}</span> entries</p>
              {totalPages > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button type="button" disabled={currentPage === 1} onClick={() => setCurrentPage(currentPage - 1)} className="contact-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100">Prev</button>
                  {[...Array(totalPages)].map((_, i) => <button type="button" key={i} onClick={() => setCurrentPage(i + 1)} className={`contact-btn rounded-xl px-4 py-2.5 text-xs font-bold ${currentPage === i + 1 ? "bg-gradient-to-r from-[#17365d] to-[#285888] text-white shadow-md shadow-blue-900/10" : "border border-slate-200 bg-white text-slate-600 hover:bg-blue-50"}`}>{i + 1}</button>)}
                  <button type="button" disabled={currentPage === totalPages} onClick={() => setCurrentPage(currentPage + 1)} className="contact-btn rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 disabled:cursor-not-allowed disabled:opacity-40 hover:bg-slate-100">Next</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
