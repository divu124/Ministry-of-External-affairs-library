import { useState, useEffect } from "react";
import adminAPI from "../../api/AdminAPI";

const Odop = () => {
    const [toastMsg, setToastMsg] = useState("");
    const [showToast, setShowToast] = useState(false);

    const [deleteId, setDeleteId] = useState(null);
    const [districtList, setDistrictList] = useState([]);
    const [showDeleteModal, setShowDeleteModal] =
        useState(false);

    const [search, setSearch] = useState("");
    const [financialYearFilter, setFinancialYearFilter] =
    useState("");
    const [publishFilter, setPublishFilter] =
        useState("");

    const [archiveFilter, setArchiveFilter] =
        useState("");

    const [showModal, setShowModal] =
        useState(false);

   const [odopData, setOdopData] = useState([]);

    const [editId, setEditId] = useState(null);

   const [formData, setFormData] = useState({
  district: "",
  odop: "",
  approxTotalProduction: "",
  approxTotalProductionUnit: "Kg",
  noOfUnitsEngaged: "",
  approxPeopleEngaged: "",
  approxYearlySales: "",
  sellingPricePerKgUnit: "",
  averageTurnover: "",
  salesChannelUsed: "",
  financialYear: "",
  file: null,
});

    const [currentPage, setCurrentPage] =
        useState(1);

    const itemsPerPage = 10;

    // ================= FETCH =================
   const fetchOdop = async () => {
  try {
   const data = await adminAPI.getOdopDetails();

   setOdopData(
      Array.isArray(data)
        ? data
        : data?.data || []
    );
  } catch (error) {
    console.log(error);
  }
};


useEffect(() => {
  fetchOdop();
}, []);

useEffect(() => {
  const fetchDistricts = async () => {
    try {
      const data = await adminAPI.getAllDistricts();

      setDistrictList(
        Array.isArray(data)
          ? data
          : data?.data || []
      );
    } catch (error) {
      console.error("District API Error:", error);
      setDistrictList([]);
    }
  };

  fetchDistricts();
}, []);

const financialYearOptions = [
    ...new Set(
        odopData
            .map((item) => item.financialYear)
            .filter(Boolean)
    ),
];
 const filteredData = odopData.filter((item) => {
    const districtMatch =
        !search ||
        item.district === search;

    const yearMatch =
        !financialYearFilter ||
        item.financialYear ===
            financialYearFilter;

    return districtMatch && yearMatch;
});
    // ================= PAGINATION =================
    const indexOfLastItem =
        currentPage * itemsPerPage;

    const indexOfFirstItem =
        indexOfLastItem -
        itemsPerPage;

    const currentData =
        filteredData.slice(
            indexOfFirstItem,
            indexOfLastItem
        );

    const totalPages = Math.ceil(
        filteredData.length /
        itemsPerPage
    );

    // ================= DELETE =================
    const handleDelete = async () => {
        try {
          await adminAPI.deleteOdopDetail(
  deleteId
);

            setToastMsg(
                "Deleted Successfully"
            );

            setShowToast(true);

            setTimeout(
                () => setShowToast(false),
                2000
            );

            setShowDeleteModal(false);

           fetchOdop();
        } catch (err) {
            console.error(
                "Delete Error:",
                err
            );
        }
    };

 

    // ================= SUBMIT =================
  const handleSubmit = async () => {
     if (
    !formData.district ||
    !formData.odop.trim() ||
    !formData.approxTotalProduction ||
    !formData.noOfUnitsEngaged ||
    !formData.approxPeopleEngaged ||
    !formData.approxYearlySales ||
    !formData.sellingPricePerKgUnit ||
    !formData.averageTurnover ||
    !formData.salesChannelUsed.trim() ||
    !formData.financialYear ||
    (!formData.file && !editId)
  ) {
   setToastMsg("Please fill all required fields");
setShowToast(true);

setTimeout(() => {
    setShowToast(false);
}, 2000);

return;
  }
  try {
    const fd = new FormData();

    fd.append("district", formData.district);
    fd.append("odop", formData.odop);
  fd.append(
  "approxTotalProduction",
  `${formData.approxTotalProduction} ${formData.approxTotalProductionUnit}`
);
    fd.append(
      "noOfUnitsEngaged",
      formData.noOfUnitsEngaged
    );
    fd.append(
      "approxPeopleEngaged",
      formData.approxPeopleEngaged
    );
    fd.append(
      "approxYearlySales",
      formData.approxYearlySales
    );
    fd.append(
      "sellingPricePerKgUnit",
      formData.sellingPricePerKgUnit
    );
    fd.append(
      "averageTurnover",
      formData.averageTurnover
    );
    fd.append(
      "salesChannelUsed",
      formData.salesChannelUsed
    );
    fd.append(
      "financialYear",
      formData.financialYear
    );

    if (formData.file) {
      fd.append("file", formData.file);
    }

    if (editId) {
      await adminAPI.updateOdopDetail(
  editId,
  fd
);
    } else {
      await adminAPI.addOdopDetail(fd);
    }
fetchOdop();

setToastMsg(
    editId
        ? "ODOP updated successfully"
        : "ODOP added successfully"
);

setShowToast(true);

setTimeout(() => {
    setShowToast(false);
}, 2000);

setShowModal(false);
  } catch (err) {
    console.log(err);
  }
};

    // ================= EDIT =================
    const handleEdit = (item) => {
  setEditId(item.id);

  setFormData({
    district: item.district || "",
    odop: item.odop || "",
  approxTotalProduction:
  item.approxTotalProduction
    ? item.approxTotalProduction.replace(/\s+(Kg|Units)$/i, "")
    : "",

approxTotalProductionUnit:
  item.approxTotalProduction?.match(/\s+(Kg|Units)$/i)?.[1] || "Kg",
    noOfUnitsEngaged:
      item.noOfUnitsEngaged || "",
    approxPeopleEngaged:
      item.approxPeopleEngaged || "",
    approxYearlySales:
      item.approxYearlySales || "",
    sellingPricePerKgUnit:
      item.sellingPricePerKgUnit || "",
    averageTurnover:
      item.averageTurnover || "",
    salesChannelUsed:
      item.salesChannelUsed || "",
    financialYear:
      item.financialYear || "",
    file: null,
  });

  setShowModal(true);
};

    return (
        <div className="p-2 bg-[#f5f5f5]">
            {/* TOAST */}
            {showToast && (
                <div className="fixed z-50 px-4 py-2 text-white bg-green-500 rounded-md shadow-lg top-5 right-5">
                    {toastMsg}
                </div>
            )}

            {/* DELETE MODAL */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">

                    <div className="w-full max-w-md p-5 bg-white shadow-2xl rounded-3xl">

                        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-3 bg-red-100 rounded-full">
                            <span className="text-4xl text-red-500">
                                🗑
                            </span>
                        </div>

                        <h3 className="text-2xl font-bold text-center text-gray-800">
                            Confirm Delete
                        </h3>

                        <p className="mt-3 text-sm leading-6 text-center text-gray-500">
                            Are you sure you want to
                            delete this news item?
                        </p>

                        <div className="flex gap-3 mt-5">

                            <button
                                onClick={() =>
                                    setShowDeleteModal(false)
                                }
                                className="w-1/2 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                className="w-1/2 py-2 font-semibold text-white transition bg-red-500 rounded-2xl hover:bg-red-600"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            
            {/* ADD / EDIT MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/50 backdrop-blur-sm">

                    <div className="relative w-full max-w-3xl bg-white shadow-2xl rounded-3xl animate-fadeIn">

                        {/* HEADER */}
                        <div className="flex items-center justify-between px-5 py-3 border-b bg-gradient-to-r from-orange-500 to-orange-600 rounded-t-3xl">

                            <div>
                                <h3 className="text-2xl font-bold text-white">
                                    {editId
                                        ? "Edit ODOP"
                                        : "Add ODOP"}
                                </h3>

                                <p className="mt-1 text-sm text-orange-100">
                                    Fill all required details
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="flex items-center justify-center w-10 h-10 text-2xl text-white transition rounded-full hover:bg-white/20"
                            >
                                ×
                            </button>
                        </div>

                        {/* BODY */}
                        <div className="max-h-[75vh] overflow-y-auto px-5 py-4">

                            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                                {/* TITLE */}
                               {/* DISTRICT */}
{/* DISTRICT */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        District <span className="text-red-500">*</span>
    </label>

    <select
        value={formData.district}
        onChange={(e) =>
            setFormData({
                ...formData,
                district: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
        required
    >
        <option value="">
            Select District
        </option>

      {districtList.map((district) => (
    <option
        key={district.id}
        value={district.districtName}
    >
        {district.districtName}
    </option>
))}
    </select>
</div>

{/* ODOP PRODUCT */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        ODOP Product <span className="text-red-500">*</span>
    </label>

    <input
        type="text"
        value={formData.odop}
        onChange={(e) =>
        setFormData({
            ...formData,
            odop: e.target.value.replace(
                /[^a-zA-Z0-9\s]/g,
                ""
            ),
        })
    }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
        placeholder="Enter ODOP Product"
    />
</div>

{/* APPROX TOTAL PRODUCTION */}
{/* APPROX TOTAL PRODUCTION */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Approx Total Production *
    </label>

    <div className="flex gap-2">
        <input
            type="number"
            value={formData.approxTotalProduction}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    approxTotalProduction: e.target.value,
                })
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
            placeholder="Enter production"
            min="0"
        />

        <select
            value={formData.approxTotalProductionUnit}
            onChange={(e) =>
                setFormData({
                    ...formData,
                    approxTotalProductionUnit: e.target.value,
                })
            }
            className="w-32 px-4 py-2 border border-gray-300 rounded-2xl"
        >
            <option value="Kg">Kg</option>
            <option value="Units">Units</option>
        </select>
    </div>
</div>

{/* NO OF UNITS ENGAGED */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        No Of Units Engaged *
    </label>

    <input
        type="number"
        value={formData.noOfUnitsEngaged}
        onChange={(e) =>
            setFormData({
                ...formData,
                noOfUnitsEngaged: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* APPROX PEOPLE ENGAGED */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Approx People Engaged *
    </label>

    <input
        type="number"
        value={formData.approxPeopleEngaged}
        onChange={(e) =>
            setFormData({
                ...formData,
                approxPeopleEngaged: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* APPROX YEARLY SALES */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Approx Yearly Sales *
    </label>

    <input
        type="number"
        value={formData.approxYearlySales}
        onChange={(e) =>
            setFormData({
                ...formData,
                approxYearlySales: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* SELLING PRICE */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Selling Price Per Kg/Unit *
    </label>

    <input
        type="number"
        value={formData.sellingPricePerKgUnit}
        onChange={(e) =>
            setFormData({
                ...formData,
                sellingPricePerKgUnit: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* AVERAGE TURNOVER */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Average Turnover *
    </label>

    <input
        type="number"
        value={formData.averageTurnover}
        onChange={(e) =>
            setFormData({
                ...formData,
                averageTurnover: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* SALES CHANNEL */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Sales Channel Used *
    </label>

    <input
        type="text"
        value={formData.salesChannelUsed}
        onChange={(e) =>
        setFormData({
            ...formData,
            salesChannelUsed:
                e.target.value.replace(
                    /[^a-zA-Z0-9\s]/g,
                    ""
                ),
        })
    }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    />
</div>

{/* FINANCIAL YEAR */}
<div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Financial Year <span className="text-red-500">*</span>
    </label>

    <select
        value={formData.financialYear}
        onChange={(e) =>
            setFormData({
                ...formData,
                financialYear: e.target.value,
            })
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-2xl"
    >
        <option value="">
            Select Financial Year
        </option>

        <option value="2024-2025">
            2024-2025
        </option>

        <option value="2025-2026">
            2025-2026
        </option>

        <option value="2026-2027">
            2026-2027
        </option>
    </select>
</div>

{/* PRODUCT IMAGE */}

  {/* PRODUCT IMAGE */}
<div className="md:col-span-2">
    <label className="block mb-2 text-sm font-semibold">
        Product Image
    </label>

   
</div>
<input
    type="file"
    accept=".jpg,.jpeg,.png"
   onChange={async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const maxSize = 5 * 1024 * 1024;

    if (file.size > maxSize) {
        e.target.value = "";
        return;
    }

    const buffer = await file
        .slice(0, 12)
        .arrayBuffer();

    const bytes = new Uint8Array(buffer);

    const isPng =
        bytes[0] === 0x89 &&
        bytes[1] === 0x50 &&
        bytes[2] === 0x4E &&
        bytes[3] === 0x47 &&
        bytes[4] === 0x0D &&
        bytes[5] === 0x0A &&
        bytes[6] === 0x1A &&
        bytes[7] === 0x0A;

    const isJpeg =
        bytes[0] === 0xFF &&
        bytes[1] === 0xD8 &&
        bytes[2] === 0xFF;

    if (!isPng && !isJpeg) {
        e.target.value = "";
        return;
    }

    setFormData({
        ...formData,
        file,
    });
}}
    className="w-full px-3 py-2 border rounded-lg"
/>



                                {/* FILE */}
                                {/* <div className="md:col-span-2">
                                    <label className="block mb-2 text-sm font-semibold text-gray-700">
                                        Upload File
                                    </label>

                                    <div className="p-4 border-2 border-gray-300 border-dashed rounded-2xl">
                                        <input
                                            type="file"
                                            onChange={(e) =>
                                                setFormData({
                                                    ...formData,
                                                    file:
                                                        e.target.files[0],
                                                })
                                            }
                                            className="w-full text-sm"
                                        />
                                    </div>
                                </div> */}
                            </div>
                        </div>

                        {/* FOOTER */}
                        <div className="flex items-center justify-end gap-3 px-5 py-3 border-t bg-gray-50 rounded-b-3xl">

                            <button
                                onClick={() => {
                                    setShowModal(false);
                                    setEditId(null);
                                }}
                                className="px-4 py-2 font-medium transition border border-gray-300 rounded-2xl hover:bg-gray-100"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-2xl hover:bg-orange-600"
                            >
                                {editId
                                    ? "Update ODOP"
                                    : "Publish ODOP"}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MAIN CARD */}
            <div className="overflow-hidden bg-white rounded-md shadow-sm">
                {/* HEADER */}
                <div className="flex items-center justify-between px-4 py-3 bg-orange-500">
                    <h2 className="text-3xl font-bold text-white">
                       One District One Product (ODOP) Reports
                    </h2>

                    <button
                        onClick={() => {
                            setEditId(null);

        setFormData({
    district: "",
    odop: "",
    approxTotalProduction: "",
    approxTotalProductionUnit: "Kg",
    noOfUnitsEngaged: "",

    approxPeopleEngaged: "",
    approxYearlySales: "",
    sellingPricePerKgUnit: "",
    averageTurnover: "",
    salesChannelUsed: "",
    financialYear: "",
    file: null,
});

                            setShowModal(true);
                        }}
                        className="px-4 py-2 text-sm font-semibold text-orange-500 transition bg-white rounded-md hover:bg-orange-50"
                    >
                        + Add ODOP
                    </button>
                </div>

                {/* SEARCH */}
                {/* FILTERS */}
                <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-4">

                    {/* TITLE */}
                    <div>
                        <label className="block mb-2 text-sm font-semibold text-gray-700">
                           District
                        </label>

                    <select
    value={search}
    onChange={(e) =>
        setSearch(e.target.value)
    }
    className="w-full px-4 py-2 border border-gray-300 rounded-xl"
>
    <option value="">
        All Districts
    </option>

  {districtList.map((district) => (
    <option
        key={district.id}
        value={district.districtName}
    >
        {district.districtName}
    </option>
))}
</select>
                    </div>
                    <div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
        Financial Year
    </label>

    <select
        value={financialYearFilter}
        onChange={(e) =>
            setFinancialYearFilter(
                e.target.value
            )
        }
        className="w-full px-4 py-2 border border-gray-300 rounded-xl"
    >
        <option value="">
            All Financial Years
        </option>

        {financialYearOptions.map((year) => (
            <option
                key={year}
                value={year}
            >
                {year}
            </option>
        ))}
    </select>
</div>

              

                 

                    {/* RESET BUTTON */}
                    <div className="flex items-end">
                        <button
                            onClick={() => {
                                setSearch("");
                               
                                setFinancialYearFilter("");
                            }}
                            className="w-full px-4 py-2 font-semibold text-white transition bg-orange-500 rounded-xl hover:bg-orange-600"
                        >
                            Reset Filter
                        </button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-orange-500">
                            <tr className="text-white">
    <th className="px-4 py-2.5 text-left">
        S.NO
    </th>

    <th className="px-4 py-2.5 text-left">
        DISTRICT
    </th>

    <th className="px-4 py-2.5 text-left">
        ODOP PRODUCT
    </th>
<th className="px-4 py-2.5 text-left">
    IMAGE
</th>
    <th className="px-4 py-2.5 text-left">
        TOTAL PRODUCTION
    </th>

    <th className="px-4 py-2.5 text-left">
        UNITS ENGAGED
    </th>

    <th className="px-4 py-2.5 text-left">
        PEOPLE ENGAGED
    </th>

    <th className="px-4 py-2.5 text-left">
        YEARLY SALES
    </th>

    <th className="px-4 py-2.5 text-left">
        SELLING PRICE
    </th>

    <th className="px-4 py-2.5 text-left">
        AVERAGE TURNOVER
    </th>

    <th className="px-4 py-2.5 text-left">
        SALES CHANNEL
    </th>

    <th className="px-4 py-2.5 text-left">
        FINANCIAL YEAR
    </th>

    <th className="px-4 py-2.5 text-left">
        ACTION
    </th>
</tr>
                        </thead>

                       <tbody>
    {currentData.map((item, index) => (
        <tr
            key={item._id || item.id}
            className="border-b"
        >
            <td className="px-4 py-2.5">
                {indexOfFirstItem + index + 1}
            </td>

            <td className="px-4 py-2.5">
                {item.district || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.odop || "-"}
            </td>
<td className="px-4 py-2.5">
    {item.productImage ? (
        <img
            src={item.productImage}
            alt={item.odop || "ODOP Product"}
            className="object-cover w-16 h-16 border border-gray-200 rounded-lg"
        />
    ) : (
        <span className="text-sm text-gray-400">
            No Image
        </span>
    )}
</td>
            <td className="px-4 py-2.5">
                {item.approxTotalProduction || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.noOfUnitsEngaged || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.approxPeopleEngaged || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.approxYearlySales || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.sellingPricePerKgUnit || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.averageTurnover || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.salesChannelUsed || "-"}
            </td>

            <td className="px-4 py-2.5">
                {item.financialYear || "-"}
            </td>

            <td className="px-4 py-2.5">
                <div className="flex gap-2">
                    <button
                        onClick={() =>
                            handleEdit(item)
                        }
                        className="px-3 py-1 text-white bg-blue-500 rounded-lg"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => {
                            setDeleteId(
                                item._id || item.id
                            );

                            setShowDeleteModal(
                                true
                            );
                        }}
                        className="px-3 py-1 text-white bg-red-500 rounded-lg"
                    >
                        Delete
                    </button>
                </div>
            </td>
        </tr>
    ))}
</tbody>
                    </table>

                    {/* SHOWING */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-t">

                        <p className="text-sm text-gray-600">
                            Showing{" "}
                            <span className="font-semibold">
                                {filteredData.length === 0
                                    ? 0
                                    : indexOfFirstItem + 1}
                            </span>{" "}
                            to{" "}
                            <span className="font-semibold">
                                {Math.min(
                                    indexOfLastItem,
                                    filteredData.length
                                )}
                            </span>{" "}
                            of{" "}
                            <span className="font-semibold">
                                {filteredData.length}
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
            </div>
        </div>
    );
};

export default Odop;