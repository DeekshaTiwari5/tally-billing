const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const billRoutes = require('./routes/billRoutes');

const app = express();
app.use(cors());
app.use(express.json());

require("dotenv").config();
mongoose.connect(process.env.MONGO_URI);

const db = mongoose.connection;

db.on("connected", () => {
  console.log("✅ MongoDB connected successfully");
});

db.on("error", (err) => {
  console.error("❌ MongoDB connection error:", err);
});

db.on("disconnected", () => {
  console.log("⚠️ MongoDB disconnected");
});


app.use('/api/bills', billRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

