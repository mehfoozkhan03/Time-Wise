import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { authService } from "../services/authService";

// ================= Fetch Logged In User =================

export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, thunkAPI) => {
    try {
      const { data } = await authService.getCurrentUser();

      return data.user;
    } catch (error) {
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Unable to fetch user",
        message: error.response?.data?.message || "Failed to load user profile",
        reason: error.response?.data?.reason || "Please refresh and try again.",
      });
    }
  },
);

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, thunkAPI) => {
    try {
      const { data } = await authService.login(credentials);
      return data;
    } catch (error) {
      // Handle different error scenarios
      const errorData = error.response?.data;

      // If backend sent structured error response
      if (errorData && errorData.title && errorData.message) {
        return thunkAPI.rejectWithValue(errorData);
      }

      // If network error or no response
      if (!error.response) {
        return thunkAPI.rejectWithValue({
          success: false,
          title: "Network Error",
          message: "Unable to connect to server",
          reason: "Please check your internet connection and try again.",
        });
      }

      // For any other error (including 500)
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Login Failed",
        message: error.response.data?.message || "An error occurred",
        reason: error.response.data?.reason || "Please try again later.",
      });
    }
  },
);

//# =================== Register User ===================
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, thunkAPI) => {
    try {
      const { data } = await authService.signup(userData);
      return data;
    } catch (error) {
      // Handle different error scenarios
      const errorData = error.response?.data;

      // If backend sent structured error response
      if (errorData && errorData.title && errorData.message) {
        return thunkAPI.rejectWithValue(errorData);
      }

      // If network error or no response
      if (!error.response) {
        return thunkAPI.rejectWithValue({
          success: false,
          title: "Network Error",
          message: "Unable to connect to server",
          reason: "Please check your internet connection and try again.",
        });
      }

      // For any other error (including 500)
      return thunkAPI.rejectWithValue({
        success: false,
        title: "Registration Failed",
        message: error.response.data?.message || "An error occurred",
        reason: error.response.data?.reason || "Please try again later.",
      });
    }
  },
);

//# =================== Update Social Links ====================
export const updateSocialLinks = createAsyncThunk(
  "auth/updateSocialLinks",
  async (socialLinks, thunkAPI) => {
    try {
      const { data } = await authService.updateSocialLinks(socialLinks);

      return data.socialLinks;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to update social links",
      );
    }
  },
);

//# ================= Emergency Contact ==================
export const updateEmergencyContact = createAsyncThunk(
  "auth/updateEmergencyContact",
  async (emergencyContact, thunkAPI) => {
    try {
      const { data } =
        await authService.updateEmergencyContact(emergencyContact);

      return data.emergencyContact;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to update emergency contact",
      );
    }
  },
);

//# ================= Update Profile =================

export const updateProfile = createAsyncThunk(
  "auth/updateProfile",
  async (profileData, thunkAPI) => {
    try {
      const { data } = await authService.updateProfile(profileData);

      return data.user;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to update profile",
      );
    }
  },
);

const getInitialAuth = () => {
  try {
    const hasCookie =
      typeof document !== "undefined" &&
      document.cookie.split("; ").some((cookie) => {
        const [k, v] = cookie.split("=");
        return k === "token" && v && v !== "undefined" && v !== "null";
      });
    const rawStorage =
      typeof localStorage !== "undefined" ? localStorage.getItem("token") : null;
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
  isAuthenticated: getInitialAuth(),

  isLoading: false,
  isUpdatingProfile: false,
  isError: false,
  errorMessage: "",
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
      state.errorMessage = "";
      state.isError = false;
      try {
        localStorage.removeItem("token");
      } catch {
        // Ignore storage error
      }
    },
  },

  extraReducers: (builder) => {
    builder

      // ================= Login =================

      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        if (action.payload?.token) {
          try {
            localStorage.setItem("token", action.payload.token);
          } catch {
            // Ignore storage error
          }
        }
      })

      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.isError = true;
        state.errorMessage = action.payload;
        try {
          localStorage.removeItem("token");
        } catch {
          // Ignore storage error
        }
      })

      // ================= Register =================

      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false; // Don't auto-login
        state.isError = false;
      })

      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isError = true;
        state.errorMessage = action.payload;
      })

      // ================= Current User =================

      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
      })

      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })

      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.isError = true;
        state.errorMessage = action.payload;
        try {
          localStorage.removeItem("token");
        } catch {
          // Ignore storage error
        }
      })

      // ================= Theme Update =================

      // .addCase(updateTheme.fulfilled, (state, action) => {
      //   if (state.user) {
      //     state.user.theme = action.payload;
      //   }
      // })

      //# =============== Social Links ===================
      .addCase(updateSocialLinks.fulfilled, (state, action) => {
        if (state.user) {
          state.user.socialLinks = action.payload;
        }
      })
      .addCase(updateSocialLinks.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload;
      })

      //# ================ Emergency Contact ==================
      .addCase(updateEmergencyContact.fulfilled, (state, action) => {
        if (state.user) {
          state.user.emergencyContact = action.payload;
        }
      })
      .addCase(updateEmergencyContact.rejected, (state, action) => {
        state.isError = true;
        state.errorMessage = action.payload;
      })

      //# ================= Profile Update =================
      .addCase(updateProfile.pending, (state) => {
        state.isUpdatingProfile = true;
        state.isError = false;
        state.errorMessage = "";
      })

      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isUpdatingProfile = false;
        state.isError = false;
        state.errorMessage = "";

        state.user = action.payload;
      })

      .addCase(updateProfile.rejected, (state, action) => {
        state.isUpdatingProfile = false;
        state.isError = true;
        state.errorMessage = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
