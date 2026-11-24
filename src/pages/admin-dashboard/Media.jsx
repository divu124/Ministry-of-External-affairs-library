import { useState } from "react";

const initialFiles = [
  { name: "hero_banner_1.jpg", size: "1.2 MB", type: "image" },
  { name: "hero_banner_2.jpg", size: "980 KB", type: "image" },
  { name: "conclave_01.jpg", size: "2.1 MB", type: "image" },
  { name: "conclave_02.jpg", size: "1.8 MB", type: "image" },
  { name: "estate_inauguration.jpg", size: "3.2 MB", type: "image" },
  { name: "APIDIP_Guidelines.pdf", size: "2.4 MB", type: "pdf" },
  { name: "APIDIP_Full_Policy.pdf", size: "3.8 MB", type: "pdf" },
  { name: "Form_I.pdf", size: "180 KB", type: "pdf" },
  { name: "Form_III.pdf", size: "220 KB", type: "pdf" },
  { name: "dept_logo.png", size: "48 KB", type: "image" },
];

const Media = () => {
  const [filesList, setFilesList] = useState(initialFiles);

  const handleUpload = (e) => {
    const uploadedFiles = Array.from(e.target.files);

    const newFiles = uploadedFiles.map((file) => ({
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(1) + " MB",
      type: file.type.includes("image") ? "image" : "pdf",
      preview: file.type.includes("image")
        ? URL.createObjectURL(file)
        : null,
    }));

    setFilesList((prev) => [...prev, ...newFiles]);
  };

  return (
    <div className="p-4 bg-gray-100">

      {/* MAIN BOX */}
      <div className="p-4 bg-white border rounded-xl">

        {/* HEADER */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-gray-700">
            Media library{" "}
            <span className="text-gray-400">
              ({filesList.length} files)
            </span>
          </h2>

          <div className="flex items-center gap-3">
            <select className="px-3 py-1 text-sm border rounded-md bg-gray-50">
              <option>All types</option>
              <option>Images</option>
              <option>PDF</option>
            </select>

            <label
              htmlFor="upload"
              className="px-4 py-1 text-sm text-white bg-green-600 rounded-md cursor-pointer"
            >
              Upload Files
            </label>

            <input
              id="upload"
              type="file"
              multiple
              onChange={handleUpload}
              className="hidden"
            />
          </div>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-10">

          {filesList.map((file, i) => (
            <div
              key={i}
              className="overflow-hidden bg-white border rounded-lg"
            >
              {/* TOP BOX (GREY AREA) */}
              <div className="flex items-center justify-center h-24 bg-gray-200">

                {file.preview ? (
                  <img
                    src={file.preview}
                    alt=""
                    className="object-cover w-full h-full"
                  />
                ) : file.type === "image" ? (
                  <svg
                    className="w-6 h-6 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <rect x="3" y="3" width="18" height="14" rx="2" />
                    <circle cx="8" cy="8" r="1.5" />
                    <path d="M21 15l-5-5-4 4-3-3-6 6" />
                  </svg>
                ) : (
                  <svg
                    className="w-6 h-6 text-red-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 3h7l5 5v13a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" />
                    <path d="M14 3v5h5" />
                  </svg>
                )}
              </div>

              {/* BOTTOM TEXT */}
              <div className="px-2 py-2">
                <p className="text-[11px] font-medium text-gray-700 truncate">
                  {file.name}
                </p>
                <p className="text-[10px] text-gray-400">
                  {file.size}
                </p>
              </div>
            </div>
          ))}

          {/* UPLOAD BOX */}
          <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg cursor-pointer h-[110px] text-gray-400 hover:bg-gray-50">
            <input
              type="file"
              multiple
              onChange={handleUpload}
              className="hidden"
            />

            <span className="text-xl">+</span>
            <span className="mt-1 text-xs text-green-600">
              Upload
            </span>
          </label>

        </div>
      </div>
    </div>
  );
};

export default Media;