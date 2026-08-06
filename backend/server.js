const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");
const { errorHandler, notFound } = require("./middleware/errorMiddleware");

// 1. Load Env Variables
dotenv.config();

// 2. Connect Database
connectDB();

const app = express();

// 3. Body & Cookie Parsers
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());

// 4. Security Middlewares
app.use(helmet());

// CORS Configuration
const allowedOrigins = [
  "http://localhost:3000",
  "http://localhost:5173",
  process.env.CLIENT_URL, // প্রডাকশন ফ্রন্টএন্ড URL
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS not allowed for this origin"));
      }
    },
    credentials: true,
  }),
);

// Rate Limiting (সাইটে অতিরিক্ত রিকোয়েস্ট লিমিট করা)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 Minutes
  max: 100, // প্রতি IP থেকে সর্বোচ্চ ১০০টি রিকোয়েস্ট
  message: {
    success: false,
    message:
      "Too many requests from this IP, please try again after 15 minutes",
  },
});
app.use("/api", limiter);

// Logging (Development Only)
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
}

// 5. Root API Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Portfolio REST API is running smoothly in production setup!",
  });
});

// 6. Mount All Feature Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));
app.use("/api/skills", require("./routes/skillRoutes"));
app.use("/api/experiences", require("./routes/experienceRoutes"));
app.use("/api/education", require("./routes/educationRoutes"));
app.use("/api/blogs", require("./routes/blogRoutes"));
app.use("/api/messages", require("./routes/messageRoutes"));
app.use("/api/settings", require("./routes/settingRoutes"));
app.use("/api/upload", require("./routes/uploadRoutes"));

// 7. Error Handling Middlewares (MUST BE PLACED AFTER ALL ROUTES)
app.use(notFound); // ৪০৪ রাউট ক্যাচ করার জন্য
app.use(errorHandler); // সেন্ট্রাল এরর হ্যান্ডলিং করার জন্য

// 8. Server Listening Setup
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

// Unhandled Promise Rejections (যেমন DB কানেকশন হঠাৎ লস্ট হলে)
process.on("unhandledRejection", (err) => {
  console.error(`Unhandled Rejection Error: ${err.message}`);
  server.close(() => process.exit(1));
});
