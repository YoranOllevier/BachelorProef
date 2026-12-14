import { useState } from 'react';

const ReviewDetails = ({ result, index }) => {
  const { mail } = result;
  const [isHidden, setIsHidden] = useState(true);

  return (
    <div className="review-result">
      <div className="review-result-header">
        <div>
          <span>Email {index + 1}</span>
          <h3>{mail?.subject}</h3>
          <p>From: {mail?.from?.name}</p>
        </div>

        <span
          className={`review-status ${result.correct ? 'correct' : 'incorrect'}`}
        >
          {result.correct ? 'Correct' : 'Incorrect'}
        </span>
      </div>

      {isHidden ? <button className='reveal-button' onClick={() => setIsHidden(false)}>Reveal</button>
        :
        <div className="review-explanation">
          <strong>Your result</strong>
          <p>{result.message}</p>
        </div>
      }
    </div>
  );
};

export default ReviewDetails;