import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";
import { encryptAES } from "../../utils/crypto";

import {
  User,
  Mail,
  Phone,
  Shield,
  Globe,
  MapPin,
  XCircle,
  Info,
  Lock,
  Eye,
  Save,
  X,
  Plus,
  Briefcase,
} from "lucide-react";
import Card from "../../components/common/Card";
import adminAPI from "../../api/AdminAPI";
import KpiMasterAPI from "../../api/KpiMasterAPI";
import { ROLES } from "../../constants";
//

const AllUser = () => {
  const currentUser = useSelector((state) => state.auth.user);
  const [users, setUsers] = useState([]);
  const [roles, setRoles] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteEmail, setDeleteEmail] = useState("");

  const [form, setForm] = useState({
    userName: "",
    password: "",
    roleId: "",
    status: "ACTIVE",
    email: "",
    mobileNumber: "",
    district: "",
    designation: "",
    post: "",
    address: "",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("");

  const usersPerPage = 15;

  const indexOfLastUser = currentPage * usersPerPage;

  const indexOfFirstUser = indexOfLastUser - usersPerPage;
const filteredUsers = selectedRoleFilter
  ? users.filter((u) => {
      const selectedRole = roles.find(
        (r) => String(r.roleId) === String(selectedRoleFilter)
      );

      return (
        String(u.role || "").toUpperCase() ===
        String(selectedRole?.roleName || "").toUpperCase()
      );
    })
  : users;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  useEffect(() => {
    fetchData();
    fetchInitialData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = await adminAPI.getAllUsers();
      // ✅ correct response mapping
      const usersData = res?.data || [];
      const formattedUsers = usersData.map((item) => ({
        id: item.id,
        roleId: item.role?.roleId || item.roleId,
        userName: item.userName || item.loginUsername || "N/A",
        email: item.email || item.authorizedEmail || "N/A",
        mobileNumber: item.mobileNumber || item.authorizedMobile || "N/A",
        role: item.role?.roleName || item.roleName || "N/A",
        district: item.district || "N/A",
        designation: item.designation || "N/A",
        post: item.post || "N/A",
        status: item.status || "ACTIVE",
        address: item.address || "N/A",
      }));

      setUsers(formattedUsers);
    } catch (error) {
      console.log("FETCH USERS ERROR:", error);
      toast.error("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };
  const fetchInitialData = async () => {
    try {
      const districtsRes = await KpiMasterAPI.getAllDistricts();

      setDistricts(districtsRes || []);

      const rolesRes = await adminAPI.getRoles();

      console.log("ROLES API RESPONSE:", rolesRes);

      setRoles(
        Array.isArray(rolesRes)
          ? rolesRes
          : rolesRes?.data || rolesRes?.content || [],
      );
      console.log("ROLES API RESPONSE:", rolesRes);

      setRoles(
        Array.isArray(rolesRes)
          ? rolesRes
          : rolesRes?.data || rolesRes?.content || [],
      );
    } catch (error) {
      console.log("ROLES ERROR:", error);
    }
  };
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    let newValue = type === "checkbox" ? checked : value;
    // MOBILE NUMBER
    if (name === "mobileNumber") {
      newValue = newValue.replace(/\D/g, "").slice(0, 10);
    }
    if (name === "userName") {
      newValue = newValue.replace(/[^a-zA-Z\s]/g, "");
    }

    // ONLY ALPHABETS FOR DESIGNATION
    if (name === "designation") {
      newValue = newValue.replace(/[^a-zA-Z\s]/g, "");
    }
    // ROLE CHANGE
    if (name === "roleId") {
      const selectedRole = roles.find(
        (role) => String(role.roleId) === String(newValue),
      );

      if (selectedRole?.roleName !== "DIC") {
        setForm((prev) => ({
          ...prev,
          roleId: newValue,
          post: "",
        }));

        return;
      }
    }
    setForm((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };
  //     const encryptPassword = (password) => {
  //     return CryptoJS.SHA256(password).toString();
  // };
  const handleAddUser = async () => {
  if (!/^[6-9][0-9]{9}$/.test(form.mobileNumber)) {
  toast.error("Please enter a valid mobile number");
  return;
}

const selectedRole = roles.find(
  (role) => String(role.roleId) === String(form.roleId)
);

if (!form.roleId) {
  toast.error("Role is required");
  return;
}

if (selectedRole?.roleName === "DIC" && !form.post) {
  toast.error("Post is required");
  return;
}

try {
      setLoading(true);

      // const payload = {
      //     userName: form.userName,
      //     password: form.password,
      //     roleId: Number(form.roleId),
      //     status: form.status,
      //     email: form.email,
      //     mobileNumber:
      //         form.mobileNumber,
      //     district: form.district,
      //     designation:
      //         form.designation,
      //     address: form.address,
      //     createdBy:
      //         currentUser?.id || 1,
      // };
      const payload = {
        userName: form.userName,
        password: encryptAES(form.password),
        roleId: Number(form.roleId),
        status: form.status,
        email: form.email,
        mobileNumber: form.mobileNumber,
        district: form.district,
        designation: form.designation,
        post: form.post,
        address: form.address,
        createdBy: currentUser?.id || 1,
      };
      console.log("CREATE USER PAYLOAD", payload);

      const res = await adminAPI.createUser(payload);

      console.log("CREATE USER RESPONSE", res);

      toast.success("User created successfully");

      setOpenModal(false);

      fetchData();
    }  catch (err) {
  console.log("CREATE USER ERROR:", err.response || err);

  const errorMessage =
    err.response?.data?.error ||
    err.response?.data?.message ||
    "Create failed";

  toast.error(
    errorMessage.includes("Username already exists")
      ? "Username already exists."
      : errorMessage
  );
} finally {
  setLoading(false);
}
};
  const handleEdit = (user) => {
    setIsEditing(true);

    setForm({
      userName: user.userName,
      password: "",
      roleId: user.roleId,
      status: user.status,
      email: user.email,
      mobileNumber: user.mobileNumber,
      district: user.district,
      designation: user.designation,
      post: user.post || "",
      address: user.address,
    });

    setOpenModal(true);
  };
  const handleUpdateUser = async () => {
    if (!/^[6-9][0-9]{9}$/.test(form.mobileNumber)) {
  toast.error("Please enter a valid mobile number");
  return;
}

const selectedRole = roles.find(
  (role) => String(role.roleId) === String(form.roleId)
);

if (!form.roleId) {
  toast.error("Role is required");
  return;
}

if (selectedRole?.roleName === "DIC" && !form.post) {
  toast.error("Post is required");
  return;
}

try {
      const payload = {
        userName: form.userName,
        password: form.password,
        roleId: Number(form.roleId),
        status: form.status,
        email: form.email,
        mobileNumber: form.mobileNumber,
        district: form.district,
        designation: form.designation,
        post: form.post,
        address: form.address,
        createdBy: currentUser?.id || 1,
      };

      await adminAPI.updateUser(payload);

      toast.success("User Updated");

      setOpenModal(false);

      fetchData();
    }  catch (err) {
  console.log("UPDATE USER ERROR:", err.response || err);

  toast.error(
    err.response?.data?.error ||
    err.response?.data?.message ||
    "Update Failed"
  );
}
  };
  const handleDelete = async () => {
    try {
      await adminAPI.deleteUser(deleteEmail);

      toast.success("User Deleted Successfully");

      setShowDeleteModal(false);
      setDeleteEmail("");

      fetchData();
    } catch (err) {
      toast.error(err.response?.data?.message || "Delete Failed");
    }
  };
  return (
   <div className="w-full p-2 overflow-x-hidden bg-[#f5f5f5]">
      {/* TOP TABS */}
      <div className="flex gap-4 mb-3 text-sm border-b">
        <Link
          to="/admin-dashboard/alluser"
          className="pb-2 text-orange-600 border-b-2 border-orange-600"
        >
          All Users
        </Link>
        <Link to="/admin-dashboard/audit" className="pb-2 text-gray-500">
          Audit Log
        </Link>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 gap-3 mb-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card
          title="TOTAL USERS"
          value={users.length}
          subtitle="All registered users"
          gradient="bg-blue-600"
          icon="👥"
        />
        <Card
          title="ACTIVE"
          value={users.length}
          subtitle="Currently active"
          gradient="bg-green-600"
          icon="✅"
        />
        <Card
          title="DIC/FIELD/ENQUIRY OFFICERS"
          value="8"
          subtitle="On field duty"
          gradient="bg-purple-600"
          icon="🧑‍💼"
        />
        <Card
          title="LOCKED ACCOUNTS"
          value="1"
          subtitle="Restricted users"
          gradient="bg-red-600"
          icon="🔒"
        />
      </div>

      {/* TABLE */}
      <div className="overflow-hidden bg-white border rounded-xl">
        {/* HEADER */}
        <div className="flex flex-col gap-3 p-3 border-b sm:flex-row sm:justify-between sm:items-center">
          <h3 className="font-medium">User registry</h3>

          <div className="flex flex-col w-full gap-2 sm:flex-row sm:w-auto">
            <select
              value={selectedRoleFilter}
              onChange={(e) => {
                setSelectedRoleFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full px-4 py-2 bg-white border border-gray-300 outline-none sm:w-48 rounded-xl"
            >
              <option value="">All Roles</option>

              {roles.map((role) => (
                <option key={role.roleId} value={role.roleId}>
                  {role.roleName}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setIsEditing(false);
                setForm({
                  userName: "",
                  password: "",
                  roleId: "",
                  status: "ACTIVE",
                  email: "",
                  mobileNumber: "",
                  district: "",
                  designation: "",
                  post: "",
                  address: "",
                });
                setOpenModal(true);
              }}
              className="flex items-center justify-center w-full gap-2 px-4 py-2 font-medium text-white transition-all bg-orange-600 shadow-lg sm:w-auto hover:bg-orange-700 rounded-xl shadow-orange-100"
            >
              <Plus size={18} />
              Add User
            </button>
          </div>
        </div>

        {/* TABLE */}
       <div className="w-full overflow-x-auto">
  <table className="min-w-[1200px] w-full text-sm">
            <thead className="text-gray-500 border-b bg-gray-50">
              <tr>
                <th className="p-3 text-left">Username</th>
                <th className="p-3 text-left">Email</th>
                <th className="p-3 text-left">Mobile Number</th>
                <th className="p-3 text-left">Role</th>
                <th className="p-3 text-left">District</th>
                <th className="p-3 text-left">Designation</th>
                <th className="p-3 text-left">Status</th>
                <th className="p-3 text-left">Address</th>
                <th className="p-3 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                currentUsers.map((u, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="p-3 font-semibold text-gray-800">
                      {u.userName || "N/A"}
                    </td>
                    <td className="p-3 text-gray-600">{u.email || "N/A"}</td>
                    <td className="p-3 text-gray-600">
                      {u.mobileNumber || "N/A"}
                    </td>
                    <td className="p-3">
                      <span className="px-3 py-1 text-xs font-bold text-indigo-700 bg-indigo-100 rounded-full">
                        {u.role || "N/A"}
                      </span>
                    </td>
                    <td className="p-3 text-gray-600">{u.district || "N/A"}</td>
                    <td className="p-3 text-gray-600">
                      {u.designation || "N/A"}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-3 py-1 text-xs font-bold rounded-full ${
                          u.status === "ACTIVE" || u.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.status || "ACTIVE"}
                      </span>
                    </td>
                    <td
                      className="p-3 text-gray-600 max-w-[200px] truncate"
                      title={u.address}
                    >
                      {u.address || "N/A"}
                    </td>
                    <td className="p-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(u)}
                          className="px-2 py-1 text-white bg-blue-500 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => {
                            setDeleteEmail(u.email);
                            setShowDeleteModal(true);
                          }}
                          className="px-2 py-1 text-white bg-red-500 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="p-4 text-center text-gray-500">
                    No Users Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 px-4 py-2.5 border-t bg-gray-50 md:flex-row">
          {/* LEFT INFO */}
          <div className="text-sm font-medium text-gray-600">
            Showing
            <span className="mx-1 font-bold text-orange-600">
              {indexOfFirstUser + 1}
            </span>
            to
            <span className="mx-1 font-bold text-orange-600">
              {Math.min(indexOfLastUser, filteredUsers.length)}
            </span>
            of
            <span className="mx-1 font-bold text-orange-600">
              {filteredUsers.length}
            </span>
            users
          </div>

          {/* PAGINATION */}
          <div className="flex items-center gap-2">
            {/* PREVIOUS */}
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
              className={`h-10 px-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                currentPage === 1
                  ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  : "bg-white hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 shadow-sm"
              }`}
            >
              Prev
            </button>

            {/* PAGE NUMBERS */}
            <div className="flex items-center gap-2">
              {[...Array(totalPages)]
                .map((_, index) => index + 1)
                .filter(
                  (page) =>
                    page === currentPage ||
                    page === currentPage - 1 ||
                    page === currentPage + 1,
                )
                .map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-xl text-sm font-bold transition-all duration-200 ${
                      currentPage === page
                        ? "bg-orange-600 text-white shadow-lg shadow-orange-200 scale-105"
                        : "bg-white border border-gray-200 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-300"
                    }`}
                  >
                    {page}
                  </button>
                ))}
            </div>

            {/* NEXT */}
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((prev) => prev + 1)}
              className={`h-10 px-4 rounded-xl border text-sm font-semibold transition-all duration-200 ${
                currentPage === totalPages
                  ? "bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed"
                  : "bg-white hover:bg-orange-50 hover:border-orange-300 hover:text-orange-600 shadow-sm"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* ADD USER MODAL */}
      {openModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 bg-orange-500 border-b">
              <div className="flex items-center gap-3">
                <div className="p-2 text-orange-500 bg-white rounded-lg">
                  <User size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-white">
                    {isEditing
                      ? "Edit User Account"
                      : "Create New User Account"}
                  </h3>
                  <p className="text-xs font-medium text-white opacity-80">
                    Set up system access and permissions
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpenModal(false)}
                className="p-2 transition-colors rounded-full hover:bg-white/20"
              >
                <X size={20} className="text-white" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-4 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {/* USERNAME */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Username
                  </label>

                  {/* <input
                                        type="text"
                                        name="userName"
                                        value={form.userName}
                                        onChange={handleChange}
                                        placeholder="Enter Username"
                                        className="w-full p-3 border rounded-lg"
                                    /> */}
                  <input
                    type="text"
                    name="userName"
                    value={form.userName}
                    onChange={handleChange}
                    placeholder="Enter Username"
                    disabled={isEditing}
                    className={`w-full p-3 border rounded-lg ${
                      isEditing ? "bg-gray-100 cursor-not-allowed" : ""
                    }`}
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter Email"
                    className="w-full p-3 border rounded-lg"
                  />
                </div>

                {/* MOBILE */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    name="mobileNumber"
                    value={form.mobileNumber}
                    onChange={handleChange}
                    placeholder="Enter Mobile Number"
                    className="w-full p-3 border rounded-lg"
                  />
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Password
                  </label>
                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    onPaste={(e) => e.preventDefault()}
                    placeholder="Enter Password"
                    disabled={isEditing}
                    className={`w-full p-3 border rounded-lg ${
                      isEditing ? "bg-gray-100 cursor-not-allowed" : ""
                    }`}
                  />
                  {/* <input
                                        type="password"
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        onPaste={(e) => e.preventDefault()}
                                        placeholder="Enter Password"
                                        className="w-full p-3 border rounded-lg"
                                    /> */}
                </div>

                {/* ROLE */}
                <div>
                  <label className="block mb-1 text-sm font-medium">Role</label>

                  <select
                    name="roleId"
                    value={form.roleId}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="">Select Role</option>

                    {roles.map((role) => (
                      <option key={role.roleId} value={role.roleId}>
                        {role.roleName}
                      </option>
                    ))}
                  </select>
                </div>
                {/* POST - ONLY FOR DIC ROLE */}
                {roles.find(
                  (role) => String(role.roleId) === String(form.roleId),
                )?.roleName === "DIC" && (
                  <div>
                    <label className="block mb-1 text-sm font-medium">
                      Post
                    </label>

                    <select
                      name="post"
                      value={form.post}
                      onChange={handleChange}
                      className="w-full p-3 border rounded-lg"
                    >
                      <option value="">Select Post</option>

                      <option value="JDI">JDI</option>
                      <option value="DDI">DDI</option>
                      <option value="ADI">ADI</option>
                    </select>
                  </div>
                )}
                {/* DISTRICT */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    District
                  </label>

                  <select
                    name="district"
                    value={form.district}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="">Select District</option>

                    {districts.map((district) => (
                      <option key={district.id} value={district.districtName}>
                        {district.districtName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* DESIGNATION */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Designation
                  </label>

                  <input
                    type="text"
                    name="designation"
                    value={form.designation}
                    onChange={handleChange}
                    placeholder="Enter Designation"
                    className="w-full p-3 border rounded-lg"
                  />
                </div>

                {/* STATUS */}
                <div>
                  <label className="block mb-1 text-sm font-medium">
                    Status
                  </label>

                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full p-3 border rounded-lg"
                  >
                    <option value="ACTIVE">ACTIVE</option>

                    <option value="INACTIVE">INACTIVE</option>
                  </select>
                </div>
              </div>

              {/* ADDRESS */}
              <div>
                <label className="block mb-1 text-sm font-medium">
                  Address
                </label>

                <textarea
                  rows={3}
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  placeholder="Enter Address"
                  className="w-full p-3 border rounded-lg"
                />
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 p-4 border-t bg-gray-50">
              <button
                onClick={() => setOpenModal(false)}
                className="px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-200 rounded-xl transition-all border border-gray-200"
              >
                Cancel
              </button>

              <button
                onClick={() =>
                  isEditing ? handleUpdateUser() : handleAddUser()
                }
                disabled={loading}
                className={`px-5 py-2.5 bg-orange-600 text-white font-bold rounded-xl shadow-lg shadow-orange-200 hover:bg-orange-700 hover:shadow-orange-300 transition-all flex items-center gap-2 ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
              >
                {loading ? (
                  "Processing..."
                ) : (
                  <>
                    <Save size={18} />
                    {isEditing ? "Update Account" : "Save Account"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="w-full max-w-md p-5 bg-white shadow-2xl rounded-3xl">
            <div className="flex items-center justify-center w-20 h-20 mx-auto mb-3 bg-red-100 rounded-full">
              <span className="text-4xl text-red-500">🗑</span>
            </div>

            <h3 className="text-2xl font-bold text-center">Confirm Delete</h3>

            <p className="mt-3 text-sm text-center text-gray-500">
              Are you sure you want to delete this user?
            </p>

            <div className="flex gap-3 mt-5">
              <button
                onClick={() => {
                  setShowDeleteModal(false);
                  setDeleteEmail("");
                }}
                className="w-1/2 py-2 border rounded-2xl"
              >
                Cancel
              </button>

              <button
                onClick={handleDelete}
                className="w-1/2 py-2 text-white bg-red-500 rounded-2xl"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllUser;
