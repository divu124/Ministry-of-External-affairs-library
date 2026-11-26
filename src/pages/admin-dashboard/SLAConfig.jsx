import { useState } from "react";

import { Link } from "react-router-dom";
const SLAConfig = () => {

  const [form, setForm] = useState({
    regToInspection: 7,
    receiptToScrutiny: 14,
    scrutinyToDLC: 27,
    dlcToDirectorate: 21,
    directorateToSLC: 30,
    slcToDisbursement: 14,
    queryResponse: 15,
    grievanceFirst: 7,
    grievanceResolution: 30,
  });
const [showModal, setShowModal] = useState(false);
  const [toggles, setToggles] = useState({
    autoEscalate: true,
    smsAlert: true,
    dailyDigest: true,
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleToggle = (key) => {
    setToggles({ ...toggles, [key]: !toggles[key] });
  };

  const handleSave = () => {
    console.log("Saved Data:", form, toggles);
    alert("SLA Settings Saved!");
  };

  return (
    <div className="p-4 bg-gray-100">


      <div className="flex gap-4 mb-3 text-sm border-b">
        <Link to="/admin-dashboard/alluser" className="pb-2 text-gray-500">
          All Users
        </Link>
        <Link to="/admin-dashboard/role" className="pb-2text-gray-500">
          Roles & Permissions
        </Link>
        <Link to="/admin-dashboard/audit" className="pb-2 text-gray-500">
          Audit Log
        </Link>
        <Link to="/admin-dashboard/slaconfig" className="pb-2 text-green-600 border-b-2 border-green-600">
          SLA Configuration
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

        {/* LEFT */}
        <div className="p-4 bg-white border shadow-sm rounded-xl">

          <div className="flex justify-between mb-3">
            <h3 className="font-medium">Workflow SLA rules</h3>
            <button
              onClick={handleSave}
              className="px-4 py-1 text-sm text-white bg-green-600 rounded"
            >
              Save Changes
            </button>
          </div>

          <p className="mb-3 text-xs text-gray-500">
            Configure maximum days allowed at each stage.
          </p>

          {/* INPUTS */}
          {[
            ["Registration → DIC site inspection", "regToInspection"],
            ["DIC receipt → Document scrutiny", "receiptToScrutiny"],
            ["DIC scrutiny → DLC meeting", "scrutinyToDLC"],
            ["DLC recommendation → Directorate review", "dlcToDirectorate"],
            ["Directorate review → SLC approval", "directorateToSLC"],
            ["SLC approval → Disbursement", "slcToDisbursement"],
            ["Query raised → Response deadline", "queryResponse"],
            ["Grievance → First response", "grievanceFirst"],
            ["Grievance → Resolution", "grievanceResolution"],
          ].map(([label, key]) => (
            <div key={key} className="mb-3">
              <label className="text-xs text-gray-500">{label}</label>
              <input
                type="number"
                value={form[key]}
                onChange={(e) => handleChange(key, e.target.value)}
                className="w-full px-3 py-2 mt-1 border rounded"
              />
            </div>
          ))}

          {/* TOGGLES */}
          <div className="mt-4 space-y-3">

            {[
              ["Auto-escalate on SLA breach", "autoEscalate"],
              ["Send SMS alert on SLA breach", "smsAlert"],
              ["Daily SLA digest email", "dailyDigest"],
            ].map(([label, key]) => (
              <div key={key} className="flex items-center justify-between">
                <p className="text-sm">{label}</p>
                <button
                  onClick={() => handleToggle(key)}
                  className={`w-10 h-5 flex items-center rounded-full p-1 ${
                    toggles[key] ? "bg-green-500" : "bg-gray-300"
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full transform ${
                      toggles[key] ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            ))}

          </div>

        </div>

        {/* RIGHT */}
        <div className="p-4 bg-white border shadow-sm rounded-xl">

          <div className="flex justify-between mb-3">
            <h3 className="font-medium">Notification templates</h3>
           <button
  onClick={() => setShowModal(true)}
  className="px-3 py-1 text-xs border rounded"
>
  Edit Templates
</button>
          </div>

          {[
            ["Registration approved — SMS/Email", "Active"],
            ["Claim submitted — Acknowledgement", "Active"],
            ["Query raised — Entrepreneur notif.", "Active"],
            ["SLC final approval — Entrepreneur notif.", "Active"],
            ["SLA breach — Officer alert", "Conditional"],
            ["Field inspection assigned — Field officer", "Active"],
          ].map(([title, status], i) => (
            <div key={i} className="flex items-center justify-between p-3 mb-3 border rounded-lg">
              <div>
                <p className="text-sm font-medium">{title}</p>
                <p className="text-xs text-gray-500">
                  Trigger-based notification
                </p>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  status === "Active"
                    ? "bg-green-100 text-green-600"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {status}
              </span>
            </div>
          ))}

        </div>

      </div>
      {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
    
    <div className="w-full max-w-lg p-4 bg-white shadow-lg rounded-xl">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold">Edit Notification Template</h3>
        <button onClick={() => setShowModal(false)}>✕</button>
      </div>

      {/* BODY */}
      <div className="space-y-3">
        <input
          type="text"
          placeholder="Template Title"
          className="w-full px-3 py-2 border rounded"
        />

        <textarea
          rows="4"
          placeholder="Write message..."
          className="w-full px-3 py-2 border rounded"
        ></textarea>
      </div>

      {/* FOOTER */}
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={() => setShowModal(false)}
          className="px-3 py-1 border rounded"
        >
          Cancel
        </button>

        <button
          onClick={() => {
            alert("Template Saved");
            setShowModal(false);
          }}
          className="px-3 py-1 text-white bg-green-600 rounded"
        >
          Save
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default SLAConfig;