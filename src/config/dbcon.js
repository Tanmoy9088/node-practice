require("dotenv").config();
const mongoose = require("mongoose");

const DbConnection = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URL);
    if (!connection) {
      console.log("Database failed to connect");
    } else {
      console.log("Database connected sucessfully");
    }
  } catch (error) {
    console.log("Mongodb connection error:", error.message);
  }
};

module.exports = DbConnection;
