import { useState, useEffect, Fragment } from "react";
import adminAPI from "../../api/AdminAPI";
import RESTClient from "../../services/RESTClient";
import { toast } from "react-toastify";
import { pageStatusList } from "../../utils/constants";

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
    setFormData({
      id: item.id,
      title: item.title || "",
      lang: item.lang,
      contentType: item.contentType,
      location: item.location,
      parentId: item.parentId === null ? "" : item.parentId,
      webUrl: item.webUrl || "",
      icon: item.icon || "",
      displayOrder: item.displayOrder || "",
      externalLink: item.externalLink || false,
      pageStatus: item.pageStatus || "DRAFT",
    });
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

  const handleSubmit = async (payload) => {
    try {
      if (editId && Number(payload.parentId) === editId) {
        return showMessage("Menu cannot be parent of itself");
      }
      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("request", new Blob([JSON.stringify(payload)], { type: "application/json" }));
      console.log("Payload: ", payload);
      await RESTClient.postFormData("/cms/admin/menu", formData)
        .then(response => toast.success(response.data))
        .catch(error => console.log("Error: ", error));
      await fetchMenus();
      closeModal();
    } catch (err) {
      console.error(err);
      showMessage("Something went wrong");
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

  return (
    <div className="w-full overflow-x-hidden bg-gray-100 p-2 sm:p-2">
      {showToast && (
        <div className="fixed top-5 right-5 z-[9999] flex items-center gap-3 px-4 py-3.5 text-sm font-semibold text-white bg-orange-500 rounded-md shadow">
          <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-500">✓</span>
          {toastMsg}
        </div>
      )}

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md overflow-hidden bg-white shadow-2xl rounded-2xl">
            <div className="p-5">
              <div className="flex items-center justify-center w-14 h-14 mb-3 rounded-2xl bg-red-50 text-red-500 text-2xl">!</div>
              <h3 className="text-xl font-bold text-slate-900">Delete this menu?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">This action cannot be undone. The selected menu will be removed from the menu management list.</p>
            </div>
            <div className="flex justify-end gap-3 px-5 py-3 border-t border-gray-200 bg-gray-50">
              <button type="button" onClick={() => setShowDeleteModal(false)} className="px-4 py-2.5 text-sm font-semibold border rounded-xl border-gray-300 bg-white text-gray-700 hover:bg-gray-100">Cancel</button>
              <button type="button" onClick={() => handleDelete(deleteId)} className="px-4 py-2.5 text-sm font-semibold text-white rounded-xl bg-red-500 hover:bg-red-600">Delete Menu</button>
            </div>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden bg-white shadow-xl rounded-xl">
            <div className="flex items-center justify-between px-4 py-2 bg-orange-500">
              <div>
                <div className="flex items-center gap-1 mb-0 text-xs font-semibold tracking-widest uppercase text-orange-100">
                  Menu Management
                </div>
                <h2 className="text-lg font-bold text-white">{editId ? "Edit Menu" : "Create New Menu"}</h2>
              </div>
              <button type="button" onClick={closeModal} className="flex items-center justify-center w-10 h-10 text-xl rounded-xl text-slate-300 bg-white/10 hover:bg-white/20 hover:text-white">×</button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto">
              <div className="p-5 space-y-7">
                <section>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-orange-600 rounded-lg bg-orange-50">01</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Basic Information</h4>
                      <p className="text-xs text-slate-400">Set the menu name and hierarchy.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Menu Name <span className="text-orange-500">*</span></label>
                      <input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} placeholder="e.g. Applications" className="w-full px-4 py-2 text-sm transition bg-white border outline-none rounded-xl border-slate-200 text-slate-800 placeholder:text-slate-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
                    </div>
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Parent Menu</label>
                      <select value={formData.parentId} onChange={(e) => setFormData({ ...formData, parentId: e.target.value })} className="w-full px-4 py-2 text-sm bg-white border outline-none rounded-xl border-slate-200 text-slate-700 focus:border-orange-400 focus:ring-4 focus:ring-orange-50">
                        <option value={null}>Top Level Menu — No Parent</option>
                        {parentMenus.filter((menu) => menu.id !== editId).map((menu) => <option key={menu.id} value={menu.id}>{menu.title}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Content Type<span className="text-orange-500">*</span></label>
                      <select value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50">
                        <option value="">--Select Position--</option>
                        <option value="Header">Header</option>
                        <option value="Footer">Footer</option>
                      </select>                    </div>
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Language</label>
                      <select value={formData.lang} onChange={(e) => setFormData({ ...formData, lang: e.target.value })} className="w-full px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50">
                        <option value="">--Select language--</option>
                        <option value="hi">Hindi</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                  </div>
                </section>

                <section className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-orange-600 rounded-lg bg-orange-50">02</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Destination</h4>
                      <p className="text-xs text-slate-400">Add an internal URL or upload a document.</p>
                    </div>
                  </div>
                  <label className="block mb-2 text-sm font-semibold text-slate-700">URL / Document Path <span className="text-orange-500">*</span></label>
                  <div className="flex flex-col gap-3 md:flex-row">
                    <input type="text" value={formData.webUrl} onChange={(e) => setFormData({ ...formData, webUrl: e.target.value })} placeholder="https://example.com/page" className="flex-1 px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
                    <label className={`flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-xl cursor-pointer whitespace-nowrap ${isUploading ? "bg-slate-200 text-slate-500" : "bg-orange-50 text-orange-700 hover:bg-orange-100"}`}>
                      {isUploading ? "Uploading..." : "Upload File"}
                      <input type="file" onChange={handleFileChange} className="hidden" accept=".pdf,.doc,.docx,.xlsx,.png,.jpg" disabled={isUploading} />
                    </label>
                  </div>
                  {selectedFile && <p className="mt-2 text-xs text-slate-500">Selected: <span className="font-semibold text-slate-700">{selectedFile.name}</span></p>}
                </section>

                <section className="pt-4 border-t border-slate-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex items-center justify-center w-8 h-8 text-sm font-bold text-orange-600 rounded-lg bg-orange-50">03</div>
                    <div>
                      <h4 className="font-bold text-slate-800">Display Settings</h4>
                      <p className="text-xs text-slate-400">Control ordering, icon and visibility.</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Icon <span className="font-normal text-slate-400">(Optional)</span></label>
                      <input type="text" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })} placeholder="☰ or icon class" className="w-full px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
                    </div>
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Display Order <span className="text-orange-500">*</span></label>
                      <input type="number" value={formData.displayOrder} onChange={(e) => setFormData({ ...formData, displayOrder: e.target.value })} placeholder="1" className="w-full px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
                    </div>
                    <div>
                      <label className="block mb-2 text-sm font-semibold text-slate-700">Status</label>
                      <select value={formData.pageStatus} onChange={(e) => setFormData({ ...formData, pageStatus: e.target.value })} className="w-full px-4 py-2 text-sm border outline-none rounded-xl border-slate-200 focus:border-orange-400 focus:ring-4 focus:ring-orange-50">
                        {pageStatusList.map((status) => (
                          <option key={status.key} value={status.value}>
                            {status.value}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <label className="flex items-center gap-3 mt-3 p-4 border rounded-xl border-gray-200 bg-gray-50 cursor-pointer">
                    <input type="checkbox" checked={formData.externalLink} onChange={(e) => setFormData({ ...formData, externalLink: e.target.checked })} className="w-4 h-4 accent-orange-500" />
                    <span>
                      <span className="block text-sm font-semibold text-slate-700">External Link</span>
                      <span className="block mt-0.5 text-xs text-slate-400">Open this menu destination as an external resource.</span>
                    </span>
                  </label>
                </section>
              </div>
            </div>

            <div className="flex justify-end gap-3 px-5 py-3 border-t border-gray-200 bg-gray-50">
              <div class="flex-shrink-0 flex justify-end gap-3 px-5 py-2.5 bg-gray-50">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={() => handleSubmit(formData)}
                  disabled={isUploading}
                  className="px-4 py-2.5 text-sm font-semibold text-white rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {editId ? "Update Menu" : "Create Menu"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="w-full max-w-none overflow-hidden bg-white border shadow-sm rounded-none md:rounded-xl border-slate-200">
        <div className="w-full max-w-none overflow-hidden bg-orange-500 ">
          <div className="px-4 py-2.5 border-b border-slate-100 sm:px-4 sm:py-3 lg:px-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                {/* <div className="flex items-center gap-2 mb-2 text-xs font-bold tracking-widest uppercase text-orange-500">
                Administration <span className="text-slate-300"></span> Navigation
              </div> */}
                <h2 className="text-xl font-bold text-white sm:text-2xl">Menu Management</h2>
                <p className="mt-1 text-sm text-orange-50">Organize your website navigation and menu hierarchy.</p>
              </div>
              <button type="button" onClick={openAddModal} className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-orange bg-white rounded-md  hover:bg-orange-100">
                <span className="text-lg leading-none">+</span> Add Menu
              </button>
            </div>
          </div>

        </div>

        <div className="px-4 py-2 sm:px-4 md:px-4 bg-gray-100">
          <div className="relative max-w-full">
            <span className="absolute -translate-y-1/2 left-4 top-1/2 text-slate-400">⌕</span>
            <input type="text" placeholder="Search by menu name, URL or status..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full py-3.5 pl-11 pr-10 text-sm bg-white border outline-none rounded-xl border-slate-200 text-slate-700 placeholder:text-slate-400 focus:border-orange-400 focus:ring-4 focus:ring-orange-50" />
            {search && <button type="button" onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-7 h-7 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700">×</button>}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-xs sm:text-sm">
            <colgroup>
              <col className="w-[46%] lg:w-[6%]" />
              <col className="w-[46%] lg:w-[28%]" />
              <col className="w-[12%] lg:w-[8%]" />
              <col className="w-[20%] lg:w-[26%]" />
              <col className="w-[10%] lg:w-[8%]" />
              <col className="w-[12%] lg:w-[10%]" />
              <col className="w-[14%] lg:w-[14%]" />
            </colgroup>
            <thead>
              <tr className="text-xs tracking-wide uppercase border-y border-orange-500 bg-orange-500 text-white">
                <th className="ps-4 py-2.5 text-left">S.NO</th>
                <th className="px-4 py-2.5 font-bold text-left">Menu</th>
                <th className="hidden px-3 py-2.5 font-bold text-left lg:table-cell">Parent</th>
                <th className="hidden px-3 py-2.5 font-bold text-left lg:table-cell">URL</th>
                <th className="px-3 py-2.5 font-bold text-center">Position</th>
                <th className="px-4 py-2.5 font-bold text-left">Status</th>
                <th className="px-4 py-2.5 font-bold text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {menus.length > 0 ? renderMenuRows(menus) : (
                <tr>
                  <td colSpan="6" className="px-4 py-8 text-center">
                    <div className="flex items-center justify-center w-14 h-14 mx-auto mb-3 rounded-2xl bg-slate-100 text-slate-400">☰</div>
                    <div className="font-semibold text-slate-700">No menus available</div>
                    <div className="mt-1 text-sm text-slate-400">Create your first menu to start building the navigation.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          {/* SHOWING */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t">

            <p className="text-sm text-gray-600">
              Showing{" "}
              <span className="font-semibold">
                {indexOfFirstItem + 1}
              </span>{" "}
              to{" "}
              <span className="font-semibold">
                {Math.min(
                  indexOfLastItem,
                  totalElements
                )}
              </span>{" "}
              of{" "}
              <span className="font-semibold">
                {totalElements}
              </span>{" "}
              entries
            </p>

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex items-center gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() =>
                    setCurrentPage(
                      currentPage - 1
                    )
                  }
                  className="px-4 py-2 border rounded-lg disabled:opacity-50"
                >
                  Prev
                </button>

                {[...Array(totalPages)].map(
                  (_, i) => (
                    <button
                      key={i}
                      onClick={() =>
                        setCurrentPage(i + 1)
                      }
                      className={`px-4 py-2 rounded-lg ${currentPage === i + 1
                        ? "bg-orange-500 text-white"
                        : "border"
                        }`}
                    >
                      {i + 1}
                    </button>
                  )
                )}

                <button
                  disabled={
                    currentPage === totalPages
                  }
                  onClick={() =>
                    setCurrentPage(
                      currentPage + 1
                    )
                  }
                  className="px-4 py-2 border rounded-lg disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>

        {/* <div className="flex flex-col gap-2 px-4 py-2.5 text-xs border-t border-slate-100 md:flex-row md:items-center md:justify-between md:px-5 text-slate-400">
          <span>Showing {totalMenus} menu{totalMenus !== 1 ? "s" : ""}</span>
          <span className="hidden sm:inline">Use arrows to expand or collapse child menus.</span>
        </div> */}
      </div>
    </div>
  );
};

export default Menu;
