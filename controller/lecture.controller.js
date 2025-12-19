// const Lecture = require("../models/Lecture");

const Lecture = require("../model/lecture");

exports.addLecture = async (req, res) => {
  console.log("Started adding lectures")
  const lecture = await Lecture.create(req.body);
  console.log("Added lectures");
  res.status(201).json(lecture);
};

exports.getLectures = async (req, res) => {
  const lectures = await Lecture.find().populate("course");
  res.json(lectures);
};

exports.getLectureById = async (req, res) => {
  try {
    const lecture = await Lecture.findById(req.params.id).populate("course");

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    res.status(200).json(lecture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

/**
 * UPDATE Lecture by ID
 */
exports.updateLectureById = async (req, res) => {
  try {
    const lecture = await Lecture.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    res.status(200).json(lecture);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

/**
 * DELETE Lecture by ID
 */
exports.deleteLecture = async (req, res) => {
  try {
    const lecture = await Lecture.findByIdAndDelete(req.params.id);

    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    res.status(200).json({ message: "Lecture deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};