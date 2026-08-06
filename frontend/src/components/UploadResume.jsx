import { useState } from "react";
import "../styles/UploadResume.css";

function UploadResume() {
  const [file, setFile] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  return (
    <section className="upload-section">
      <h2>Upload Your Resume</h2>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
      />

      {file && (
        <p className="file-name">
          Selected File: {file.name}
        </p>
      )}
    </section>
  );
}

export default UploadResume;