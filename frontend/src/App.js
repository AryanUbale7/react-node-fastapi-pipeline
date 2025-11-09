import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [response, setResponse] = useState("");
  const [originalImage, setOriginalImage] = useState("");
  const [processedImage, setProcessedImage] = useState("");

  const handleUpload = async () => {
    if (!file) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setResponse(res.data.message);

      // Set image URLs for preview
      setOriginalImage(URL.createObjectURL(file));
      setProcessedImage(`http://127.0.0.1:8000/uploads/${res.data.processed_file}`);
    } catch (err) {
      console.error(err);
      setResponse(" Error uploading image");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React ⟷ Node ⟷ FastAPI Image Processor</h1>

      <div style={{ margin: "20px" }}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button onClick={handleUpload}>Upload</button>
      </div>

      <p>{response}</p>

      {originalImage && processedImage && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "50px",
            marginTop: "30px",
          }}
        >
          <div>
            <h3>Original Image:</h3>
            <img
              src={originalImage}
              alt="Original"
              style={{ width: "300px", borderRadius: "10px", boxShadow: "0px 0px 10px #888" }}
            />
          </div>

          <div>
            <h3>Grayscale Image:</h3>
            <img
              src={processedImage}
              alt="Processed"
              style={{ width: "300px", borderRadius: "10px", boxShadow: "0px 0px 10px #888" }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
