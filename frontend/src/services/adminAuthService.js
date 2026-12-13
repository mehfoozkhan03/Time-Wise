import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

export const adminAuthService = {
  login: (data) => API.post("/admin/adminlogin", data),

  logout() {
    return API.post("/admin/logout");
  },

  //# Admin can add employee
  createEmployee(data) {
    return API.post("/admin/employees", data);
  },

  // getAllUser(page, limit, search = "", department = "All", status = "All") {
  //   return API.get(
  //     `/admin/users?page=${page}&limit=${limit}&search=${encodeURIComponent(
  //       search,
  //     )}&department=${encodeURIComponent(
  //       department,
  //     )}&status=${encodeURIComponent(status)}`,
  //   );
  // },

  //# Admin Profile
  // Get Admin Profile
  getAdminProfile() {
    return API.get("/admin/profile");
  },

  getAllUser(
    page,
    limit,
    search = "",
    department = "All",
    status = "All",
    sortBy = "newest",
  ) {
    return API.get(
      `/admin/users?page=${page}` +
      `&limit=${limit}` +
      `&search=${encodeURIComponent(search)}` +
      `&department=${encodeURIComponent(department)}` +
      `&status=${encodeURIComponent(status)}` +
      `&sortBy=${encodeURIComponent(sortBy)}`,
    );
  },

  getRecentEmployees() {
    return API.get("/admin/recent-employees");
  },

  updateUser(userId, userData) {
    return API.put(`/admin/users/${userId}`, userData);
  },

  updateUserDepartment(userId, department) {
    return API.patch(`/admin/${userId}/department`, {
      department,
    });
  },

  updateUserDesignation(userId, designation) {
    return API.patch(`/admin/${userId}/designation`, {
      designation,
    });
  },

  updateRole(userId, role) {
    return API.patch(`/admin/${userId}/role`, {
      role,
    });
  },

  getAllTodayAttendance() {
    return API.get("/admin/attendance/today");
  },

  togglePinThought(postId) {
    return API.patch(`/admin/thoughts/${postId}/pin`);
  },

  deleteThoughtbyAdmin(postId) {
    return API.delete(`/admin/delete/thoughts/${postId}`);
  },

  //# Get featured thought for admin home page
  getFeaturedThought() {
    return API.get("/admin/posts/featured");
  },

  //# Delete employee by admin
  deleteUser: async (userId) => {
    return await API.delete(`/admin/users/${userId}`);
  },

  //# Change employee password by Admin
  changeUserPassword(userId, newPassword) {
    return API.patch(`/admin/users/${userId}/password`, {
      newPassword,
    });
  },

  //# Change Admin Password
  changeOwnPassword(currentPassword, newPassword) {
    return API.patch("/admin/change-password", {
      currentPassword,
      newPassword,
    });
  },
};
