import { useState } from "react";

const TestImonials = () => {

  const [stories, setStories] = useState([
    {
      id: 1,
      name: "Tage Hano",
      unit: "M/s Ziro Organic Foods Pvt. Ltd.",
      district: "Lower Subansiri",
      incentive: "SGST Reimbursement — ₹2,10,000",
      quote: "The APIDIP 2025 portal made claiming SGST reimbursement completely hassle-free.",
      status: "Live",
    },
    {
      id: 2,
      name: "Marbom Riba",
      unit: "M/s Arun Bamboo Crafts",
      district: "East Siang",
      incentive: "Capital Investment Incentive — ₹3,20,000",
      quote: "The DIC team was very supportive. I received my incentive on time.",
      status: "Live",
    },
    {
      id: 3,
      name: "Taro Sorang",
      unit: "M/s Pasighat Cold Chain",
      district: "East Siang",
      incentive: "Capital Interest Subvention",
      quote: "Great initiative by the Government of Arunachal Pradesh.",
      status: "Pending",
    },
  ]);

  const [selectedId, setSelectedId] = useState(1);
const [showModal, setShowModal] = useState(false);
const [newName, setNewName] = useState("");
  const selected = stories.find((s) => s.id === selectedId);
const [showDeleteModal, setShowDeleteModal] = useState(false);
const [showRejectModal, setShowRejectModal] = useState(false);
  // ADD STORY
 const handleAdd = () => {
  setShowModal(true);
};
const handleSave = () => {
  if (!newName) return;

  const newStory = {
    id: Date.now(),
    name: newName,
    unit: "New Unit",
    district: "District",
    incentive: "Incentive",
    quote: "",
    status: "Pending",
  };

  setStories([newStory, ...stories]);
  setSelectedId(newStory.id);
  setNewName("");
  setShowModal(false);
};
  // APPROVE
  const handleApprove = () => {
    setStories((prev) =>
      prev.map((s) =>
        s.id === selectedId ? { ...s, status: "Live" } : s
      )
    );
  };

  // REJECT
const handleReject = () => {
  setShowRejectModal(true);
};
  // DELETE
const handleDelete = () => {
  setShowDeleteModal(true);
};
const confirmDelete = () => {
  setStories((prev) => prev.filter((s) => s.id !== selectedId));
  setSelectedId(stories[0]?.id);
  setShowDeleteModal(false);
};
const confirmReject = () => {
  setStories((prev) =>
    prev.map((s) =>
      s.id === selectedId ? { ...s, status: "Pending" } : s
    )
  );
  setShowRejectModal(false);
};
  return (
    <div className="p-4 bg-[#f5f5f5] ">

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">

        {/* LEFT PANEL */}
        <div className="p-4 bg-white shadow-sm rounded-xl">

          <div className="flex justify-between mb-3">
            <h3 className="font-semibold">Success stories</h3>

            <button
              onClick={handleAdd}
              className="px-3 py-1 text-sm text-white bg-green-600 rounded"
            >
              + Add Story
            </button>
          </div>

          <div className="space-y-3">
            {stories.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={`p-3 rounded-lg border cursor-pointer flex justify-between items-center ${
                  selectedId === item.id
                    ? "border-green-500 bg-green-50"
                    : ""
                }`}
              >
                <div className="flex items-center gap-2">

                  <div className="flex items-center justify-center w-8 h-8 text-sm text-white bg-green-600 rounded">
                    {item.name[0]}
                  </div>

                  <div>
                    <div className="text-sm font-medium">
                      {item.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {item.unit}
                    </div>
                  </div>

                </div>

                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    item.status === "Live"
                      ? "bg-green-100 text-green-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="p-4 bg-white shadow-sm lg:col-span-3 rounded-xl">

          {/* HEADER */}
          <div className="flex items-center justify-between mb-3">

            <h3 className="font-semibold">{selected?.name}</h3>

            <div className="flex gap-2">

              <button
                onClick={handleDelete}
                className="px-3 py-1 text-sm text-red-500 border rounded"
              >
                Delete
              </button>

              <button
                onClick={handleReject}
                className="px-3 py-1 text-sm border rounded"
              >
                Reject
              </button>

              <button
                onClick={handleApprove}
                className="px-3 py-1 text-sm text-white bg-green-600 rounded"
              >
                Approve & Publish
              </button>

            </div>
          </div>

          {/* FORM */}
          <div className="grid grid-cols-2 gap-3 mb-3">

            <input className="p-2 border rounded" value={selected?.name} readOnly />
            <input className="p-2 border rounded" value={selected?.unit} readOnly />
            <input className="p-2 border rounded" value={selected?.district} readOnly />
            <input className="p-2 border rounded" value={selected?.incentive} readOnly />

          </div>

          <textarea
            className="w-full p-2 mb-3 border rounded"
            rows={4}
            value={selected?.quote}
            readOnly
          />

          {/* PHOTO BOX */}
          <div className="p-10 text-center text-gray-400 border border-dashed rounded">
            Upload entrepreneur photo (JPG, PNG)
          </div>

        </div>

      </div>
      {showModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="w-full max-w-md p-4 bg-white shadow-lg rounded-xl">

      <h2 className="mb-3 text-lg font-semibold">Add New Story</h2>

      <input
        type="text"
        placeholder="Enter entrepreneur name"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        className="w-full p-2 mb-3 border rounded"
      />

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowModal(false)}
          className="px-4 py-1 border rounded"
        >
          Cancel
        </button>

        <button
          onClick={handleSave}
          className="px-4 py-1 text-white bg-green-600 rounded"
        >
          Save
        </button>
      </div>

    </div>
  </div>
)}
{showDeleteModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="w-full max-w-md p-4 bg-white shadow-lg rounded-xl">

      <h2 className="mb-3 text-lg font-semibold text-red-600">
        Delete Story
      </h2>

      <p className="mb-3 text-sm text-gray-600">
        Are you sure you want to delete this story?
      </p>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowDeleteModal(false)}
          className="px-4 py-1 border rounded"
        >
          Cancel
        </button>

        <button
          onClick={confirmDelete}
          className="px-4 py-1 text-white bg-red-600 rounded"
        >
          Delete
        </button>
      </div>

    </div>
  </div>
)}
{showRejectModal && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
    <div className="w-full max-w-md p-4 bg-white shadow-lg rounded-xl">

      <h2 className="mb-3 text-lg font-semibold">
        Reject Story
      </h2>

      <p className="mb-3 text-sm text-gray-600">
        Are you sure you want to reject this story?
      </p>

      <div className="flex justify-end gap-2">
        <button
          onClick={() => setShowRejectModal(false)}
          className="px-4 py-1 border rounded"
        >
          Cancel
        </button>

        <button
          onClick={confirmReject}
          className="px-4 py-1 text-white bg-orange-500 rounded"
        >
          Reject
        </button>
      </div>

    </div>
  </div>
)}
    </div>
  );
};

export default TestImonials;