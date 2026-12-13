import api from "./api";

export const adminAuthService = {
  login: (data) => api.post("/admin/adminlogin", data),

  logout() {
    return api.post("/admin/logout");
  },

  //# Admin can add employee
  createEmployee(data) {
    return api.post("/admin/employees", data);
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
    return api.get("/admin/recent-employees");
  },

  updateUser(userId, userData) {
    return api.put(`/admin/users/${userId}`, userData);
  },

  updateUserDepartment(userId, department) {
    return api.patch(`/admin/${userId}/department`, {
      department,
    });
  },

  updateUserDesignation(userId, designation) {
    return api.patch(`/admin/${userId}/designation`, {
      designation,
    });
  },

  updateRole(userId, role) {
    return api.patch(`/admin/${userId}/role`, {
      role,
    });
  },

  getAllTodayAttendance() {
    return api.get("/admin/attendance/today");
  },

  togglePinThought(postId) {
    return api.patch(`/admin/thoughts/${postId}/pin`);
  },

  deleteThoughtbyAdmin(postId) {
    return api.delete(`/admin/delete/thoughts/${postId}`);
  },

  //# Get featured thought for admin home page
  getFeaturedThought() {
    return api.get("/admin/posts/featured");
  },

  //# Delete employee by admin
  deleteUser: async (userId) => {
    return await api.delete(`/admin/users/${userId}`);
  },

  //# Change employee password by Admin
  changeUserPassword(userId, newPassword) {
    return api.patch(`/admin/users/${userId}/password`, {
      newPassword,
    });
  },

  //# Change Admin Password
  changeOwnPassword(currentPassword, newPassword) {
    return api.patch("/admin/change-password", {
      currentPassword,
      newPassword,
    });
  },
};
