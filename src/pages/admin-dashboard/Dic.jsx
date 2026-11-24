// src/pages/admin-dashboard/Dic.jsx

import { useEffect, useState } from "react";
import adminAPI from "../../api/AdminAPI";

const Dic = () => {
    const [districts, setDistricts] = useState([]);
    const [dicData, setDicData] = useState([]);
    const [search, setSearch] = useState("");
    const [districtSearch, setDistrictSearch] = useState("");
const [departmentSearch, setDepartmentSearch] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [editId, setEditId] = useState(null);

    const [errors, setErrors] = useState({});

    // PAGINATION
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [formData, setFormData] = useState({
        district: "",
        department: "",
        name: "",
        designation: "",
        phone: "",
        mobile: "",
        email: "",
        status: "DRAFT",
    });

    // FETCH
    const fetchDicData = async () => {
        try {
            const data = await adminAPI.getDic();

            setDicData(data?.data || data);
        } catch (error) {
            console.error("Fetch Error:", error);
        }
    };
const fetchDistricts = async () => {
    try {
        const data = await adminAPI.getAllDistricts();
        setDistricts(data?.data || data);
    } catch (error) {
        console.log("District Error:", error);
    }
};
    useEffect(() => {
        fetchDicData();
        fetchDistricts();
    }, []);

    // SEARCH
   const filteredData = dicData.filter((item) => {
    const nameMatch =
        !search ||
        (item.name || "")
            .toLowerCase()
            .includes(search.toLowerCase());

    const districtMatch =
        !districtSearch ||
        (item.district || "")
            .toLowerCase()
            .includes(
                districtSearch.toLowerCase()
            );

    const departmentMatch =
        !departmentSearch ||
        (item.department || "")
            .toLowerCase()
            .includes(
                departmentSearch.toLowerCase()
            );

    return (
        nameMatch &&
        districtMatch &&
        departmentMatch
    );
});

    // PAGINATION
    const totalPages = Math.ceil(
        filteredData.length / itemsPerPage
    );

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const endIndex = startIndex + itemsPerPage;

    const currentData = filteredData.slice(
        startIndex,
        endIndex
    );

    // VALIDATION
    const validateForm = () => {
        let newErrors = {};

        if (!formData.district.trim()) {
            newErrors.district =
                "District is required";
        }

      if (!formData.department.trim()) {
    newErrors.department =
        "Department is required";
} else if (
    !/^[A-Za-z\s]+$/.test(
        formData.department
    )
) {
    newErrors.department =
        "Department must contain only letters";
}

     if (
    formData.name &&
    !/^[A-Za-z\s]+$/.test(formData.name)
) {
    newErrors.name =
        "Name must contain only letters";
}

       if (
    formData.designation &&
    !/^[A-Za-z\s]+$/.test(formData.designation)
) {
    newErrors.designation =
        "Designation must contain only letters";
}

        if (
            formData.phone &&
            !/^[6-9][0-9]{9}$/.test(formData.phone)
        ) {
            newErrors.phone =
    "Phone must be a valid phonenumber";
        }

        if (
            formData.mobile &&
            !/^[6-9][0-9]{9}$/.test(formData.mobile)
        ) {
            newErrors.mobile =
                "Mobile must be a valid mobile number";
    
        }
     if (!formData.email.trim()) {
    newErrors.email =
        "Email is required";
} else if (
    !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(
        formData.email
    )
) {
    newErrors.email =
        "Enter valid email address";
}

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // SUBMIT
    const handleSubmit = async () => {
        try {
            if (!validateForm()) return;

            const params = {
                type: "DIC",
                district: formData.district,
                department: formData.department,
                name: formData.name,
                designation: formData.designation,
                phone: formData.phone,
                mobile: formData.mobile,
                email: formData.email,
                status: formData.status,
            };

            if (editId) {
                await adminAPI.updateDic(
                    editId,
                    params
                );
            } else {
                await adminAPI.addDic(params);
            }

            setShowModal(false);

            setEditId(null);

            setErrors({});

            setFormData({
                district: "",
                department: "",
                name: "",
                designation: "",
                phone: "",
                mobile: "",
                email: "",
                status: "DRAFT",
            });

            fetchDicData();
        } catch (error) {
            console.log("Submit Error:", error);
        }
    };

    // EDIT
    const handleEdit = (item) => {
        setEditId(item.id);

        setFormData({
            district: item.district || "",
            department: item.department || "",
            name: item.name || "",
            designation: item.designation || "",
            phone: item.phone || "",
            mobile: item.mobile || "",
            email: item.email || "",
            status: item.status || "DRAFT",
        });

        setErrors({});

        setShowModal(true);
    };

    // DELETE
    const handleDelete = async (id) => {
        try {
            await adminAPI.deleteDic(id);

            fetchDicData();
        } catch (error) {
            console.log("Delete Error:", error);
        }
    };

    // STATUS
    const handleStatusChange = async (
        item
    ) => {
        try {
            const currentStatus =
                item.status?.toUpperCase() ||
                "DRAFT";

            const updatedStatus =
                currentStatus === "LIVE"
                    ? "DRAFT"
                    : "LIVE";

            const payload = {
                type: "DIC",
                district: item.district || "",
                department:
                    item.department || "",
                name: item.name || "",
                designation:
                    item.designation || "",
                phone: item.phone || "",
                mobile: item.mobile || "",
                email: item.email || "",
                status: updatedStatus,
            };

            await adminAPI.updateDic(
                item.id,
                payload
            );

            fetchDicData();
        } catch (error) {
            console.log(
                "STATUS UPDATE ERROR =>",
                error?.response?.data || error
            );
        }
    };

    return (
        <div className="p-2 bg-gray-100 sm:p-2">
            {/* HEADER */}
            <div className="flex flex-col gap-3 px-4 py-2.5 mb-4 bg-orange-500 rounded-md shadow sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-xl font-semibold text-white sm:text-2xl">
                    DIC
                </h2>

                <button
                    onClick={() => {
                        setShowModal(true);

                        setEditId(null);

                        setErrors({});

                        setFormData({
                            district: "",
                            department: "",
                            name: "",
                            designation: "",
                            phone: "",
                            mobile: "",
                            email: "",
                            status: "DRAFT",
                        });
                    }}
                    className="w-full px-4 py-2 text-sm font-medium text-orange-500 bg-white rounded-md sm:w-auto sm:text-lg"
                >
                    + Add Member
                </button>
            </div>

            {/* FILTER */}
            <div className="grid grid-cols-1 gap-3 mb-4 sm:grid-cols-2 xl:grid-cols-4">
                <input
                    type="text"
                    placeholder="Enter name"
                    value={search}
                    onChange={(e) => {
                        setSearch(e.target.value);
                        setCurrentPage(1);
                    }}
                    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
                />

               <input
    type="text"
    placeholder="District"
    value={districtSearch}
    onChange={(e) => {
        setDistrictSearch(e.target.value);
        setCurrentPage(1);
    }}
    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
/>

                <input
    type="text"
    placeholder="Department"
    value={departmentSearch}
    onChange={(e) => {
        setDepartmentSearch(e.target.value);
        setCurrentPage(1);
    }}
    className="w-full p-3 text-sm bg-white border rounded-lg outline-none sm:text-lg"
/>

              <button
    onClick={() => {
        setSearch("");
        setDistrictSearch("");
        setDepartmentSearch("");
        setCurrentPage(1);
    }}
    className="w-full text-sm text-white bg-orange-500 rounded-lg sm:text-xl"
>
    Reset Filter
</button>
            </div>

            {/* TABLE */}
            <div className="overflow-hidden bg-white shadow-sm rounded-xl">
                <div className="overflow-x-auto">
                    <table className="min-w-[1400px] w-full border-collapse">
                        <thead className="text-white bg-orange-500">
                            <tr>
                                <th className="p-4 text-left">
                                    S.NO
                                </th>

                                <th className="p-4 text-left">
                                    DISTRICT
                                </th>

                                <th className="p-4 text-left">
                                    DEPARTMENT
                                </th>

                                <th className="p-4 text-left">
                                    NAME
                                </th>

                                <th className="p-4 text-left">
                                    DESIGNATION
                                </th>

                                <th className="p-4 text-left">
                                    PHONE
                                </th>

                                <th className="p-4 text-left">
                                    MOBILE
                                </th>

                                <th className="p-4 text-left">
                                    EMAIL
                                </th>

                                <th className="p-4 text-left">
                                    STATUS
                                </th>

                                <th className="p-4 text-left">
                                    ACTION
                                </th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentData.length > 0 ? (
                                currentData.map(
                                    (item, index) => (
                                        <tr
                                            key={item.id}
                                            className="border-b hover:bg-orange-50"
                                        >
                                            <td className="p-4">
                                                {startIndex +
                                                    index +
                                                    1}
                                            </td>

                                            <td className="p-4">
                                                {item.district}
                                            </td>

                                            <td className="p-4">
                                                {item.department}
                                            </td>

                                            <td className="p-4">
                                                {item.name}
                                            </td>

                                            <td className="p-4">
                                                {item.designation}
                                            </td>

                                            <td className="p-4">
                                                {item.phone || "-"}
                                            </td>

                                            <td className="p-4">
                                                {item.mobile || "-"}
                                            </td>

                                            <td className="p-4 text-blue-600">
                                                {item.email || "-"}
                                            </td>

                                            {/* STATUS */}
                                           <td className="p-4 text-center">
    <span
        onClick={() => handleStatusChange(item)}
        className={`px-3 py-1 text-xs rounded-md font-medium cursor-pointer transition ${
            item.status?.toUpperCase() === "LIVE"
                ? "bg-green-100 text-green-700"
                : "bg-orange-100 text-orange-700"
        }`}
    >
        {item.status?.toUpperCase() || "DRAFT"}
    </span>
</td>

                                            {/* ACTION */}
                                            <td className="flex gap-2 p-4">
                                                <button
                                                    onClick={() =>
                                                        handleEdit(
                                                            item
                                                        )
                                                    }
                                                    className="px-3 py-1 text-sm text-white bg-blue-500 rounded"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        handleDelete(
                                                            item.id
                                                        )
                                                    }
                                                    className="px-3 py-1 text-sm text-white bg-red-500 rounded"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                )
                            ) : (
                                <tr>
                                    <td
                                        colSpan="10"
                                        className="p-4 text-center text-gray-500"
                                    >
                                        No Data Found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                <div className="flex flex-col items-center justify-between gap-3 px-4 py-2.5 border-t md:flex-row">
                    <p className="text-sm text-gray-600">
                        Showing{" "}
                        {filteredData.length === 0
                            ? 0
                            : startIndex + 1}{" "}
                        to{" "}
                        {Math.min(
                            endIndex,
                            filteredData.length
                        )}{" "}
                        of {filteredData.length}{" "}
                        entries
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                            disabled={currentPage === 1}
                            onClick={() =>
                                setCurrentPage(
                                    (prev) => prev - 1
                                )
                            }
                            className={`h-10 px-3 sm:px-4 rounded-lg border text-xs sm:text-sm font-medium ${currentPage === 1
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white hover:bg-orange-50"
                                }`}
                        >
                            Previous
                        </button>

                        {[...Array(totalPages)].map(
                            (_, i) => (
                                <button
                                    key={i}
                                    onClick={() =>
                                        setCurrentPage(i + 1)
                                    }
                                    className={`h-9 w-9 sm:h-10 sm:w-10 rounded-lg text-xs sm:text-sm font-medium ${currentPage === i + 1
                                        ? "bg-orange-500 text-white"
                                        : "bg-white border hover:bg-orange-50"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            )
                        )}

                        <button
                            disabled={
                                currentPage ===
                                totalPages ||
                                totalPages === 0
                            }
                            onClick={() =>
                                setCurrentPage(
                                    (prev) => prev + 1
                                )
                            }
                            className={`h-10 px-3 sm:px-4 rounded-lg border text-xs sm:text-sm font-medium ${currentPage ===
                                totalPages ||
                                totalPages === 0
                                ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                                : "bg-white hover:bg-orange-50"
                                }`}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            {/* MODAL */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-2 overflow-y-auto bg-black/50">
                    <div className="w-full max-w-4xl mx-2 sm:mx-4 bg-white rounded-2xl shadow-xl max-h-[95vh] overflow-y-auto p-4 sm:p-4">
                        <h3 className="mb-3 text-xl font-semibold sm:text-2xl">
                            {editId
                                ? "Edit Member"
                                : "Add Member"}
                        </h3>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {/* DISTRICT */}
                            <div>
                                <select
    value={formData.district}
    onChange={(e) =>
        setFormData({
            ...formData,
            district: e.target.value,
        })
    }
    className={`w-full p-3 border rounded-lg ${
        errors.district
            ? "border-red-500"
            : ""
    }`}
>
    <option value="">
        Select District
    </option>

{districts.map((item) => (
    <option
        key={item.id}
        value={item.districtName}
    >
        {item.districtName}
    </option>
))}
</select>

                                {errors.district && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {
                                            errors.district
                                        }
                                    </p>
                                )}
                            </div>

                            {/* DEPARTMENT */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Department"
                                    value={
                                        formData.department
                                    }
                                 onChange={(e) => {
    const value = e.target.value.replace(
        /[^A-Za-z\s]/g,
        ""
    );

    setFormData({
        ...formData,
        department: value,
    });
}}
                                    className={`w-full p-3 border rounded-lg ${errors.department
                                        ? "border-red-500"
                                        : ""
                                        }`}
                                />

                                {errors.department && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {
                                            errors.department
                                        }
                                    </p>
                                )}
                            </div>

                            {/* NAME */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Name"
                                    value={formData.name}
                                   onChange={(e) => {
    const value =
        e.target.value.replace(
            /[^A-Za-z\s]/g,
            ""
        );

    setFormData({
        ...formData,
        name: value,
    });
}}
                                    className={`w-full p-3 border rounded-lg ${errors.name
                                        ? "border-red-500"
                                        : ""
                                        }`}
                                />

                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* DESIGNATION */}
                            <div>
                                <input
                                    type="text"
                                    placeholder="Designation"
                                    value={
                                        formData.designation
                                    }
                                   onChange={(e) => {
    const value =
        e.target.value.replace(
            /[^A-Za-z\s]/g,
            ""
        );

    setFormData({
        ...formData,
        designation: value,
    });
}}
                                    className={`w-full p-3 border rounded-lg ${errors.designation
                                        ? "border-red-500"
                                        : ""
                                        }`}
                                />

                                {errors.designation && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {
                                            errors.designation
                                        }
                                    </p>
                                )}
                            </div>

                            {/* PHONE */}
                           <div>
    <input
        type="text"
        placeholder="Phone"
        value={formData.phone}
        onChange={(e) => {
            const value = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);

            setFormData({
                ...formData,
                phone: value,
            });
        }}
        className={`w-full p-3 border rounded-lg outline-none ${
            errors.phone
                ? "border-red-500"
                : "border-gray-300"
        }`}
    />

    {errors.phone && (
        <p className="mt-1 text-sm text-red-500">
            {errors.phone}
        </p>
    )}
</div>
                            {/* MOBILE */}
                           <div>
    <input
        type="text"
        placeholder="Mobile"
        value={formData.mobile}
        onChange={(e) => {
            const value = e.target.value
                .replace(/\D/g, "")
                .slice(0, 10);

            setFormData({
                ...formData,
                mobile: value,
            });
        }}
        className={`w-full p-3 border rounded-lg outline-none ${
            errors.mobile
                ? "border-red-500"
                : "border-gray-300"
        }`}
    />

    {errors.mobile && (
        <p className="mt-1 text-sm text-red-500">
            {errors.mobile}
        </p>
    )}
</div>

                            {/* EMAIL */}
                            <div>
                               <input
    type="email"
    placeholder="Email"
    value={formData.email}
    onChange={(e) => {
        const value =
            e.target.value.replace(
                /\s/g,
                ""
            );

        setFormData({
            ...formData,
            email: value,
        });
    }}
    className={`w-full p-3 border rounded-lg ${
        errors.email
            ? "border-red-500"
            : ""
    }`}
/>
                                {errors.email && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {errors.email}
                                    </p>
                                )}
                            </div>

                            {/* STATUS */}
                            <div>
                                <select
                                    value={formData.status}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            status:
                                                e.target.value,
                                        })
                                    }
                                    className="w-full p-3 border rounded-lg"
                                >
                                    <option value="LIVE">
                                        LIVE
                                    </option>

                                    <option value="DRAFT">
                                        DRAFT
                                    </option>
                                </select>
                            </div>
                        </div>

                        {/* BUTTONS */}
                        <div className="flex flex-col justify-end gap-3 mt-4 sm:flex-row">
                            <button
                                onClick={() =>
                                    setShowModal(false)
                                }
                                className="w-full px-4 py-2 bg-gray-300 rounded-lg sm:w-auto"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="w-full px-4 py-2 text-white bg-orange-500 rounded-lg sm:w-auto"
                            >
                                Submit
                            </button>
                        </div>
                    </div>
                </div>
         
   )}
        </div>
    );
};

export default Dic;