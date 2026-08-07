import "../styles/JobDescription.css";

function JobDescription() {
  return (
    <section className="job-description">
      <h2>Job Description</h2>

      <textarea
        placeholder="Paste the job description here..."
      ></textarea>
    </section>
  );
}

export default JobDescription;