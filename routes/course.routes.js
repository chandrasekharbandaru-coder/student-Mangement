const express = require("express");
const router = express.Router();
//const controller = require("../controller/course.controller");
const { assignCourse, getCourses, getCourseById, updateCourseBYId, deleteCourse } = require("../controller/course.controller");

router.post("/",assignCourse);
router.get("/",getCourses);
router.get("/:id",getCourseById)
router.put("/:id",updateCourseBYId)
router.delete("/:id",deleteCourse)

module.exports = router;