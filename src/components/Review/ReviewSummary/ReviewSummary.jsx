const ReviewSummary = ({ title, correct, total }) => {
  const percentage = total
    ? Math.round((correct / total) * 100)
    : 0;

  return (<div className="review-summary">
    <h1>{title}</h1>
    <p>Here is a summary of your results.</p>

    <div className="review-score">
      <div>
        <b>{correct}/{total}</b>
        <span>Correct answers</span>
      </div>

      <div>
        <b>{percentage}%</b>
        <span>Your score</span>
      </div>
    </div>
  </div>
  );
};

export default ReviewSummary;