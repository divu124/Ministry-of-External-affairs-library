import { useState } from "react";

const Download = () => {
  const [showUploadModal, setShowUploadModal] = useState(false);
const [docName, setDocName] = useState("");
  const [docs, setDocs] = useState([
    {
      id: 1,
      name: "Operational Guidelines — APIDIP 2025",
      category: "Policy",
      size: "2.4 MB",
      date: "25 Mar 2026",
      status: "Live",
    },
    {
      id: 2,
      name: "APIDIP 2025 — Full Policy Document",
      category: "Policy",
      size: "3.8 MB",
      date: "1 Apr 2025",
      status: "Live",
    },
    {
      id: 3,
      name: "Form I — Unit Registration Application",
      category: "Form",
      size: "180 KB",
      date: "1 Apr 2025",
      status: "Live",
    },
    {
      id: 9,
      name: "AP Industrial Estate Map 2025",
      category: "Reference",
      size: "5.1 MB",
      date: "10 Feb 2026",
      status: "Draft",
    },
  ]);

  const [filter, setFilter] = useState("All");

  // ADD DOC
 const handleAdd = () => {
  setShowUploadModal(true);
};
const handleUploadSave = () => {
  if (!docName) return;

  const newDoc = {
    id: Date.now(),
    name: docName,
    category: "Policy",
    size: "1 MB",
    date: "Today",
    status: "Draft",
  };

  setDocs([newDoc, ...docs]);
  setDocName("");
  setShowUploadModal(false);
};
  // REPLACE
  const handleReplace = (item) => {
    const newName = prompt("Document name:", item.name);
    if (newName) {
      setDocs((prev) =>
        prev.map((d) =>
          d.id === item.id ? { ...d, name: newName } : d
        )
      );
    }
  };

  // DELETE
  const handleDelete = (id) => {
    if (window.confirm("Delete this document?")) {
      setDocs((prev) => prev.filter((d) => d.id !== id));
    }
  };

  // STATUS TOGGLE
  const toggleStatus = (id) => {
    setDocs((prev) =>
      prev.map((d) =>
        d.id === id
          ? { ...d, status: d.status === "Live" ? "Draft" : "Live" }
          : d
      )
    );
  };

  // FILTER
  const filteredDocs =
    filter === "All"
      ? docs
      : docs.filter((d) => d.category === filter);

  return (
    <div className="p-4 bg-[#f5f5f5] ">

      {/* 🔵 TOP INFO BAR */}
      <div className="p-3 mb-3 text-sm text-blue-700 border border-blue-200 rounded-md bg-blue-50">
        Form templates (I–XIV) are auto-synced from the Forms Configuration in Master Data. Upload updated versions here to replace them on the portal.
      </div>

      {/* 🔷 HEADER */}
      <div className="flex items-center justify-between p-4 mb-3 bg-white shadow-sm rounded-xl">

        <h3 className="font-semibold">
          Downloads & document library
        </h3>

        <div className="flex items-center gap-3">

          {/* DROPDOWN */}
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="border px-3 py-1.5 rounded-md text-sm bg-white"
          >
            <option value="All">All categories</option>
            <option value="Policy">Policy</option>
            <option value="Form">Form</option>
            <option value="Reference">Reference</option>
          </select>

          {/* BUTTON */}
          <button
            onClick={handleAdd}
            className="bg-green-600 text-white px-4 py-1.5 rounded-md text-sm"
          >
            + Upload Doc
          </button>

        </div>
      </div>

      {/* 📊 TABLE */}
      <div className="overflow-hidden bg-white shadow-sm rounded-xl">

        <table className="w-full text-sm">
          <thead className="text-xs text-gray-500 bg-gray-50">
            <tr>
              <th className="p-3 text-left">#</th>
              <th className="p-3 text-left">DOCUMENT NAME</th>
              <th className="p-3 text-left">CATEGORY</th>
              <th className="p-3 text-left">FORMAT</th>
              <th className="p-3 text-left">SIZE</th>
              <th className="p-3 text-left">UPLOADED</th>
              <th className="p-3 text-left">STATUS</th>
              <th className="p-3 text-left">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredDocs.map((item, i) => (
              <tr key={item.id} className="border-t">

                <td className="p-3">{i + 1}</td>

                <td className="p-3 font-medium">{item.name}</td>

                <td className="p-3">
                  <span className="px-2 py-1 text-xs bg-gray-100 rounded">
                    {item.category}
                  </span>
                </td>

                <td className="p-3">PDF</td>

                <td className="p-3">{item.size}</td>

                <td className="p-3">{item.date}</td>

                {/* STATUS */}
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      item.status === "Live"
                        ? "bg-green-100 text-green-600"
                        : "bg-orange-100 text-orange-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* ACTIONS */}
                <td className="flex flex-wrap gap-2 p-3">

                  <button
                    onClick={() => handleReplace(item)}
                    className="px-2 py-1 text-xs border rounded"
                  >
                    Replace
                  </button>

                  <button
                    onClick={() => toggleStatus(item.id)}
                    className={`px-2 py-1 rounded text-xs ${
                      item.status === "Live"
                        ? "border"
                        : "bg-green-600 text-white"
                    }`}
                  >
                    {item.status === "Live"
                      ? "Unpublish"
                      : "Publish"}
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    className="px-2 py-1 text-xs text-red-500 border rounded"
                  >
                    Del
                  </button>

                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
      {showUploadModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="w-full max-w-md p-4 bg-white shadow-lg rounded-xl">

      <h2 className="mb-3 text-lg font-semibold">
        Upload Document
      </h2>

      <input
        type="text"
        placeholder="Enter document name"
        value={docName}
        onChange={(e) => setDocName(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowUploadModal(false)}
          className="px-4 py-1 border rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleUploadSave}
          className="px-4 py-1 text-white bg-green-600 rounded"
        >
          Upload
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default Download;