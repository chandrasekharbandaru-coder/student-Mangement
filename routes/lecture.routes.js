const express = require("express");
const router = express.Router();
const { addLecture, getLectures, getLectureById, deleteLecture, updateLectureById } = require("../controller/lecture.controller");

// Create a lecture
router.post("/",addLecture);

// Get all lectures
router.get("/",getLectures);

router.put("/:id",updateLectureById)
router.delete("/:id",deleteLecture)
router.get("/:id",getLectureById)

module.exports = router;