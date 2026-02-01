const mongoose = require("mongoose");

const connectionString = "mongodb://127.0.0.1:27017/student_db";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(connectionString);
    console.log("Connected to MongoDB successfully");
  } catch (error) {
    console.error("Database connecting to MongoDB:", error);
  }
};

module.exports = connectToDatabase;
