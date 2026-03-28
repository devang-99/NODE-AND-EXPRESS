const express = require("express");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json()); // parse JSON

// ===== MongoDB Connection =====
mongoose
  .connect("mongodb://127.0.0.1:27017/school", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ===== Schema & Model =====
const classSchema = new mongoose.Schema({
  first_name: {
    type: String,
    required: [true, "First name is required"], // validation
  },
  last_name: String,
  gender: String,
  email: {
    type: String,
    required: [true, "Email is required"], // validation
    unique: true, // ensures email must be unique
  },
});

const Class = mongoose.model("Class", classSchema);

// ===== File Path =====
const filePath = path.join(__dirname, "school.classes.json");

// ===== Helper: Save All Data to File =====
async function saveToFile() {
  try {
    const allData = await Class.find();
    fs.writeFileSync(filePath, JSON.stringify(allData, null, 2));
    console.log("📂 Data also saved to school.classes.json");
  } catch (err) {
    console.error("❌ Error saving file:", err);
  }
}

// ===== Routes =====

// GET all
app.get("/api/classes", async (req, res) => {
  const classes = await Class.find();
  res.json(classes);
});

// GET by ID
app.get("/api/classes/:id", async (req, res) => {
  try {
    const data = await Class.findById(req.params.id);
    if (!data) return res.status(404).json({ error: "Not found" });
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

// POST (Add new student)
app.post("/api/classes", async (req, res) => {
  try {
    const student = new Class(req.body);
    const savedStudent = await student.save();

    await saveToFile(); // 🔥 save to file

    res.status(201).json(savedStudent);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ error: err.message });
    }
    if (err.code === 11000) {
      // duplicate key error
      return res.status(400).json({ error: "Email must be unique" });
    }
    res.status(500).json({ error: "Server error" });
  }
});

// PUT (Replace by ID)
app.put("/api/classes/:id", async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });

    await saveToFile(); // 🔥 save to file

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH (Partial update)
app.patch("/api/classes/:id", async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });

    await saveToFile(); // 🔥 save to file

    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE
app.delete("/api/classes/:id", async (req, res) => {
  try {
    const deleted = await Class.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });

    await saveToFile(); // 🔥 save to file

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

// ===== Start Server =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
