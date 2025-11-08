import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import studentRoutes from "./routes/studentRoutes.js";
import connectionDB from "./config/db.js";
import contactRoutes from "./routes/contactRoutes.js"
const app = express();

//middleware
app.use(cors());
app.use(express.json());

//Database connectionDB
connectionDB();

//routes
app.use("/api/students", studentRoutes);
app.use("/api/contact", contactRoutes)


app.get("/", (req, res) => {
  res.send("Server is running");
});
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
