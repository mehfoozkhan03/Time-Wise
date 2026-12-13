import express from "express";
import {
  admin_login,
  adminLogout,
  getAdminProfile,
  getAllTodayAttendance,
  getAllUser,
  getCalendarEmployees,
} from "../controllers/Admin/adminData.controller.js";
import { getRecentEmployees } from "../controllers/Admin/recentEmployee.controller.js";
import { updateUserDepartment } from "../controllers/Admin/updateDepartment.controller.js";
import { updateUserDesignation } from "../controllers/Admin/updateDesignation.controller.js";
import { adminAuth } from "../middleware/adminAuth.js";
import { updateRole } from "../controllers/Admin/updateRole.controller.js";
import { updateUser } from "../controllers/Admin/updateEmployee.controller.js";
import {
  getAIBotAccessSettings,
  updateAIBotAccessSettings,
} from "../controllers/Admin/aiBotAccess.controller.js";
import {
  askAdminAI,
  clearAdminAIConversation,
  getAdminAIConversation,
} from "../controllers/Admin/adminAI.controller.js";
import {
  adminDeleteThought,
  togglePinThought,
} from "../controllers/Admin/adminThought.controller.js";
import { deleteUser } from "../controllers/Admin/deleteUser.controller.js";
import { changeUserPassword } from "../controllers/Admin/changeEmployeePassword.controller.js";
import { changeOwnPassword } from "../controllers/Admin/changeAdminPassword.controller.js";
import {
  getAdminTheme,
  updateAdminTheme,
} from "../controllers/Admin/adminTheme.controller.js";
import {
  getAdminAttendanceTrendReport,
  getAdminDepartmentHeadcountReport,
  getAdminWeeklyAttendanceReport,
} from "../controllers/Admin/adminReport.controller.js";
import { getAdminDashboardStatsController } from "../controllers/Admin/adminDashboardHome.controller.js";
import { createEmployee } from "../controllers/Admin/createEmployee.controller.js";

const adminRoutes = express.Router();

adminRoutes.post("/adminlogin", admin_login);

adminRoutes.post("/logout", adminAuth, adminLogout);

adminRoutes.get("/profile", adminAuth, getAdminProfile);

adminRoutes.get("/theme", adminAuth, getAdminTheme);

adminRoutes.patch("/theme", adminAuth, updateAdminTheme);

adminRoutes.delete("/users/:id", adminAuth, deleteUser);

adminRoutes.patch("/change-password", adminAuth, changeOwnPassword);

adminRoutes.patch("/users/:id/password", adminAuth, changeUserPassword);

adminRoutes.get("/users", adminAuth, getAllUser);

// Calendar employee search
adminRoutes.get(
  "/calendar-employees",
  adminAuth,
  getCalendarEmployees,
);

// Create employee by admin
adminRoutes.post("/employees", adminAuth, createEmployee);

adminRoutes.get("/recent-employees", adminAuth, getRecentEmployees);

adminRoutes.patch("/:userId/department", adminAuth, updateUserDepartment);

adminRoutes.patch("/:userId/designation", adminAuth, updateUserDesignation);

adminRoutes.patch("/:userId/role", adminAuth, updateRole);

adminRoutes.put("/users/:userId", adminAuth, updateUser);

adminRoutes.get("/attendance/today", adminAuth, getAllTodayAttendance);

// Dashboard Home
adminRoutes.get(
  "/dashboard-stats",
  adminAuth,
  getAdminDashboardStatsController,
);

// Admin Report & Analytics
adminRoutes.get(
  "/reports/weekly-attendance",
  adminAuth,
  getAdminWeeklyAttendanceReport,
);
adminRoutes.get(
  "/reports/department-headcount",
  adminAuth,
  getAdminDepartmentHeadcountReport,
);
adminRoutes.get(
  "/reports/attendance-trend",
  adminAuth,
  getAdminAttendanceTrendReport,
);

adminRoutes.delete("/delete/thoughts/:id", adminAuth, adminDeleteThought);

adminRoutes.patch("/thoughts/:id/pin", adminAuth, togglePinThought);

adminRoutes.get("/ai-bot-access", adminAuth, getAIBotAccessSettings);
adminRoutes.put("/ai-bot-access", adminAuth, updateAIBotAccessSettings);
adminRoutes.get("/admin-ai/chat", adminAuth, getAdminAIConversation);
adminRoutes.post("/admin-ai/chat", adminAuth, askAdminAI);
adminRoutes.delete("/admin-ai/chat", adminAuth, clearAdminAIConversation);

export { adminRoutes };
