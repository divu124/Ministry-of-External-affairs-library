import { useState } from "react";

import { Link } from "react-router-dom";

const Role = () => {

  const [openModal, setOpenModal] = useState(false);
  const [permissions, setPermissions] = useState([
    ["View all applications", true, true, true, true, false, true],
    ["Verify / scrutinize documents", true, true, false, true, false, false],
    ["Approve / reject claims", true, true, true, false, false, false],
    ["Raise query on application", true, true, true, true, false, false],
    ["Initiate disbursement", true, true, false, false, false, true],
  ]);

  // toggle checkbox
  const handleChange = (rowIndex, colIndex) => {
    const updated = [...permissions];
    updated[rowIndex][colIndex] = !updated[rowIndex][colIndex];
    setPermissions(updated);
  };

  return (
    <div className="p-4 bg-gray-100">

      <div className="flex gap-4 mb-3 text-sm border-b">
        <Link to="/admin-dashboard/alluser" className="pb-2 text-gray-500">
          All Users
        </Link>
        {/* <Link to="/admin-dashboard/role" className="pb-2 text-green-600 border-b-2 border-green-600">
          Roles & Permissions
        </Link> */}
        <Link to="/admin-dashboard/audit" className="pb-2 text-gray-500">
          Audit Log
        </Link>
        {/* <Link to="/admin-dashboard/slaconfig" className="pb-2 text-gray-500">
          SLA Configuration
        </Link> */}
      </div>

      {/* CARD */}
      <div className="bg-white border shadow-sm rounded-xl">

        {/* HEADER */}
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-sm font-medium">Role permission matrix</h3>

          <button
            onClick={() => setOpenModal(true)}
            className="px-3 py-1 text-xs text-white bg-green-600 rounded"
          >
            Edit Permissions
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">

            <thead className="text-xs text-gray-500 uppercase bg-gray-50">
              <tr>
                <th className="p-3 text-left">Permission / Module</th>
                <th>Super Admin</th>
                <th>Dept. Admin</th>
                <th>Approver</th>
                <th>Verifier</th>
                <th>Field Officer</th>
                <th>Fin. Officer</th>
              </tr>
            </thead>

            <tbody>

              <tr className="text-xs font-semibold text-gray-600 bg-gray-100">
                <td className="p-3">Applications & Claims</td>
                <td colSpan="6"></td>
              </tr>

              {permissions.map((row, i) => (
                <tr key={i} className="border-b">
                  <td className="p-3">{row[0]}</td>
                  {row.slice(1).map((val, j) => (
                    <td key={j} className="text-center">
                      {val ? (
                        <span className="font-bold text-green-600">✓</span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}

            </tbody>
          </table>
        </div>
      </div>

      {/*  MODAL */}
      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">

          <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <h3 className="text-sm font-semibold">Edit Permissions</h3>

              <button
                onClick={() => setOpenModal(false)}
                className="text-gray-500"
              >
                ✕
              </button>
            </div>

            {/* Modal Table */}
            <div className="p-4 overflow-x-auto">
              <table className="w-full text-sm">

                <thead className="text-xs text-gray-500 uppercase bg-gray-50">
                  <tr>
                    <th className="p-3 text-left">Permission</th>
                    <th>Super Admin</th>
                    <th>Dept. Admin</th>
                    <th>Approver</th>
                    <th>Verifier</th>
                    <th>Field Officer</th>
                    <th>Fin. Officer</th>
                  </tr>
                </thead>

                <tbody>
                  {permissions.map((row, i) => (
                    <tr key={i} className="border-b">
                      <td className="p-3">{row[0]}</td>

                      {row.slice(1).map((val, j) => (
                        <td key={j} className="text-center">
                          <input
                            type="checkbox"
                            checked={val}
                            onChange={() => handleChange(i, j + 1)}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-2 p-4 border-t">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-1 text-sm border rounded"
              >
                Cancel
              </button>

              <button
                onClick={() => {
                  console.log("Saved Data:", permissions);
                  setOpenModal(false);
                }}
                className="px-4 py-1 text-sm text-white bg-green-600 rounded"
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

export default Role;