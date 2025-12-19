const express = require("express");
const connectDB = require("./config/db");
connectDB();
const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/api/students", require("./routes/student.routes"));
app.use("/api/courses", require("./routes/course.routes"));
app.use("/api/lectures", require("./routes/lecture.routes"));

// Test route
app.get("/demo", (req, res) => {
  res.send("Welcome to database");
});

// Server
app.listen(3000, () => {
  console.log("Server running on port 3000");
});
