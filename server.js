const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// 🔥 ROOT TEST
app.get("/", (req, res) => {
  res.send("FTTH API is running 🚀");
});

// 📍 CLIENTS
app.get("/clients", (req, res) => {
  res.json([]);
});

app.post("/clients", (req, res) => {
  res.json({ message: "Client ajouté", data: req.body });
});

// 🚀 RENDER PORT
const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0");