const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const path = require("path");

// Import routes
const rentRoutes = require("./routes/rentRoutes");
const commentRoutes = require("./routes/commentRoutes");
const adminRoutes = require("./routes/adminRoutes");
const rentRequestRoute = require("./routes/rentRequestRoutes"); // plural ✅ matches file


const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/books", require("./routes/bookRoutes"));
app.use("/api/rents", rentRoutes);       // only once
app.use("/api/comments", commentRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/rent-requests", rentRequestRoute);


// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

// Start server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
