import { useEffect, useRef, useState } from "react";
import {
  FaEye,
  FaEdit,
  FaTrash,
  FaPlus,
  FaImages,
} from "react-icons/fa";
import { toast } from "react-toastify";
import adminAPI from "../../api/AdminAPI";
import { config } from "../../constants";
import { BadgeAlert, X } from "lucide-react";

const BASE_URL = config.API_BASE_URL;

const getImageUrl = (image) => {
  if (!image) {
    return "https://via.placeholder.com/400x300?text=No+Image";
  }

  let url = "";

  if (typeof image === "string" && /^(blob:|data:)/.test(image)) {
    return image;
  }

  if (typeof image === "string") {
    if (image.includes(":")) {
      const firstColonIndex = image.indexOf(":");
      const possibleId = image.substring(0, firstColonIndex).trim();

      if (!isNaN(possibleId) && possibleId !== "") {
        url = image.substring(firstColonIndex + 1);
      } else {
        url = image;
      }
    } else {
      url = image;
    }
  } else {
    url =
      image.imageUrl ||
      image.url ||
      image.path ||
      image.fileName ||
      image.filename ||
      image.image ||
      "";
  }

  if (!url) {
    return "https://via.placeholder.com/400x300?text=No+Image";
  }

  if (/^(https?:|blob:|data:)/.test(url)) {
    return url;
  }

  const cleanUrl = url.replace(/^\/+/, "");

  if (cleanUrl.startsWith("uploads/")) {
    return `${BASE_URL.replace("/api", "")}/${cleanUrl}`;
  }

  return `${BASE_URL.replace("/api", "")}/uploads/${cleanUrl}`;
};

const getImageId = (image) => {
  if (!image) return null;
  if (typeof image === "string") {
    if (image.includes(":")) {
      const parts = image.split(":");
      if (!isNaN(parts[0]) && parts[0].trim() !== "") {
        return parts[0].trim();
      }
    }
    return null;
  }

  return (
    image.id ??
    image.imageId ??
    image._id ??
    image.imageID ??
    null
  );
};

const normalizeDistricts = (response) => {
  const data = Array.isArray(response)
    ? response
    : response?.data || response?.content || [];

  return Array.isArray(data) ? data : [];
};

const getDistrictName = (district) => {
  if (!district) return "";

  if (typeof district === "string") return district;

  return (
    district.districtName ||
    district.name ||
    district.title ||
    ""
  );
};

const getDistrictValueFromItem = (item) => {
  if (!item) return "";

  if (typeof item.district === "object") {
    return (
      item.district.districtName ||
      item.district.name ||
      item.district.id ||
      ""
    );
  }

  return (
    item.districtName ||
    item.district ||
    item.districtId ||
    ""
  );
};

const IndustrialPark = () => {
  const [parkData, setParkData] = useState([]);
  const [districts, setDistricts] = useState([]);

  const [selectedItem, setSelectedItem] = useState(null);
  const [files, setFiles] = useState([]);

  const [deleteId, setDeleteId] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const [loading, setLoading] = useState(false);
  const [districtLoading, setDistrictLoading] = useState(false);

  const [viewItem, setViewItem] = useState(null);

  const [editingImageId, setEditingImageId] = useState(null);
  const imageInputRef = useRef(null);

  useEffect(() => {
    fetchIndustrialPark();
    fetchDistricts();
  }, []);

  const fetchIndustrialPark = async () => {
    try {
      setLoading(true);

      const res = await adminAPI.getIndustrialParks();
      console.log("PARK DATA =", res);

      const data = Array.isArray(res)
        ? res
        : res?.data || res?.content || [];

      setParkData(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Industrial Park fetch error:", err);
      toast.error("Failed to fetch Industrial Park");
    } finally {
      setLoading(false);
    }
  };

  const fetchDistricts = async () => {
    try {
      setDistrictLoading(true);

      // GET /dashboard/allDistrict
      const res = await adminAPI.getAllDistricts();
      console.log("DISTRICT DATA =", res);

      const data = normalizeDistricts(res);


      const uniqueDistricts = data.filter(
        (district, index, array) =>
          array.findIndex(
            (item) =>
              getDistrictName(item).toLowerCase() ===
              getDistrictName(district).toLowerCase()
          ) === index
      );

      setDistricts(uniqueDistricts);
    } catch (err) {
      console.error("District fetch error:", err);
      toast.error("Failed to fetch Districts");
    } finally {
      setDistrictLoading(false);
    }
  };

  const handleAddNew = () => {
    setSelectedItem({
      id: null,
      name: "",
      description: "",
      district: "",
      status: "LIVE",
      images: [],
    });

    setFiles([]);
  };

  const handleEdit = (item) => {
    setSelectedItem({
      ...item,
      district: getDistrictValueFromItem(item),
      images: Array.isArray(item.images)
        ? item.images
        : [],
    });

    setFiles([]);
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await adminAPI.deleteIndustrialPark(deleteId);

      toast.success("Industrial Park Deleted");

      setShowDeleteModal(false);
      setDeleteId(null);

      await fetchIndustrialPark();
    } catch (err) {
      console.error("Delete error:", err);

      toast.error(
        err?.response?.data?.message ||
          "Delete Failed"
      );
    }
  };

const handleSave = async () => {
  if (!selectedItem?.name?.trim()) {
    toast.error("Park Name is required");
    return;
  }

  if (!selectedItem?.district) {
    toast.error("District is required");
    return;
  }

  if (!selectedItem?.description?.trim()) {
    toast.error("Description is required");
    return;
  }

  if (!selectedItem?.status) {
    toast.error("Status is required");
    return;
  }

  if (!selectedItem.id && files.length === 0) {
    toast.error("Please upload at least one image");
    return;
  }

  try {
    const formData = new FormData();

    const data = {
      name: selectedItem.name.trim(),
      district: selectedItem.district,
      description: selectedItem.description.trim(),
      status: selectedItem.status,
    };

    // Backend  JSON data part
    formData.append("data", JSON.stringify(data));

    // New images
    files.forEach((file) => {
      formData.append(
        selectedItem.id ? "newImages" : "images",
        file
      );
    });

    console.log("INDUSTRIAL PARK DATA =", data);
    console.log("INDUSTRIAL PARK FILES =", files);

    if (selectedItem.id) {
      await adminAPI.updateIndustrialPark(
        selectedItem.id,
        formData
      );

      toast.success("Industrial Park Updated");
    } else {
      await adminAPI.addIndustrialPark(formData);

      toast.success("Industrial Park Created");
    }

    setSelectedItem(null);
    setFiles([]);

    await fetchIndustrialPark();

  } catch (err) {
    console.error(
      "Save Industrial Park error:",
      err?.response?.data || err
    );

    toast.error(
      err?.response?.data?.message ||
      err?.response?.data?.error ||
      "Internal Server Error"
    );
  }
};

  const handleFileSelection = (event) => {
    const selectedFiles = Array.from(
      event.target.files || []
    );

    const invalidFiles = selectedFiles.filter(
      (file) =>
        ![
          "image/png",
          "image/jpeg",
          "image/jpg",
        ].includes(file.type)
    );

    if (invalidFiles.length > 0) {
      toast.error(
        "Only PNG, JPG and JPEG images are allowed"
      );

      event.target.value = "";
      return;
    }

    setFiles(selectedFiles);
  };

  const handleOpenImageView = (item) => {
    setViewItem({
      ...item,
      images: Array.isArray(item.images)
        ? item.images
        : [],
    });
  };

  const handleImageEditClick = (image) => {
    const imageId = getImageId(image);

    if (!imageId) {
      toast.error(
        "Image ID is missing. This image cannot be edited."
      );
      return;
    }

    setEditingImageId(imageId);

    setTimeout(() => {
      imageInputRef.current?.click();
    }, 0);
  };

  const handleUpdateImage = async (event) => {
    const file = event.target.files?.[0];

    if (!file || !editingImageId) {
      event.target.value = "";
      return;
    }

    if (
      ![
        "image/png",
        "image/jpeg",
        "image/jpg",
      ].includes(file.type)
    ) {
      toast.error(
        "Only PNG, JPG and JPEG images are allowed"
      );

      event.target.value = "";
      setEditingImageId(null);
      return;
    }

    try {
      const formData = new FormData();

      formData.append("image", file);

      await adminAPI.updateIndustrialParkImage(
        editingImageId,
        formData
      );

      toast.success("Image Updated");

      setEditingImageId(null);
      event.target.value = "";

      await fetchIndustrialPark();

      if (viewItem?.id) {
        const refreshed =
          await adminAPI.getIndustrialParks();

        const data = Array.isArray(refreshed)
          ? refreshed
          : refreshed?.data ||
            refreshed?.content ||
            [];

        const updatedItem = data.find(
          (item) =>
            String(item.id) ===
            String(viewItem.id)
        );

        if (updatedItem) {
          setViewItem(updatedItem);
        }
      }
    } catch (err) {
      console.error(
        "Image update error:",
        err
      );

      toast.error(
        err?.response?.data?.message ||
          "Image Update Failed"
      );

      setEditingImageId(null);
      event.target.value = "";
    }
  };

const handleImageDelete = async (image) => {
  const imageId = getImageId(image);

  if (!imageId) {
    toast.error("Image ID is missing. This image cannot be deleted.");
    return;
  }

  try {
    await adminAPI.deleteIndustrialParkImage(imageId);

    toast.success("Image Deleted Successfully");

    await fetchIndustrialPark();

    if (viewItem?.id) {
      const refreshed = await adminAPI.getIndustrialParks();

      const data = Array.isArray(refreshed)
        ? refreshed
        : refreshed?.data || refreshed?.content || [];

      const updatedItem = data.find(
        (item) => String(item.id) === String(viewItem.id)
      );

      setViewItem(
        updatedItem
          ? {
              ...updatedItem,
              images: Array.isArray(updatedItem.images)
                ? updatedItem.images
                : [],
            }
          : null
      );
    }
  } catch (err) {
    console.error("Image delete error:", err);

    toast.error(
      err?.response?.data?.message || "Image Delete Failed"
    );
  }
};
  const renderImages = (
    item,
    isViewModal = false,
    showEdit = true
  ) => {
    const images = Array.isArray(item?.images)
      ? item.images
      : [];

    if (images.length === 0) {
      return (
        <div className="flex items-center justify-center h-48 text-sm text-gray-400 bg-gray-50 rounded-2xl">
          No images available
        </div>
      );
    }

    return (
      <div
        className={`grid gap-3 ${
          isViewModal
            ? "grid-cols-1 sm:grid-cols-2"
            : "grid-cols-2"
        }`}
      >
        {images.map((image, index) => {
          const imageId = getImageId(image);

          return (
            <div
              key={
                imageId ||
                `${item.id || "park"}-${index}`
              }
              className="overflow-hidden bg-white border border-gray-200 shadow-sm rounded-2xl"
            >
<div
  className={`relative w-full bg-white rounded-xl overflow-hidden ${
    isViewModal
      ? ""
      : "h-44 bg-gray-100"
  }`}
>
  <img
    src={getImageUrl(image)}
    alt={`${item.name || "Industrial Park"} ${
      index + 1
    }`}
    className={`w-full ${
      isViewModal
        ? "block h-auto max-h-[650px] object-contain"
        : "h-full object-cover"
    }`}
    onError={(e) => {
      e.currentTarget.src =
        "https://via.placeholder.com/400x300?text=Image+Not+Found";
    }}
  />

  <span className="absolute top-2 left-2 px-2.5 py-1 text-xs font-bold text-white bg-black/60 rounded-lg">
    Image {index + 1}
  </span>
</div>

              <div className="flex items-center justify-between gap-2 p-3">

                {/* EDIT ONLY IN EDIT MODAL */}
                {showEdit && (
                  <button
                    type="button"
                    onClick={() =>
                      handleImageEditClick(image)
                    }
                    disabled={!imageId}
                    className="flex items-center justify-center flex-1 gap-2 px-3 py-2 text-xs font-semibold transition text-amber-700 rounded-xl bg-amber-50 hover:bg-amber-500 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                    title={
                      imageId
                        ? "Edit Image"
                        : "Image ID is not available"
                    }
                  >
                    <FaEdit />
                    Edit
                  </button>
                )}

                {/* DELETE IN EDIT MODAL + VIEW MODAL */}
                <button
                  type="button"
                  onClick={() =>
                    handleImageDelete(image)
                  }
                  disabled={!imageId}
                  className={`flex items-center justify-center gap-2 px-3 py-2 text-xs font-semibold text-red-700 transition rounded-xl bg-red-50 hover:bg-red-600 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed ${
                    showEdit
                      ? "flex-1"
                      : "w-full"
                  }`}
                  title={
                    imageId
                      ? "Delete Image"
                      : "Image ID is not available"
                  }
                >
                  <FaTrash />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="p-2 bg-gradient-to-br from-[#f8f9fa] to-[#f1f3f5]">
      <div className="mx-auto space-y-5 max-w-7xl">

        {/* HEADER */}
        <div className="relative p-4 overflow-hidden shadow-xl bg-gradient-to-r from-orange-500 to-orange-600 rounded-3xl shadow-orange-500/10 sm:p-5">
          <div className="absolute top-0 right-0 w-48 h-48 -mt-16 -mr-16 rounded-full bg-white/10 blur-2xl" />

          <div className="absolute bottom-0 left-0 w-64 h-64 -mb-16 -ml-16 rounded-full bg-orange-700/20 blur-3xl" />

          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Industrial Park
              </h2>

              <p className="mt-2 text-sm font-medium text-orange-50">
                Manage Industrial Park Gallery
              </p>
            </div>

            <button
              onClick={handleAddNew}
              className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-orange-600 transition bg-white rounded-2xl hover:bg-orange-50"
            >
              <FaPlus />
              Add Industrial Park
            </button>
          </div>
        </div>

        {/* LOADING */}
        {loading ? (
          <div className="flex flex-col items-center justify-center p-20 bg-white border border-gray-100 shadow-sm rounded-3xl">
            <div className="w-10 h-10 border-4 border-orange-500 rounded-full border-t-transparent animate-spin" />

            <p className="mt-4 text-sm font-medium text-gray-500">
              Loading Industrial Parks...
            </p>
          </div>
        ) : parkData.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-8 text-center bg-white border border-gray-100 shadow-sm rounded-3xl">
            <div className="p-4 text-orange-500 rounded-full bg-orange-50">
              🏭
            </div>

            <h3 className="mt-4 text-lg font-bold text-gray-800">
              No Industrial Park Found
            </h3>

            <p className="max-w-sm mt-1 text-sm text-gray-500">
              Start by creating your first Industrial Park.
            </p>

            <button
              onClick={handleAddNew}
              className="mt-4 px-4 py-2.5 text-sm font-semibold text-white bg-orange-500 rounded-xl"
            >
              Add First Industrial Park
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {parkData.map((item) => {
              const images = Array.isArray(item.images)
                ? item.images
                : [];

              return (
                <div
                  key={item.id}
                  className="group relative flex flex-col overflow-hidden bg-white border border-gray-100 shadow-sm rounded-[24px] hover:shadow-xl transition-all duration-300"
                >

              
                  <div className="p-4">
                    {images.length > 0 ? (
                      <div className="overflow-hidden border border-gray-100 rounded-2xl bg-gray-50">
                        <div className="h-52">
                          <img
                            src={getImageUrl(images[0])}
                            alt={`${item.name} 1`}
                            className="object-cover w-full h-full transition duration-300 group-hover:scale-[1.01]"
                            onError={(e) => {
                              e.currentTarget.src =
                                "https://via.placeholder.com/400x300?text=Image+Not+Found";
                            }}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center text-sm text-gray-400 h-52 bg-gray-50 rounded-2xl">
                        No images available
                      </div>
                    )}
                  </div>

                  {/* CONTENT */}
                  <div className="flex flex-col justify-between flex-1 p-4 pt-2">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">
                            {item.name}
                          </h3>

                          {(
                            item.districtName ||
                            item.district
                          ) && (
                            <p className="mt-1 text-sm font-semibold text-orange-600">
                              District:{" "}
                              {typeof item.district ===
                              "object"
                                ? getDistrictName(
                                    item.district
                                  )
                                : item.districtName ||
                                  item.district}
                            </p>
                          )}
                        </div>

                        <span className="px-3 py-1 text-xs font-bold text-orange-700 rounded-full bg-orange-50 whitespace-nowrap">
                          {images.length}{" "}
                          {images.length === 1
                            ? "Image"
                            : "Images"}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-gray-500">
                        {item.description}
                      </p>
                    </div>

                    {/* PARK ACTION BUTTONS */}
                    <div className="flex items-center justify-center gap-2 pt-3 mt-4 border-t border-gray-100">

                      {/* VIEW ALL */}
                      <button
                        type="button"
                        onClick={() =>
                          handleOpenImageView(item)
                        }
                        className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-semibold text-blue-600 transition bg-blue-50 rounded-xl hover:bg-blue-600 hover:text-white"
                      >
                        <FaEye />
                        View All
                      </button>

                      {/* EDIT PARK */}
                      <button
                        type="button"
                        onClick={() =>
                          handleEdit(item)
                        }
                        className="flex items-center justify-center w-10 h-10 transition text-amber-600 bg-amber-50 rounded-xl hover:bg-amber-500 hover:text-white"
                        title="Edit Industrial Park"
                      >
                        <FaEdit />
                      </button>

                      {/* DELETE PARK */}
                      <button
                        type="button"
                        onClick={() => {
                          setDeleteId(item.id);
                          setShowDeleteModal(true);
                        }}
                        className="flex items-center justify-center w-10 h-10 text-red-600 transition bg-red-50 rounded-xl hover:bg-red-600 hover:text-white"
                        title="Delete Industrial Park"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* =============================================================
            ADD / EDIT INDUSTRIAL PARK MODAL
           ============================================================= */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white shadow-2xl rounded-3xl">

              <div className="sticky top-0 z-10 p-4 text-white bg-gradient-to-r from-orange-500 to-orange-600">
                <h2 className="text-2xl font-bold">
                  {selectedItem.id
                    ? "Edit Industrial Park"
                    : "Add Industrial Park"}
                </h2>

                <p className="mt-1 text-sm text-orange-100">
                  Manage Industrial Park Details
                </p>
              </div>

              <div className="p-4">
                <div className="space-y-4">

                  {/* PARK NAME */}
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                      Park Name
                    </label>

                    <input
                      type="text"
                      value={selectedItem.name || ""}
                      onChange={(e) => {
                        const value =
                          e.target.value.replace(
                            /[^a-zA-Z0-9\s]/g,
                            ""
                          );

                        setSelectedItem({
                          ...selectedItem,
                          name: value,
                        });
                      }}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-100"
                      placeholder="Enter Park Name"
                    />
                  </div>

                  {/* DISTRICT DROPDOWN */}
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                      District
                    </label>

                    <select
                      value={selectedItem.district || ""}
                      onChange={(e) =>
                        setSelectedItem({
                          ...selectedItem,
                          district: e.target.value,
                        })
                      }
                      disabled={districtLoading}
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-100 disabled:bg-gray-100"
                    >
                      <option value="">
                        {districtLoading
                          ? "Loading Districts..."
                          : "Select District"}
                      </option>

                      {districts.map((district) => {
                        const name =
                          getDistrictName(district);

                        return (
                          <option
                            key={
                              district.id || name
                            }
                            value={name}
                          >
                            {name}
                          </option>
                        );
                      })}
                    </select>

                    <p className="mt-1.5 text-xs text-gray-400">
                      Districts are loaded from
                      /dashboard/allDistrict.
                    </p>
                  </div>

                  {/* DESCRIPTION */}
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                      Description
                    </label>

                    <textarea
                      rows={4}
                      value={
                        selectedItem.description || ""
                      }
                      onChange={(e) => {
                        const value =
                          e.target.value.replace(
                            /[^a-zA-Z0-9\s.,]/g,
                            ""
                          );

                        setSelectedItem({
                          ...selectedItem,
                          description: value,
                        });
                      }}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-4 focus:ring-orange-100"
                      placeholder="Description"
                    />
                  </div>

                  {/* STATUS */}
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                      Status
                    </label>

                    <select
                      value={
                        selectedItem.status || "LIVE"
                      }
                      onChange={(e) =>
                        setSelectedItem({
                          ...selectedItem,
                          status: e.target.value,
                        })
                      }
                      className="w-full px-4 py-2 bg-white border border-gray-200 rounded-xl"
                    >
                      <option value="LIVE">
                        LIVE
                      </option>

                      <option value="DRAFT">
                        DRAFT
                      </option>
                    </select>
                  </div>

                  {/* UPLOAD NEW IMAGES */}
                  <div>
                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                      {selectedItem.id
                        ? "Upload New Images"
                        : "Upload Images"}
                    </label>

                    <input
                      type="file"
                      multiple
                      accept=".png,.jpg,.jpeg,image/png,image/jpeg"
                      onChange={handleFileSelection}
                      className="w-full px-4 py-2 border border-gray-200 rounded-xl"
                    />

                    {files.length > 0 && (
                      <div className="p-3 mt-3 text-sm text-orange-700 rounded-xl bg-orange-50">
                        {files.length}{" "}
                        {files.length === 1
                          ? "image"
                          : "images"}{" "}
                        selected for upload.
                      </div>
                    )}
                  </div>

                  {/* EXISTING IMAGES WHILE EDITING */}
                  {selectedItem.id &&
                    selectedItem.images?.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <FaImages className="text-orange-500" />

                          <label className="text-sm font-semibold text-gray-700">
                            Existing Images
                          </label>
                        </div>

                        {/* EDIT + DELETE BOTH AVAILABLE HERE */}
                        {renderImages(
                          selectedItem,
                          false,
                          true
                        )}
                      </div>
                    )}
                </div>

                {/* BUTTONS */}
                <div className="flex justify-end gap-3 pt-4 mt-4 border-t">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedItem(null);
                      setFiles([]);
                    }}
                    className="px-4 py-2.5 text-gray-600 bg-gray-100 rounded-xl"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-4 py-2.5 text-white bg-orange-500 rounded-xl hover:bg-orange-600"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* =============================================================
            DELETE INDUSTRIAL PARK MODAL
           ============================================================= */}
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/60 backdrop-blur-sm">
            <div className="w-full max-w-sm p-4 text-center bg-white shadow-2xl rounded-3xl">

              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-3 text-red-500 rounded-full bg-red-50">
                <BadgeAlert size={26} />
              </div>

              <h3 className="text-lg font-bold text-gray-800">
                Delete Industrial Park
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Are you sure you want to delete this
                Industrial Park?
              </p>

              <div className="flex justify-center gap-3 pt-4 mt-4 border-t">
                <button
                  type="button"
                  onClick={() => {
                    setShowDeleteModal(false);
                    setDeleteId(null);
                  }}
                  className="px-4 py-2 text-gray-600 bg-gray-100 rounded-xl"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  className="px-4 py-2 text-white bg-red-500 rounded-xl hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =============================================================
            VIEW ALL IMAGES MODAL

            IMPORTANT:
            renderImages(viewItem, true, false)

            false = EDIT BUTTON HIDE
            DELETE = SHOW
           ============================================================= */}
        {viewItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl">

              <div className="sticky top-0 z-10 flex items-center justify-between p-4 text-white bg-gradient-to-r from-orange-500 to-orange-600">
                <div>
                  <h2 className="text-xl font-bold">
                    {viewItem.name}
                  </h2>

                  <p className="text-sm text-orange-100">
                    {viewItem.images?.length || 0}{" "}
                    {viewItem.images?.length === 1
                      ? "Image"
                      : "Images"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setViewItem(null)
                  }
                  className="flex items-center justify-center w-10 h-10 text-gray-700 bg-white rounded-full shadow hover:bg-gray-100"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-4">

                {/* ALL IMAGES + ONLY DELETE */}
                {renderImages(
                  viewItem,
                  true,
                  false
                )}

              </div>
            </div>
          </div>
        )}

        {/* =============================================================
            HIDDEN FILE INPUT FOR IMAGE EDIT
           ============================================================= */}
        <input
          ref={imageInputRef}
          type="file"
          accept=".png,.jpg,.jpeg,image/png,image/jpeg"
          onChange={handleUpdateImage}
          className="hidden"
        />

      </div>
    </div>
  );
};

export default IndustrialPark;