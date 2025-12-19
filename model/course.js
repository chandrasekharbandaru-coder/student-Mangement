const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    marks: { type: Number, required: true },
    grade: { type: String },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" }
  },
  { timestamps: true }
);

const Course= mongoose.model("Course", courseSchema);
module.exports = Course