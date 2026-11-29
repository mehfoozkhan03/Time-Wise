import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http";
import { initializeSocket } from "./socket/socket.js";

import { Connection } from "./config/db.js";
import { userRoutes } from "./routes/User.Routes.js";
import postRoutes from "./routes/Post.routes.js";
import { attendanceRouter } from "./routes/Attendance.routes.js";

import calendarRoutes from "./routes/Calendar.routes.js";
import adminCalendarRoutes from "./routes/AdminCalendar.routes.js";

import holidayRouter from "./routes/Holiday.routes.js";
import { contactRoute } from "./routes/Contact.routes.js";
import notificationRoute from "./routes/Notification.routes.js";
import leaveRoutes from "./routes/Leave.routes.js";
import adminLeaveRoutes from "./routes/AdminLeave.routes.js";
import aiRoutes from "./routes/Ai.routes.js";

import { adminRoutes } from "./routes/Admin.routes.js";
import { adminThoughtRoute } from "./routes/AdminThought.route.js";
import { announcementRoutes } from "./routes/Announcement.route.js";
import { adminNotificationRoutes } from "./routes/AdminNotification.routes.js";
import { userAnnouncementRoutes } from "./routes/userAnnouncement.routes.js";
import { startNotificationScheduler } from "./services/notificationScheduler.service.js";

dotenv.config();
if (!process.env.DataBase) {
  dotenv.config({ path: ".env.production" });
}

const server = express();

const httpServer = http.createServer(server);

// Initialize Socket.IO
initializeSocket(httpServer);

// ================= Middleware =================

server.use(
  cors({
    origin: [
      "http://localhost:8000",
      "http://localhost:5173",
      "http://localhost:5174",
      "https://time-wise-7hx3.onrender.com",
    ],
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "x-auth-token"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  }),
);

server.use(express.json(), express.text(), cookieParser());

// ================= Routes =================

server.get("/", (req, res) => {
  res.send("working fine welcome to time-wise");
});

//# Admin Route
server.use("/admin", adminRoutes);

server.use("/admin/posts", adminThoughtRoute);

server.use("/admin", announcementRoutes);

//# Admin Calendar Route
server.use("/admin/calendar", adminCalendarRoutes);

//# Admin Notification Route
server.use("/admin/notifications", adminNotificationRoutes);

//# User Announcement
server.use("/user", userAnnouncementRoutes);

//# User Route
server.use("/user", userRoutes);

server.use("/posts", postRoutes);

server.use("/attendance", attendanceRouter);

//# Employee/User Calendar Route
server.use("/calendar", calendarRoutes);

server.use("/holiday", holidayRouter);

server.use("/api/contact", contactRoute);

server.use("/notifications", notificationRoute);

server.use("/leave", leaveRoutes);
server.use("/admin/leave", adminLeaveRoutes);

server.use("/ai", aiRoutes);

// ================= Server =================

httpServer.listen(process.env.Port, "0.0.0.0", async () => {
  try {
    await Connection();
    console.log("DB Connected successfully ✅");
    startNotificationScheduler();
  } catch (error) {
    console.log(error);
    console.log("DB Crashed! Something went wrong ❌");
  } finally {
    console.log(`Server running on port ${process.env.Port}`);
  }
});
