import express from "express";
import Student from "../models/Student.js";

const router = express.Router();

// POST  Add Student
router.post("/", async (req, res) => {
  try {
    const { name, email, course, phone, address } = req.body;

    if (!name || !email || !course || !phone || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Student.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already Registered" });
      
    }

    const newStudent = new Student({
      name,
      email,
      course,
      phone,
      address,
      createdAt: new Date(),
    });

    await newStudent.save();
    res.status(201).json({ message: "Student registered successfully" });
  } catch (error) {
    console.error("Error:", error.message);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET Fetch All Students
router.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    console.error("Fetch error:", error.message);
    res.status(500).json({ message: "Failed to fetch students" });
  }
});

export default router;
