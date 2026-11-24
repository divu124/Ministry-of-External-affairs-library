import React, {
  useState,
  useEffect,
  useMemo,
  useCallback,
} from "react";

import {
  Search,
  Plus,
  Trash2,
  X,
  Loader2,
  Download,
  Upload,
  FileSpreadsheet,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import * as XLSX from "xlsx";

import MsmeUnitAPI from "../../api/MsmeUnitAPI";

// ======================================================
// EMPTY FORM
// ======================================================

const emptyForm = {
  unitName: "",
  district: "",
  activityType: "",
  productType: "",
  udyamRegistrationNo: "",
  proprietorName: "",
  gender: "",
  location: "",
  email: "",
  phone: "",
  quantityProduced: "",
  investment: "",
  annualTurnover: "",
  industryType: "",
  maleEmployees: "",
  femaleEmployees: "",
  sector: "",
  licenseNo: "",
  gstNo: "",
  status: "ACTIVE",
  remarks: "",
};

// ======================================================
// MAIN COMPONENT
// ======================================================

const MsmeFunctionalUnits = () => {
  // ====================================================
  // TABLE STATES
  // ====================================================

  const [data, setData] = useState([]);
  const [districtList, setDistrictList] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ====================================================
  // FILTER STATES
  // ====================================================

  const [search, setSearch] = useState("");
  const [district, setDistrict] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // ====================================================
  // ADD / EDIT STATES
  // ====================================================

  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [form, setForm] = useState({
    ...emptyForm,
  });

  // ====================================================
  // PAGINATION
  // ====================================================
const [currentPage, setCurrentPage] = useState(1);
const itemsPerPage = 10;

const [totalPages, setTotalPages] = useState(1);
const [totalElements, setTotalElements] = useState(0);

  // ====================================================
  // EXCEL STATES
  // ====================================================

  const [excelFile, setExcelFile] = useState(null);
  const [excelLoading, setExcelLoading] = useState(false);

  const [previewData, setPreviewData] = useState(null);
  const [importId, setImportId] = useState(null);

  const [showExcelModal, setShowExcelModal] =
    useState(false);

  // ====================================================
  // TOAST STATES
  // ====================================================

  const [toast, setToast] = useState({
    show: false,
    type: "success",
    message: "",
  });

  const showToast = useCallback(
    (message, type = "success") => {
      setToast({
        show: true,
        type,
        message,
      });

      window.setTimeout(() => {
        setToast({
          show: false,
          type: "success",
          message: "",
        });
      }, 3000);
    },
    []
  );

  // ====================================================
  // FETCH ALL UNITS
  // ====================================================

const fetchUnits = useCallback(async () => {
  setLoading(true);
  setErrorMessage("");

  try {
    const result = await MsmeUnitAPI.getAllUnits(
      currentPage - 1,
      itemsPerPage
    );

    console.log(
      "GET ALL MSME UNITS RESPONSE:",
      result
    );

    const units =
      Array.isArray(result)
        ? result
        : Array.isArray(result?.data)
        ? result.data
        : Array.isArray(result?.data?.data)
        ? result.data.data
        : Array.isArray(result?.data?.content)
        ? result.data.content
        : Array.isArray(result?.content)
        ? result.content
        : [];

    console.log(
      "FINAL TABLE DATA:",
      units
    );

    setData(units);

    setTotalPages(result?.totalPages || 1);
    setTotalElements(result?.totalElements || 0);

  } catch (err) {
    console.error(
      "Fetch Units Error:",
      err
    );

    const msg =
      err?.response?.data?.message ||
      (err?.response?.status === 401
        ? "Unauthorized: Please log in again."
        : "Failed to load MSME units.");

    setErrorMessage(msg);
    setData([]);
    setTotalPages(1);
    setTotalElements(0);

  } finally {
    setLoading(false);
  }
}, [currentPage]);

  useEffect(() => {
    fetchUnits();
  }, [fetchUnits]);

useEffect(() => {
  const fetchDistricts = async () => {
    try {
      const result = await MsmeUnitAPI.getAllDistricts();

      console.log("DISTRICT API RESPONSE:", result);

      const districts =
        Array.isArray(result)
          ? result
          : Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result?.content)
          ? result.content
          : [];

      setDistrictList(districts);
    } catch (error) {
      console.error("District API Error:", error);
      setDistrictList([]);
    }
  };

  fetchDistricts();
}, []);
  // ====================================================
  // FILTER DATA
  // ====================================================

  const filteredData = useMemo(() => {
    const searchValue =
      search.toLowerCase().trim();

    return data.filter((item) => {
      const districtMatch = district
        ? item.district === district
        : true;

      const statusMatch = statusFilter
        ? item.status === statusFilter
        : true;

      const searchMatch = searchValue
        ? [
            item.district,
            item.activityType,
            item.productType,
            item.unitName,
            item.udyamRegistrationNo,
            item.proprietorName,
            item.gender,
            item.location,
            item.email,
            item.phone,
            item.quantityProduced,
            item.investment,
            item.annualTurnover,
            item.industryType,
            item.sector,
            item.licenseNo,
            item.gstNo,
          ].some((value) =>
            String(value ?? "")
              .toLowerCase()
              .includes(searchValue)
          )
        : true;

      return (
        districtMatch &&
        statusMatch &&
        searchMatch
      );
    });
  }, [
    data,
    search,
    district,
    statusFilter,
  ]);

  // ====================================================
  // PAGINATION
  // ====================================================

const pageData = filteredData;
  // ====================================================
  // FORM HANDLER
  // ====================================================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ====================================================
  // OPEN ADD
  // ====================================================

  const openAdd = () => {
    setEditId(null);

    setForm({
      ...emptyForm,
    });

    setShowModal(true);
  };

  // ====================================================
  // OPEN EDIT
  // ====================================================

  const openEdit = (item) => {
    setEditId(item.id);

    setForm({
      unitName:
        item.unitName || "",
      district:
        item.district || "",
      activityType:
        item.activityType || "",
      productType:
        item.productType || "",
      udyamRegistrationNo:
        item.udyamRegistrationNo || "",
      proprietorName:
        item.proprietorName || "",
      gender:
        item.gender || "",
      location:
        item.location || "",
      email:
        item.email || "",
      phone:
        item.phone || "",
      quantityProduced:
        item.quantityProduced ?? "",
      investment:
        item.investment ?? "",
      annualTurnover:
        item.annualTurnover ?? "",
      industryType:
        item.industryType || "",
      maleEmployees:
        item.maleEmployees ?? "",
      femaleEmployees:
        item.femaleEmployees ?? "",
      sector:
        item.sector || "",
      licenseNo:
        item.licenseNo || "",
      gstNo:
        item.gstNo || "",
      status:
        item.status || "ACTIVE",
      remarks:
        item.remarks || "",
    });

    setShowModal(true);
  };

 
  // CREATE / UPDATE
 

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.unitName.trim()) {
      showToast(
        "Unit Name is required.",
        "error"
      );
      return;
    }

    if (!form.district) {
      showToast(
        "District is required.",
        "error"
      );
      return;
    }

    if (form.phone && !/^[6-9][0-9]{9}$/.test(form.phone)) {
      showToast(
        "Please enter a valid phone number.",
        "error"
      );
      return;
    }

    const payload = {
      ...form,

      gender: form.gender
        ? form.gender.toUpperCase()
        : null,

      status: form.status
        ? form.status.toUpperCase()
        : "ACTIVE",

      quantityProduced:
        form.quantityProduced !== ""
          ? Number(
              form.quantityProduced
            )
          : null,

      investment:
        form.investment !== ""
          ? Number(form.investment)
          : null,

      annualTurnover:
        form.annualTurnover !== ""
          ? Number(
              form.annualTurnover
            )
          : null,

      maleEmployees:
        form.maleEmployees !== ""
          ? Number(
              form.maleEmployees
            )
          : 0,

      femaleEmployees:
        form.femaleEmployees !== ""
          ? Number(
              form.femaleEmployees
            )
          : 0,

      email:
        form.email.trim() || null,

      udyamRegistrationNo:
        form.udyamRegistrationNo.trim() ||
        null,

      gstNo:
        form.gstNo.trim() || null,
    };

    setSubmitting(true);

    try {
      if (editId) {
        await MsmeUnitAPI.updateUnit(
          editId,
          payload
        );
      } else {
        await MsmeUnitAPI.createUnit(
          payload
        );
      }

      await fetchUnits();

      setShowModal(false);
      setEditId(null);

      setForm({
        ...emptyForm,
      });

      showToast(
        editId
          ? "MSME unit updated successfully."
          : "MSME unit added successfully.",
        "success"
      );
    } catch (err) {
      console.error(
        "Save Unit Error:",
        err
      );

      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 401
          ? "Unauthorized: Please log in again."
          : "Failed to save MSME unit.");

      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };


  // DELETE
 

  const handleDelete = async () => {
    if (!deleteId) {
      return;
    }

    setSubmitting(true);

    try {
      await MsmeUnitAPI.deleteUnit(
        deleteId
      );

      await fetchUnits();

      setDeleteId(null);

      showToast(
        "MSME unit deleted successfully.",
        "success"
      );
    } catch (err) {
      console.error(
        "Delete Unit Error:",
        err
      );

      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 401
          ? "Unauthorized: Please log in again."
          : "Failed to delete MSME unit.");

      showToast(msg, "error");
    } finally {
      setSubmitting(false);
    }
  };

  // ====================================================
  // RESET FILTER
  // ====================================================

  const resetFilter = () => {
    setSearch("");
    setDistrict("");
    setStatusFilter("");
    setCurrentPage(1);
  };

  // DOWNLOAD EXCEL TEMPLATE


  const downloadExcelTemplate = () => {
    const templateData = [
      {
        district: "",
        activityType: "",
        productType: "",
        unitName: "",
        udyamRegistrationNo: "",
        proprietorName: "",
        gender: "",
        location: "",
        email: "",
        phone: "",
        quantityProduced: "",
        investment: "",
        annualTurnover: "",
        industryType: "",
        maleEmployees: "",
        femaleEmployees: "",
        sector: "",
        licenseNo: "",
        gstNo: "",
        status: "ACTIVE",
        remarks: "",
      },
    ];

    const worksheet =
      XLSX.utils.json_to_sheet(
        templateData
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "MSME Units"
    );

    XLSX.writeFile(
      workbook,
      "MSME_Units_Import_Template.xlsx"
    );
  };

 
  // SELECT EXCEL FILE


  const handleExcelSelect = (e) => {
    const file =
      e.target.files?.[0];

    if (!file) {
      return;
    }

    const extension =
      file.name
        .split(".")
        .pop()
        ?.toLowerCase();

    if (
      !["xlsx", "xls"].includes(
        extension
      )
    ) {
      showToast(
        "Please select a valid Excel file (.xlsx or .xls)",
        "error"
      );

      e.target.value = "";
      return;
    }

    setExcelFile(file);

    setPreviewData(null);
    setImportId(null);

    setShowExcelModal(true);

    e.target.value = "";
  };

  
  // PREVIEW EXCEL
 

  const handleExcelPreview = async () => {
    if (!excelFile) {
      showToast(
        "Please select an Excel file first.",
        "error"
      );
      return;
    }

    setExcelLoading(true);
    setPreviewData(null);
    setImportId(null);

    try {
      console.log(
        "Uploading Excel:",
        excelFile.name
      );

      console.log(
        "File Size:",
        excelFile.size
      );

      console.log(
        "File Type:",
        excelFile.type
      );

      // IMPORTANT:
      // Send actual File object.
      // API converts it to FormData.

      const result =
        await MsmeUnitAPI.previewImport(
          excelFile
        );

      console.log(
        "Excel Preview Response:",
        result
      );

      setPreviewData(result);

      const newImportId =
        result?.importId ||
        result?.data?.importId;

      if (newImportId) {
        setImportId(newImportId);

        console.log(
          "Import ID:",
          newImportId
        );
      } else {
        console.warn(
          "Import ID not found in response"
        );

        console.log(
          "Response:",
          JSON.stringify(
            result,
            null,
            2
          )
        );
      }
    } catch (error) {
      console.error(
        "Excel Preview Error:",
        error
      );

      console.error(
        "Response Data:",
        error?.response?.data
      );

      console.error(
        "Status:",
        error?.response?.status
      );

      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        "Failed to upload/preview Excel file.";

      showToast(
        message,
        "error"
      );
    } finally {
      setExcelLoading(false);
    }
  };
// CONFIRM EXCEL IMPORT
  

  const handleConfirmExcelImport =
    async () => {
      if (!importId) {
        showToast(
          "Import ID not found.",
          "error"
        );
        return;
      }

      setExcelLoading(true);

      try {
        console.log(
          "Confirming Excel Import:",
          importId
        );

        const result =
          await MsmeUnitAPI.confirmImport(
            importId
          );

        console.log(
          "========== EXCEL IMPORT RESPONSE =========="
        );
        console.log(result);
        console.log(
          "============================================"
        );

        // Close Excel modal
        setExcelFile(null);
        setPreviewData(null);
        setImportId(null);
        setShowExcelModal(false);

        // IMPORTANT:
        // Clear filters so imported rows
        // cannot remain hidden.
        setSearch("");
        setDistrict("");
        setStatusFilter("");
        setCurrentPage(1);

        // Wait for backend DB save
        await new Promise(
          (resolve) =>
            setTimeout(resolve, 500)
        );

        // Fresh API data
        await fetchUnits();

        showToast(
          "Excel data imported successfully and table refreshed.",
          "success"
        );
      } catch (error) {
        console.error(
          "========== EXCEL CONFIRM ERROR =========="
        );

        console.error(error);

        console.error(
          error?.response?.data
        );

        showToast(
          error?.response?.data?.message ||
            error?.response?.data?.error ||
            "Failed to import Excel file.",
          "error"
        );
      } finally {
        setExcelLoading(false);
      }
    };

  // ====================================================
  // CLOSE EXCEL MODAL
  // ====================================================

  const closeExcelModal = () => {
    if (excelLoading) {
      return;
    }

    setShowExcelModal(false);
    setExcelFile(null);
    setPreviewData(null);
    setImportId(null);
  };

  // ====================================================
  // PREVIEW VALUE
  // ====================================================

  const getPreviewValue = (
    key
  ) => {
    return (
      previewData?.[key] ??
      previewData?.data?.[key] ??
      0
    );
  };

  // ====================================================
  // RENDER
  // ====================================================

  return (
    <>
      {toast.show && (
        <div className="fixed top-5 right-5 z-[9999]">
          <div
            className={`flex items-center gap-3 rounded-xl px-4 py-2 shadow-xl text-white ${
              toast.type === "error"
                ? "bg-red-500"
                : "bg-green-600"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle size={20} />
            ) : (
              <CheckCircle size={20} />
            )}

            <span className="text-sm font-semibold">
              {toast.message}
            </span>

            <button
              type="button"
              onClick={() =>
                setToast({
                  show: false,
                  type: "success",
                  message: "",
                })
              }
              className="ml-2 text-white/80 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>
        </div>
      )}

      <div className="bg-[#f5f5f5] p-2">

        <div className="overflow-hidden text-sm bg-white rounded-md shadow-sm">

          {/*
              HEADER
           */}

          <div className="flex flex-col gap-3 px-4 py-3 bg-orange-500 lg:flex-row lg:items-center lg:justify-between">

            <h2 className="text-3xl font-bold text-white">
              MSME Functional Units
            </h2>

            <div className="flex flex-wrap items-center gap-3">

              {/* EXCEL TEMPLATE */}

              <button
                type="button"
                onClick={
                  downloadExcelTemplate
                }
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-green-600 shadow-sm transition hover:bg-green-50"
              >
                <Download size={17} />
                Excel Template
              </button>

              {/* UPLOAD EXCEL */}

              <label className="flex cursor-pointer items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-blue-600 shadow-sm transition hover:bg-blue-50">

                <Upload size={17} />

                Upload Excel

                <input
                  type="file"
                  accept=".xlsx,.xls"
                  className="hidden"
                  onChange={
                    handleExcelSelect
                  }
                />

              </label>

              {/* ADD UNIT */}

              <button
                type="button"
                onClick={openAdd}
                className="flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 font-semibold text-orange-500 shadow-sm transition hover:bg-orange-50"
              >
                <Plus size={17} />
                Add Unit
              </button>

            </div>

          </div>

          {/*
              FILTER SECTION
         */}

          <div className="p-4">

            <div className="grid items-end grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">

              {/* SEARCH */}

              <div>

                <label className="mb-2 block font-medium text-[#16243e]">
                  Search
                </label>

                <div className="relative">

                  <Search
                    size={17}
                    className="absolute text-gray-400 -translate-y-1/2 left-3 top-1/2"
                  />

                  <input
                    type="text"
                    placeholder="Search Unit..."
                    value={search}
                    onChange={(e) => {
                      setSearch(
                        e.target.value
                      );
                      setCurrentPage(1);
                    }}
                    className="w-full pr-3 text-sm border border-gray-300 outline-none h-11 rounded-xl pl-9 focus:border-orange-500"
                  />

                </div>

              </div>

              {/* DISTRICT */}

              <div>

                <label className="mb-2 block font-medium text-[#16243e]">
                  District
                </label>

                <select
                  value={district}
                  onChange={(e) => {
                    setDistrict(
                      e.target.value
                    );
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 text-sm bg-white border border-gray-300 outline-none h-11 rounded-xl focus:border-orange-500"
                >

                  <option value="">
                    All Districts
                  </option>

                  {districtList.map(
                    (d) => {
                      const val =
                        d.districtName ||
                        d.name ||
                        d;

                      const key =
                        d.id ||
                        val;

                      return (
                        <option
                          key={key}
                          value={val}
                        >
                          {val}
                        </option>
                      );
                    }
                  )}

                </select>

              </div>

              {/* STATUS */}

              <div>

                <label className="mb-2 block font-medium text-[#16243e]">
                  Status
                </label>

                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(
                      e.target.value
                    );
                    setCurrentPage(1);
                  }}
                  className="w-full px-3 text-sm bg-white border border-gray-300 outline-none h-11 rounded-xl focus:border-orange-500"
                >

                  <option value="">
                    All Status
                  </option>

                  <option value="ACTIVE">
                    ACTIVE
                  </option>

                  <option value="INACTIVE">
                    INACTIVE
                  </option>

                </select>

              </div>

              {/* RESET */}

              <button
                type="button"
                onClick={resetFilter}
                className="px-4 font-semibold text-white transition bg-orange-500 shadow-sm h-11 rounded-xl hover:bg-orange-600"
              >
                Reset Filter
              </button>

            </div>

          </div>

          {/* 
              ERROR
           */}

          {errorMessage && (
            <div className="flex items-center justify-between p-3 mx-5 mb-3 text-sm text-red-700 bg-red-100 border border-red-300 rounded-xl">

              <span>
                {errorMessage}
              </span>

              <button
                type="button"
                onClick={fetchUnits}
                className="ml-2 font-semibold underline"
              >
                Retry
              </button>

            </div>
          )}

          {/* 
              TABLE
          */}

          <div className="w-full overflow-x-auto">

            <table className="w-full min-w-[1800px] table-auto text-sm">

              <thead className="bg-orange-500">

                <tr className="text-white">

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    S.NO
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    DISTRICT
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    ACTIVITY TYPE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    PRODUCT TYPE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    UNIT NAME
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    UDYAM REGISTRATION NO.
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    PROPRIETOR
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    GENDER
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    LOCATION
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    EMAIL
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    PHONE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    QUANTITY
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    INVESTMENT
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    TURNOVER
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    INDUSTRY TYPE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    MALE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    FEMALE
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    SECTOR
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    GST NO.
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-left whitespace-nowrap">
                    STATUS
                  </th>

                  <th className="px-4 py-2.5 font-semibold text-center whitespace-nowrap">
                    ACTION
                  </th>

                </tr>

              </thead>

              <tbody>

                {loading ? (

                  <tr>

                    <td
                      colSpan={21}
                      className="py-12 text-center text-gray-500"
                    >

                      <div className="flex items-center justify-center gap-2">

                        <Loader2
                          className="text-orange-500 animate-spin"
                          size={20}
                        />

                        <span>
                          Loading MSME units...
                        </span>

                      </div>

                    </td>

                  </tr>

                ) : pageData.length === 0 ? (

                  <tr>

                    <td
                      colSpan={21}
                      className="py-6 text-center text-gray-500"
                    >
                      No MSME records found.
                    </td>

                  </tr>

                ) : (

                  pageData.map(
                    (item, index) => (

                      <tr
                        key={
                          item.id ||
                          `${item.unitName}-${index}`
                        }
                        className="border-b hover:bg-gray-50"
                      >

                        <td className="px-4 py-2.5">
                          {(currentPage - 1) *
                            itemsPerPage +
                            index +
                            1}
                        </td>

                        <TableCell
                          value={
                            item.district
                          }
                        />

                        <TableCell
                          value={
                            item.activityType
                          }
                        />

                        <TableCell
                          value={
                            item.productType
                          }
                        />

                        <td className="max-w-[220px] px-4 py-2.5">

                          <div
                            className="font-medium truncate"
                            title={
                              item.unitName
                            }
                          >
                            {item.unitName}
                          </div>

                        </td>

                        <TableCell
                          value={
                            item.udyamRegistrationNo
                          }
                        />

                        <TableCell
                          value={
                            item.proprietorName
                          }
                        />

                        <TableCell
                          value={
                            item.gender
                          }
                        />

                        <TableCell
                          value={
                            item.location
                          }
                        />

                        <td className="max-w-[220px] px-4 py-2.5">

                          <div
                            className="truncate"
                            title={
                              item.email
                            }
                          >
                            {item.email || "-"}
                          </div>

                        </td>

                        <TableCell
                          value={
                            item.phone
                          }
                        />

                        <TableCell
                          value={
                            item.quantityProduced
                          }
                        />

                        <TableCell
                          value={
                            item.investment
                          }
                        />

                        <TableCell
                          value={
                            item.annualTurnover
                          }
                        />

                        <TableCell
                          value={
                            item.industryType
                          }
                        />

                        <TableCell
                          value={
                            item.maleEmployees
                          }
                        />

                        <TableCell
                          value={
                            item.femaleEmployees
                          }
                        />

                        <TableCell
                          value={
                            item.sector
                          }
                        />

                        <TableCell
                          value={
                            item.gstNo
                          }
                        />

                        <td className="px-4 py-2.5">

                          <span
                            className={`inline-block rounded-md px-3 py-1 text-xs font-semibold ${
                              item.status ===
                              "ACTIVE"
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {item.status ||
                              "-"}
                          </span>

                        </td>

                        <td className="px-4 py-2.5">

                          <div className="flex justify-center gap-1">

                            <button
                              type="button"
                              onClick={() =>
                                openEdit(
                                  item
                                )
                              }
                              className="rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-600"
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setDeleteId(
                                  item.id
                                )
                              }
                              className="rounded bg-red-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-red-600"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                )}

              </tbody>

            </table>

          </div>

          {/* 
              PAGINATION
         */}

        {!loading && totalElements > 0 && (

              <div className="flex flex-col gap-3 px-4 py-2.5 border-t sm:flex-row sm:items-center sm:justify-between">

                <p className="text-sm text-gray-500">

                  Showing{" "}

                  <span className="font-semibold text-gray-700">
                    {(currentPage - 1) *
                      itemsPerPage +
                      1}
                  </span>

                  {" "}to{" "}

                 <span className="font-semibold text-gray-700">
  {Math.min(
    currentPage * itemsPerPage,
    totalElements
  )}
</span>

{" "}of{" "}

<span className="font-semibold text-gray-700">
  {totalElements}
</span>

                  {" "}of{" "}

                  <span className="font-semibold text-gray-700">
                    {filteredData.length}
                  </span>

                </p>

                <div className="flex items-center gap-2">

                  <button
                    type="button"
                    disabled={
                      currentPage === 1
                    }
                    onClick={() =>
                      setCurrentPage(
                        (prev) =>
                          Math.max(
                            prev - 1,
                            1
                          )
                      )
                    }
                    className="rounded border px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  <span className="rounded bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white">
                    {currentPage}
                  </span>

                  <button
                    type="button"
                    disabled={
                      currentPage ===
                      totalPages
                    }
                    onClick={() =>
                      setCurrentPage(
                        (prev) =>
                          Math.min(
                            prev + 1,
                            totalPages
                          )
                      )
                    }
                    className="rounded border px-3 py-1.5 text-xs disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>

                </div>

              </div>

            )}

        </div>
              {/* ==================================================
          ADD / EDIT MODAL
      ================================================== */}

      {showModal && (
        <div className="fixed inset-0 z-[9998] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-6xl max-h-[95vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">

            {/* MODAL HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-2.5 bg-orange-500">

              <h3 className="text-xl font-bold text-white">
                {editId
                  ? "Edit MSME Functional Unit"
                  : "Add MSME Functional Unit"}
              </h3>

              <button
                type="button"
                onClick={() => {
                  if (!submitting) {
                    setShowModal(false);
                  }
                }}
                className="p-1 text-white rounded-lg hover:bg-white/20"
              >
                <X size={22} />
              </button>

            </div>

            {/* FORM */}

            <form
              onSubmit={handleSubmit}
              className="p-4"
            >

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">

                {/* UNIT NAME */}

                <FormInput
                  label="Unit Name"
                  name="unitName"
                  value={form.unitName}
                  onChange={handleChange}
                  required
                />

                {/* DISTRICT */}

                <FormSelect
                  label="District"
                  name="district"
                  value={form.district}
                  onChange={handleChange}
                  required
                  options={districtList.map(
                    (d) => ({
                      value:
                        d.districtName ||
                        d.name ||
                        d,
                      label:
                        d.districtName ||
                        d.name ||
                        d,
                    })
                  )}
                />

                {/* ACTIVITY TYPE */}

                <FormInput
                  label="Activity Type"
                  name="activityType"
                  value={form.activityType}
                  onChange={handleChange}
                />

                {/* PRODUCT TYPE */}

                <FormInput
                  label="Product Type"
                  name="productType"
                  value={form.productType}
                  onChange={handleChange}
                />

                {/* UDYAM */}

                <FormInput
                  label="Udyam Registration No."
                  name="udyamRegistrationNo"
                  value={
                    form.udyamRegistrationNo
                  }
                  onChange={handleChange}
                />

                {/* PROPRIETOR */}

                <FormInput
                  label="Proprietor Name"
                  name="proprietorName"
                  value={
                    form.proprietorName
                  }
                  onChange={handleChange}
                />

                {/* GENDER */}

                <FormSelect
                  label="Gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  options={[
                    {
                      value: "MALE",
                      label: "Male",
                    },
                    {
                      value: "FEMALE",
                      label: "Female",
                    },
                    {
                      value: "OTHER",
                      label: "Other",
                    },
                  ]}
                />

                {/* LOCATION */}

                <FormInput
                  label="Location"
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                />

                {/* EMAIL */}

                <FormInput
                  label="Email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />

                {/* PHONE */}

                <FormInput
                  label="Phone"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                />

                {/* QUANTITY */}

                <FormInput
                  label="Quantity Produced"
                  name="quantityProduced"
                  type="number"
                  value={
                    form.quantityProduced
                  }
                  onChange={handleChange}
                />

                {/* INVESTMENT */}

                <FormInput
                  label="Investment"
                  name="investment"
                  type="number"
                  value={form.investment}
                  onChange={handleChange}
                />

                {/* TURNOVER */}

                <FormInput
                  label="Annual Turnover"
                  name="annualTurnover"
                  type="number"
                  value={
                    form.annualTurnover
                  }
                  onChange={handleChange}
                />

                {/* INDUSTRY */}

                <FormInput
                  label="Industry Type"
                  name="industryType"
                  value={
                    form.industryType
                  }
                  onChange={handleChange}
                />

                {/* MALE EMPLOYEES */}

                <FormInput
                  label="Male Employees"
                  name="maleEmployees"
                  type="number"
                  value={
                    form.maleEmployees
                  }
                  onChange={handleChange}
                />

                {/* FEMALE EMPLOYEES */}

                <FormInput
                  label="Female Employees"
                  name="femaleEmployees"
                  type="number"
                  value={
                    form.femaleEmployees
                  }
                  onChange={handleChange}
                />

                {/* SECTOR */}

                <FormInput
                  label="Sector"
                  name="sector"
                  value={form.sector}
                  onChange={handleChange}
                />

                {/* LICENSE */}

                <FormInput
                  label="License No."
                  name="licenseNo"
                  value={form.licenseNo}
                  onChange={handleChange}
                />

                {/* GST */}

                <FormInput
                  label="GST No."
                  name="gstNo"
                  value={form.gstNo}
                  onChange={handleChange}
                />

                {/* STATUS */}

                <FormSelect
                  label="Status"
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  options={[
                    {
                      value: "ACTIVE",
                      label: "ACTIVE",
                    },
                    {
                      value: "INACTIVE",
                      label: "INACTIVE",
                    },
                  ]}
                />

              </div>

              {/* REMARKS */}

              <div className="mt-3">

                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Remarks
                </label>

                <textarea
                  name="remarks"
                  value={form.remarks}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-3 py-2 text-sm border border-gray-300 outline-none rounded-xl focus:border-orange-500"
                  placeholder="Enter remarks"
                />

              </div>

              {/* FORM BUTTONS */}

              <div className="flex justify-end gap-3 pt-3 mt-4 border-t">

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() =>
                    setShowModal(false)
                  }
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
                >

                  {submitting && (
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                  )}

                  {editId
                    ? "Update Unit"
                    : "Save Unit"}

                </button>

              </div>

            </form>

          </div>

        </div>
      )}

      {/* ==================================================
          EXCEL IMPORT MODAL
      ================================================== */}

      {showExcelModal && (
        <div className="fixed inset-0 z-[9997] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* HEADER */}

            <div className="flex items-center justify-between px-4 py-2.5 bg-orange-500">

              <div className="flex items-center gap-3">

                <div className="p-2 rounded-lg bg-white/20">
                  <FileSpreadsheet
                    size={22}
                    className="text-white"
                  />
                </div>

                <div>

                  <h3 className="text-xl font-bold text-white">
                    Import MSME Units
                  </h3>

                  <p className="text-xs text-white/80">
                    Upload, preview and confirm Excel data
                  </p>

                </div>

              </div>

              <button
                type="button"
                disabled={excelLoading}
                onClick={closeExcelModal}
                className="p-1 text-white rounded-lg hover:bg-white/20 disabled:opacity-50"
              >
                <X size={22} />
              </button>

            </div>

            {/* CONTENT */}

            <div className="max-h-[calc(90vh-140px)] overflow-y-auto p-4">

              {/* SELECTED FILE */}

              <div className="p-4 border border-gray-300 border-dashed rounded-xl bg-gray-50">

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-center gap-3">

                    <div className="p-3 bg-green-100 rounded-lg">
                      <FileSpreadsheet
                        size={25}
                        className="text-green-600"
                      />
                    </div>

                    <div>

                      <p className="font-semibold text-gray-800">
                        {excelFile?.name ||
                          "No file selected"}
                      </p>

                      {excelFile && (
                        <p className="mt-1 text-xs text-gray-500">
                          {(
                            excelFile.size /
                            1024
                          ).toFixed(1)}{" "}
                          KB
                        </p>
                      )}

                    </div>

                  </div>

                  <button
                    type="button"
                    disabled={
                      !excelFile ||
                      excelLoading
                    }
                    onClick={
                      handleExcelPreview
                    }
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                  >

                    {excelLoading ? (
                      <>
                        <Loader2
                          size={17}
                          className="animate-spin"
                        />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Search size={17} />
                        Preview
                      </>
                    )}

                  </button>

                </div>

              </div>

              {/* IMPORT ID */}

              {importId && (
                <div className="p-4 mt-3 border border-blue-200 rounded-xl bg-blue-50">

                  <div className="flex flex-wrap items-center justify-between gap-2">

                    <span className="text-sm font-semibold text-blue-800">
                      Import ID
                    </span>

                    <span className="rounded-lg bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-700">
                      {importId}
                    </span>

                  </div>

                </div>
              )}

              {/* PREVIEW */}

              {previewData && (
                <div className="mt-3">

                  <h4 className="mb-3 text-lg font-bold text-gray-800">
                    Import Preview
                  </h4>

                  {/* SUMMARY CARDS */}

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

                    <div className="p-4 border border-blue-200 rounded-xl bg-blue-50">

                      <p className="text-xs font-semibold text-blue-600 uppercase">
                        Total Rows
                      </p>

                      <p className="mt-1 text-2xl font-bold text-blue-800">
                        {getPreviewValue(
                          "totalRows"
                        )}
                      </p>

                    </div>

                    <div className="p-4 border border-green-200 rounded-xl bg-green-50">

                      <p className="text-xs font-semibold text-green-600 uppercase">
                        Valid Rows
                      </p>

                      <p className="mt-1 text-2xl font-bold text-green-800">
                        {getPreviewValue(
                          "validRows"
                        )}
                      </p>

                    </div>

                    <div className="p-4 border border-red-200 rounded-xl bg-red-50">

                      <p className="text-xs font-semibold text-red-600 uppercase">
                        Invalid Rows
                      </p>

                      <p className="mt-1 text-2xl font-bold text-red-800">
                        {getPreviewValue(
                          "invalidRows"
                        )}
                      </p>

                    </div>

                  </div>

                  {/* INVALID WARNING */}

                  {Number(
                    getPreviewValue(
                      "invalidRows"
                    )
                  ) > 0 && (
                    <div className="flex gap-3 p-4 mt-4 border border-yellow-300 rounded-xl bg-yellow-50">

                      <AlertCircle
                        size={20}
                        className="mt-0.5 shrink-0 text-yellow-600"
                      />

                      <div>

                        <p className="font-semibold text-yellow-800">
                          Some rows contain validation errors.
                        </p>

                        <p className="mt-1 text-sm text-yellow-700">
                          Please review the preview response before confirming the import.
                        </p>

                      </div>

                    </div>
                  )}

                  {/* RESPONSE PREVIEW */}

                  <div className="mt-3">

                    <p className="mb-2 text-sm font-semibold text-gray-700">
                      Preview Response
                    </p>

                    <div className="p-4 overflow-auto bg-gray-900 max-h-80 rounded-xl">

                      <pre className="text-xs text-gray-100 break-words whitespace-pre-wrap">
                        {JSON.stringify(
                          previewData,
                          null,
                          2
                        )}
                      </pre>

                    </div>

                  </div>

                </div>
              )}

            </div>

            {/* FOOTER */}

            <div className="flex flex-col-reverse gap-3 px-4 py-2.5 border-t bg-gray-50 sm:flex-row sm:items-center sm:justify-end">

              <button
                type="button"
                disabled={excelLoading}
                onClick={
                  closeExcelModal
                }
                className="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={
                  !importId ||
                  excelLoading
                }
                onClick={
                  handleConfirmExcelImport
                }
                className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >

                {excelLoading ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Importing...
                  </>
                ) : (
                  <>
                    <CheckCircle
                      size={17}
                    />
                    OK
                  </>
                )}

              </button>

            </div>

          </div>

        </div>
      )}

      {/* ==================================================
          DELETE CONFIRMATION MODAL
      ================================================== */}

      {deleteId && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md bg-white shadow-2xl rounded-2xl">

            <div className="flex items-center justify-between px-4 py-2.5 border-b">

              <h3 className="text-lg font-bold text-gray-800">
                Delete MSME Unit
              </h3>

              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  setDeleteId(null)
                }
                className="p-1 text-gray-500 rounded-lg hover:bg-gray-100"
              >
                <X size={20} />
              </button>

            </div>

            <div className="px-4 py-4">

              <div className="flex gap-3">

                <div className="p-2 bg-red-100 rounded-full">
                  <Trash2
                    size={20}
                    className="text-red-600"
                  />
                </div>

                <div>

                  <p className="font-semibold text-gray-800">
                    Are you sure you want to delete this unit?
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    This action cannot be undone.
                  </p>

                </div>

              </div>

            </div>

            <div className="flex justify-end gap-3 px-4 py-2.5 border-t bg-gray-50">

              <button
                type="button"
                disabled={submitting}
                onClick={() =>
                  setDeleteId(null)
                }
                className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-white disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={submitting}
                onClick={
                  handleDelete
                }
                className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-50"
              >

                {submitting && (
                  <Loader2
                    size={17}
                    className="animate-spin"
                  />
                )}

                Delete

              </button>

            </div>

          </div>

        </div>
      )}
</div>
    </>
    
  );
};

// ======================================================
// REUSABLE TABLE CELL
// ======================================================

const TableCell = ({
  value,
}) => (
  <td className="px-4 py-2.5">

    <div
      className="max-w-[180px] truncate"
      title={
        value !== null &&
        value !== undefined
          ? String(value)
          : "-"
      }
    >
      {value !== null &&
      value !== undefined &&
      value !== ""
        ? String(value)
        : "-"}
    </div>

  </td>
);

// ======================================================
// REUSABLE FORM INPUT
// ======================================================

const FormInput = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
}) => (
  <div>

    <label className="block mb-2 text-sm font-semibold text-gray-700">

      {label}

      {required && (
        <span className="ml-1 text-red-500">
          *
        </span>
      )}

    </label>

    <input
      type={type}
      name={name}
      value={value ?? ""}
      onChange={onChange}
      required={required}
      className="w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-200"
    />

  </div>
);

// ======================================================
// REUSABLE FORM SELECT
// ======================================================

const FormSelect = ({
  label,
  name,
  value,
  onChange,
  options = [],
  required = false,
}) => (
  <div>

    <label className="block mb-2 text-sm font-semibold text-gray-700">

      {label}

      {required && (
        <span className="ml-1 text-red-500">
          *
        </span>
      )}

    </label>

    <select
      name={name}
      value={value ?? ""}
      onChange={onChange}
      required={required}
      className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-orange-500 focus:ring-1 focus:ring-orange-200"
    >

      {!required && (
        <option value="">
          Select {label}
        </option>
      )}

      {options.map(
        (option, index) => (
          <option
            key={
              option.value ??
              index
            }
            value={
              option.value
            }
          >
            {option.label}
          </option>
        )
      )}

    </select>

  </div>
);

export default MsmeFunctionalUnits;