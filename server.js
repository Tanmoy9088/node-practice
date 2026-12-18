require("dotenv").config();
const express = require("express");
const ejs = require("ejs");
const DbConnection = require("./src/config/dbcon");
const studentRoute = require("./src/router/student.route");
const app = express();

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

DbConnection();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.json());

app.use("/api", studentRoute);

const Port = process.env.PORT;

app.listen(Port, () => {
  console.log(`server is running`);
});
