const express = require("express");
const cors = require("cors");
const multer = require("multer");
const axios = require("axios");
const fs = require("fs");
const FormData = require("form-data");

const app = express();
app.use(cors());
app.use(express.json());

// Configure multer for file uploads
const upload = multer({ dest: "uploads/" });

// Health check
app.get("/ping-python", async (req, res) => {
  try {
    const response = await axios.get("http://127.0.0.1:8000/health");
    res.json({ python_status: response.data });
  } catch (error) {
    res.status(500).json({ error: "Python backend not reachable" });
  }
});

// Upload route (fixed version)
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Create form data manually
    const form = new FormData();
    form.append("file", fs.createReadStream(file.path), file.originalname);

    // Send to FastAPI
    const response = await axios.post("http://127.0.0.1:8000/upload-image", form, {
      headers: {
        ...form.getHeaders(),
      },
    });

    res.json(response.data);
  } catch (error) {
    console.error("Error uploading to Python:", error.message);
    res.status(500).json({ error: "Error uploading image to FastAPI" });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(` Node server running on port ${PORT}`);
});
