const Class = require("../models/Class");

// GET all
exports.getAll = async (req, res) => {
  const classes = await Class.find();
  res.json(classes);
};

// GET by ID
exports.getById = async (req, res) => {
  try {
    const student = await Class.findById(req.params.id);
    if (!student) return res.status(404).json({ error: "Not found" });
    res.json(student);
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};

// POST new student
exports.create = async (req, res) => {
  try {
    const student = new Class(req.body);
    const saved = await student.save();
    res.status(201).json(saved);
  } catch (err) {
    if (err.name === "ValidationError")
      return res.status(400).json({ error: err.message });
    if (err.code === 11000)
      return res.status(400).json({ error: "Email must be unique" });
    res.status(500).json({ error: "Server error" });
  }
};

// PUT (replace)
exports.update = async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PATCH (partial update)
exports.patch = async (req, res) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE
exports.remove = async (req, res) => {
  try {
    const deleted = await Class.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch {
    res.status(400).json({ error: "Invalid ID" });
  }
};
