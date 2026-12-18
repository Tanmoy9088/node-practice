const express = require("express");
const studentController = require("../controller/student.controller");
const Router = express.Router();

// Router.get("/", studentController.getStudent);
// Router.get("/about", studentController.getabout);
// Router.get("/products", studentController.getProduct);

Router.post("/create/student", studentController.createStudent);
Router.get("/get/student", studentController.getStudent);
Router.get("/get/student-active", studentController.getStudentActive);
Router.put("/update/student/:id/", studentController.updateStudentById);
Router.put(
  "/update/student-toggle-active/:id/",
  studentController.toggleActive,
);
Router.put("/softDelete/student/:id/", studentController.softDeleteStudentById);
Router.get("/search/student/:query", studentController.searchStudentByName);

module.exports = Router;
