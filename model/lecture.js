const mongoose = require("mongoose");
const lectureSchema = new mongoose.Schema(
  {
    topic: { type: String, required: true },
    course: { type: mongoose.Schema.Types.ObjectId, ref: "Course" ,required:true}
  },
  { timestamps: true }
);
const Lecture = mongoose.model("Lecture", lectureSchema);
module.exports = Lecture