import { useState } from "react";

const tabs = ["Homepage", "Schemes", "About", "News", "Gallery", "Contact"];

const SeoMeta = () => {
  const [activeTab, setActiveTab] = useState("Homepage");

  return (
    <div className="p-4 bg-gray-100">

      {/* TOP NAV TABS */}
      <div className="flex flex-wrap gap-3 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm rounded-full border transition
              ${
                activeTab === tab
                  ? "bg-green-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* MAIN GRID */}
      <div className="grid gap-4 lg:grid-cols-2">

        {/* LEFT SIDE (SEO) */}
        <div className="p-4 bg-white shadow rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold">
              SEO — {activeTab}
            </h3>
            <button className="px-4 py-1 text-white bg-green-600 rounded-lg">
              Save
            </button>
          </div>

          {/* PAGE TITLE */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              PAGE TITLE (&lt;60 chars)
            </label>
            <input className="w-full mt-1 input" />
          </div>

          {/* META DESCRIPTION */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              META DESCRIPTION (&lt;160 chars)
            </label>
            <textarea className="w-full mt-1 input"></textarea>
          </div>

          {/* KEYWORDS */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              FOCUS KEYWORDS
            </label>
            <input className="w-full mt-1 input" />
          </div>

          {/* CANONICAL */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              CANONICAL URL
            </label>
            <input className="w-full mt-1 input" />
          </div>

          {/* ROBOTS */}
          <div>
            <label className="text-xs text-gray-500">
              ROBOTS DIRECTIVE
            </label>
            <select className="w-full mt-1 input">
              <option>index, follow</option>
              <option>noindex, nofollow</option>
            </select>
          </div>
        </div>

        {/* RIGHT SIDE (OG / SOCIAL) */}
        <div className="p-4 bg-white shadow rounded-xl">
          <h3 className="mb-3 font-semibold">
            Open Graph / Social
          </h3>

          {/* OG TITLE */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              OG TITLE
            </label>
            <input className="w-full mt-1 input" />
          </div>

          {/* OG DESCRIPTION */}
          <div className="mb-3">
            <label className="text-xs text-gray-500">
              OG DESCRIPTION
            </label>
            <textarea className="w-full mt-1 input"></textarea>
          </div>

          {/* OG IMAGE */}
          <div className="flex items-center justify-center h-40 mb-3 text-sm text-gray-400 border border-dashed rounded-lg">
            Upload social preview image
          </div>

          {/* SEARCH PREVIEW */}
          <div>
            <p className="mb-2 text-xs text-gray-500">
              SEARCH PREVIEW
            </p>

            <div className="p-4 text-sm border rounded-lg bg-gray-50">
              <p className="text-blue-600">
                {activeTab} — Dept. of Industries, AP
              </p>
              <p className="text-xs text-gray-500">
                ramp-frontend.web.app/{activeTab.toLowerCase()}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Meta description preview will appear here...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SeoMeta;