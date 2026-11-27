const express = require("express");
const { getStudents, getStudentById, createStudent, updateStudents, deleteStudentById} = require("../controllers/studentController");

const router = express.Router();

router.get("/", getStudents);
router.get("/:id", getStudentById);
router.post("/",createStudent);
router.put("/:id",updateStudents);
router.delete("/:id", deleteStudentById);

module.exports = router;
