import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { adminAuthService } from "../services/adminAuthService";

//# ================= Admin Login =================

export const loginAdmin = createAsyncThunk(
  "adminAuth/loginAdmin",
  async (credentials, thunkAPI) => {
    try {
      const { data } = await adminAuthService.login(credentials);
      return data;
    } catch (error) {
      console.log(`🚀 ~ error:`, error);
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Admin Login Failed",
      );
    }
  },
);


//# ================= Fetch Admin Profile =================
export const fetchAdminProfile = createAsyncThunk(
  "adminAuth/fetchAdminProfile",
  async (_, thunkAPI) => {
    try {
      const { data } = await adminAuthService.getAdminProfile();

      return data.admin;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || error.message,
      );
    }
  },
);

//# ================= Create Employee =================
export const createEmployee = createAsyncThunk(
  "adminAuth/createEmployee",
  async (employeeData, { rejectWithValue }) => {
    try {
      const response = await adminAuthService.createEmployee(employeeData);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to create employee",
      );
    }
  },
);

//# ========================== Fetch all users =========================

export const fetchAllUser = createAsyncThunk(
  "user/getAllUser",
  async (
    { page = 1, department = "All", status = "All", search = "" } = {},
    thunkAPI,
  ) => {
    try {
      const state = thunkAPI.getState();
      const limit = state.auth.limit;

      const response = await adminAuthService.getAllUser(
        page,
        limit,
        search,
        department,
        status,
      );

      return {
        users: response.data.users,
        totalUsers: response.data.totalUsers,
        page: response.data.page,
        limit: response.data.limit,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Unable to fetch all users",
        message: error.response?.data?.message || "Something went wrong",
      });
    }
  },
);

//# =================== Fetch All Active Users ======================
export const fetchActiveUsers = createAsyncThunk(
  "admin/fetchActiveUsers",
  async (
    {
      page = 1,
      department = "All",
      search = "",
      sortBy = "recently_active",
    } = {},
    thunkAPI,
  ) => {
    try {
      const state = thunkAPI.getState();

      const limit = state.adminAuth.limit;

      const response = await adminAuthService.getAllUser(
        page,
        limit,
        search,
        department,
        "Active",
        sortBy,
      );

      return {
        users: response.data.users,
        totalUsers: response.data.totalUsers,
        page: response.data.page,
        limit: response.data.limit,
        sortBy,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Unable to fetch active users",
        message: error.response?.data?.message || "Something went wrong",
      });
    }
  },
);

//# ======================= Fetch All Inactive Users =========================
export const fetchInactiveUsers = createAsyncThunk(
  "admin/fetchInactiveUsers",
  async (
    { page = 1, department = "All", search = "", sortBy = "newest" } = {},
    thunkAPI,
  ) => {
    try {
      const state = thunkAPI.getState();

      const limit = state.adminAuth.limit;

      const response = await adminAuthService.getAllUser(
        page,
        limit,
        search,
        department,
        "Inactive",
        sortBy,
      );

      return {
        users: response.data.users,
        totalUsers: response.data.totalUsers,
        page: response.data.page,
        limit: response.data.limit,
        sortBy,
      };
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Unable to fetch inactive users",
        message: error.response?.data?.message || "Something went wrong",
      });
    }
  },
);

//# ==================== Recent Employee ========================
export const fetchRecentEmployees = createAsyncThunk(
  "auth/fetchRecentEmployees",
  async (_, thunkAPI) => {
    try {
      const response = await adminAuthService.getRecentEmployees();

      return response.data.employees;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch recent employees",
      );
    }
  },
);

//# ================== Update Employee ===================

export const updateEmployee = createAsyncThunk(
  "user/updateEmployee",
  async ({ userId, employeeData }, thunkAPI) => {
    try {
      const response = await adminAuthService.updateEmployee(
        userId,
        employeeData,
      );

      return response.data.user;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Unable to update employee",
        message: error.response?.data?.message || "Something went wrong",
      });
    }
  },
);

//# =================== Update Department ======================
export const updateUserDepartment = createAsyncThunk(
  "user/updateUserDepartment",
  async ({ userId, department }, thunkAPI) => {
    try {
      const response = await adminAuthService.updateUserDepartment(
        userId,
        department,
      );

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        message: error.response?.data?.message || "Failed to update department",
      });
    }
  },
);

//# ================= Update Role ==================
export const updateUserRole = createAsyncThunk(
  "auth/updateUserRole",
  async ({ userId, role }, { rejectWithValue }) => {
    try {
      const response = await adminAuthService.updateRole(userId, role);

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update role",
      );
    }
  },
);

//# ================= Update User ================
export const updateUser = createAsyncThunk(
  "auth/updateUser",
  async (
    { userId, firstName, lastName, department, designation, role },
    thunkAPI,
  ) => {
    try {
      const response = await adminAuthService.updateUser(userId, {
        firstName,
        lastName,
        department,
        designation,
        role,
      });

      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error?.response?.data?.message ||
        error?.message ||
        "Failed to update user",
      );
    }
  },
);

//# ================= Getting today all attendance ===================
export const fetchTodayAttendance = createAsyncThunk(
  "adminAuth/fetchTodayAttendance",
  async (_, { rejectWithValue }) => {
    try {
      const response = await adminAuthService.getAllTodayAttendance();

      return response.data.attendance;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to fetch today's attendance",
      );
    }
  },
);

//# ===================== Delete Employee account from database ========================
export const deleteUser = createAsyncThunk(
  "adminAuth/deleteUser",
  async (userId, { rejectWithValue }) => {
    try {
      const response = await adminAuthService.deleteUser(userId);

      return {
        userId,
        ...response.data,
      };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to delete user",
      );
    }
  },
);

const getInitialAdminAuth = () => {
  try {
    const hasCookie =
      typeof document !== "undefined" &&
      document.cookie.split("; ").some((cookie) => {
        const [k, v] = cookie.split("=");
        return k === "adminToken" && v && v !== "undefined" && v !== "null";
      });
    const rawStorage =
      typeof localStorage !== "undefined" ? localStorage.getItem("adminToken") : null;
    const hasStorage = Boolean(
      rawStorage &&
      rawStorage !== "undefined" &&
      rawStorage !== "null" &&
      rawStorage.trim() !== ""
    );
    return hasCookie || hasStorage;
  } catch {
    return false;
  }
};

const initialState = {
  isAuthenticated: getInitialAdminAuth(),

  admin: null,

  isLoading: false,

  isError: false,

  errorMessage: "",
  user: null,
  users: [],
  recentEmployees: [],
  totalUsers: 0,

  currentPage: 0,
  limit: 10,
  search: "",

  todayAttendance: [],

  activeUsers: [],
  inactiveUsers: [],

  activePage: 1,
  inactivePage: 1,

  activeTotal: 0,
  inactiveTotal: 0,

  activeLoading: false,
  inactiveLoading: false,

  activeHasMore: true,
  inactiveHasMore: true,

  activeSort: "recently_active",
  inactiveSort: "newest",

  isProfileLoading: false,
  profileError: null,
};

const adminAuthSlice = createSlice({
  name: "adminAuth",

  initialState,

  reducers: {
    adminLogout(state) {
      state.admin = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.isError = false;
      state.errorMessage = "";
      try {
        localStorage.removeItem("adminToken");
      } catch {
        // Ignore storage error
      }
    },
    setSearch(state, action) {
      state.search = action.payload;
      state.users = [];
      state.currentPage = 0;
    },
    loadLessUsers(state) {
      if (state.currentPage > 1) {
        const lastPageCount =
          state.users.length % state.limit || state.limit;

        state.users.splice(state.users.length - lastPageCount);

        state.currentPage -= 1;
      }
    },
    resetUsers(state) {
      state.users = [];
      state.currentPage = 0;
    },
  },

  extraReducers: (builder) => {
    builder

      // ================= Login =================

      .addCase(loginAdmin.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        // state.admin = action.payload.admin;
        state.admin = action.payload.user;
      })

      .addCase(loginAdmin.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.admin = null;
        state.isError = true;
        state.errorMessage = action.payload;
        try {
          localStorage.removeItem("adminToken");
        } catch {
          // Ignore storage error
        }
      })


      //# ===================== Getting admin Profile ===================
      .addCase(fetchAdminProfile.pending, (state) => {
        state.isProfileLoading = true;
        state.profileError = null;
      })

      .addCase(fetchAdminProfile.fulfilled, (state, action) => {
        state.isProfileLoading = false;
        state.admin = action.payload;
      })

      .addCase(fetchAdminProfile.rejected, (state, action) => {
        state.isProfileLoading = false;
        state.profileError = action.payload;
      })

      //# ================= Admin can Create Employee =================
      .addCase(createEmployee.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(createEmployee.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(createEmployee.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      // ==================== Get all Users ================
      .addCase(fetchAllUser.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
        state.errorMessage = "";
      })

      .addCase(fetchAllUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;

        if (action.payload.page === 1) {
          state.users = action.payload.users;
        } else {
          state.users.push(...action.payload.users);
        }

        state.totalUsers = action.payload.totalUsers;
        state.currentPage = action.payload.page;
        state.limit = action.payload.limit;
      })

      .addCase(fetchAllUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      //# ================ Fetch Active User ===============
      .addCase(fetchActiveUsers.pending, (state) => {
        state.activeLoading = true;
      })

      .addCase(fetchActiveUsers.fulfilled, (state, action) => {
        state.activeLoading = false;

        const { users, totalUsers, page, limit, sortBy } = action.payload;

        if (page === 1) {
          state.activeUsers = users;
        } else {
          state.activeUsers = [...state.activeUsers, ...users];
        }

        state.activePage = page;
        state.activeTotal = totalUsers;
        state.activeSort = sortBy;
        state.limit = limit;

        state.activeHasMore = state.activeUsers.length < totalUsers;
      })

      .addCase(fetchActiveUsers.rejected, (state) => {
        state.activeLoading = false;
      })

      //# Fetch Inactive users
      .addCase(fetchInactiveUsers.pending, (state) => {
        state.inactiveLoading = true;
      })

      .addCase(fetchInactiveUsers.fulfilled, (state, action) => {
        state.inactiveLoading = false;

        const { users, totalUsers, page, limit, sortBy } = action.payload;

        if (page === 1) {
          state.inactiveUsers = users;
        } else {
          state.inactiveUsers = [...state.inactiveUsers, ...users];
        }

        state.inactivePage = page;
        state.inactiveTotal = totalUsers;
        state.inactiveSort = sortBy;
        state.limit = limit;

        state.inactiveHasMore = state.inactiveUsers.length < totalUsers;
      })

      .addCase(fetchInactiveUsers.rejected, (state) => {
        state.inactiveLoading = false;
      })

      //# ================== Recent Employee ==================
      .addCase(fetchRecentEmployees.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(fetchRecentEmployees.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = false;
        state.recentEmployees = action.payload;
      })

      .addCase(fetchRecentEmployees.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      //# ====================== Update Department =====================
      .addCase(updateUserDepartment.fulfilled, (state, action) => {
        const { userId, department } = action.meta.arg;

        const index = state.users.findIndex((user) => user._id === userId);

        if (index !== -1) {
          state.users[index].department = department;
        }
      })

      .addCase(updateUserDepartment.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload;
      })

      //# ============= Update Role ==============
      .addCase(updateUserRole.fulfilled, (state, action) => {
        const updatedUser = action.payload;

        const index = state.users.findIndex(
          (user) => user._id === updatedUser._id,
        );

        if (index !== -1) {
          state.users[index] = updatedUser;
        }
      })

      //# ===================== Update User Details ======================
      .addCase(updateUser.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(updateUser.fulfilled, (state, action) => {
        state.isLoading = false;

        const updatedUser = action.payload;

        const index = state.users.findIndex(
          (user) => user._id === updatedUser._id,
        );

        if (index !== -1) {
          state.users[index] = updatedUser;
        }
      })

      .addCase(updateUser.rejected, (state, action) => {
        state.isLoading = false;

        state.isError = action.payload;
      })

      //# =================== Getting all today's attendance ===================
      .addCase(fetchTodayAttendance.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
      })

      .addCase(fetchTodayAttendance.fulfilled, (state, action) => {
        state.isLoading = false;
        state.todayAttendance = action.payload;
      })

      .addCase(fetchTodayAttendance.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

export const { adminLogout, setSearch, loadLessUsers, resetUsers } =
  adminAuthSlice.actions;

export default adminAuthSlice.reducer;
