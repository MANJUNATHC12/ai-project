console.log("🚀 Server file is running...");
const express = require("express");
const multer = require("multer");
const axios = require("axios");
const FormData = require("form-data");
const cors = require("cors");

const app = express();
app.use(cors());

const upload = multer();

// API to handle file upload
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).send("No file uploaded");
    }

    // Send file to Python
    const formData = new FormData();
    formData.append("file", req.file.buffer, req.file.originalname);

    const response = await axios.post(
      "http://localhost:5000/analyze",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    res.send(response.data);
  } catch (error) {
  console.error("❌ FULL ERROR:", error.response?.data || error.message);
  res.status(500).send(error.response?.data || "Error processing resume");
}
});

app.listen(4000, () => {
  console.log("Node backend running on http://localhost:4000");
});