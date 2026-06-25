const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// TEST API
app.get("/", (req, res) => {
  res.send("FTTH API is running 🚀");
});

// CLIENTS
app.get("/clients", (req, res) => {
  res.json([]);
});

app.post("/clients", (req, res) => {
  console.log(req.body);
  res.json({ message: "Client ajouté", data: req.body });
});

// 🔥 IMPORTANT POUR RENDER
const PORT = process.env.PORT || 3001;
app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});