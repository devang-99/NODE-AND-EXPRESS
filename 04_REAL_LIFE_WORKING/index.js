const express = require("express");
const connectDB = require("./config/db");
const classRoutes = require("./routes/classRoutes");
const logger = require("./middlewares/logger");

const app = express();
app.use(express.json());
app.use(logger); // log each request

// Routes
app.use("/api/classes", classRoutes);

// Connect DB and Start Server
connectDB();
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
