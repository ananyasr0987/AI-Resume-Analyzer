import { useState } from "react";
import "../styles/JobDescription.css";

function JobDescription() {
  const [jobDescription, setJobDescription] = useState("");

  return (
    <section className="job-section">
      <h2>Paste Job Description</h2>

      <textarea
        placeholder="Paste the job description here..."
        rows="10"
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <p>Characters: {jobDescription.length}</p>
    </section>
  );
}

export default JobDescription;