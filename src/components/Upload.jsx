import React, { useState } from "react";

const Upload = ({ setFileUrl, setDocumentId }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("http://localhost:7777/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setDocumentId(data.documentId);

      setFileUrl(URL.createObjectURL(file));
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];

    if (!selected) return;

    const validTypes = ["application/pdf", "audio/", "video/"];

    const isValid =
      selected.type === "application/pdf" ||
      selected.type.startsWith("audio") ||
      selected.type.startsWith("video");

    if (!isValid) {
      setError("Only PDF, audio, and video allowed");
      return;
    }

    setFile(selected);
    setError("");
  };

  return (
    <div className="upload-box">
      <h3>Upload File</h3>

      <input type="file" onChange={handleFileChange} />

      {file && (
        <p style={{ marginTop: "10px" }}>
          📁 {file.name} ({(file.size / 1024).toFixed(2)} KB)
        </p>
      )}

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Uploading..." : "Upload"}
      </button>
    </div>
  );
};

export default Upload;
