import "../styles/AnalyzeButton.css";

function AnalyzeButton() {

  const handleAnalyze = () => {
    alert("Resume analysis will be added in Day 5!");
  };

  return (
    <div className="analyze-container">
      <button onClick={handleAnalyze}>
        Analyze Resume
      </button>
    </div>
  );
}

export default AnalyzeButton;