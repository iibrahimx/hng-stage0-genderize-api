const express = require("express");
const cors = require("cors");

const classifyRoutes = require("./routes/classify.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "HNG Stage 0 Genderize API is running",
  });
});

app.use("/api", classifyRoutes);

module.exports = app;
