// const Course = require("../models/Course");
// const Student = require("../models/Student");

const Course = require("../model/course");
const Student = require("../model/student");

const calculateGrade = (marks) => {
  if (marks >= 90) return "A";
  if (marks >= 75) return "B";
  if (marks >= 60) return "C";
  return "D";
};

exports.assignCourse = async (req, res) => {
  const { title, marks, studentId } = req.body;

  const grade = calculateGrade(marks);
  const course = await Course.create({ title, marks, grade, student: studentId });

  await Student.findByIdAndUpdate(studentId, {
    $push: { courses: course._id }
  });

  res.status(201).json(course);
};

exports.getCourses = async (req, res) => {
  const courses = await Course.find().populate("student");
  res.json(courses);
};

exports.getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate("student");

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


exports.updateCourseBYId = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json(course);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};


exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
