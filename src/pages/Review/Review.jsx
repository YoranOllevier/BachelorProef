import { useParams } from 'react-router';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/General/AsyncData/AsyncData';
import ReviewSummary from '../../components/Review/ReviewSummary/ReviewSummary';
import ReviewDetails from '../../components/Review/ReviewDetails/ReviewDetails';

const Review = () => {
  const { scenario = 1 } = useParams();
  const { data = {}, error, isLoading } = useSWR(`scenarios/${scenario}/review`, getAll);

  return (
    <div className='review'>
      <AsyncData loading={isLoading} error={error} >
        <ReviewSummary {...data} />
        <div className='review-details'>
          {data.results?.map((result, index) => (
            <ReviewDetails
              key={result.mail?.id ?? index}
              result={result}
              index={index}
            />))
          }
        </div>
      </AsyncData>
    </div>
  );
};

export default Review;