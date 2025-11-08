import mongoose from "mongoose";

const connectionDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/collegeRegDB");
    console.log("MongoDB Connected")
  } catch (error) {
    console.log("Database connection failed:", error);
  }
};

export default connectionDB