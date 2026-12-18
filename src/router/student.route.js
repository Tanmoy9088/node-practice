const express = require("express");
const studentController = require("../controller/student.controller");
const Router = express.Router();

// Router.get("/", studentController.getStudent);
// Router.get("/about", studentController.getabout);
// Router.get("/products", studentController.getProduct);

Router.post("/create/student", studentController.createStudent);
Router.get("/get/student", studentController.getStudent);

module.exports = Router;
