import { useParams } from 'react-router';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/General/AsyncData/AsyncData';

const Review = () => {
  const { scenario = 1 } = useParams();
  const { data = {}, error, isLoading } = useSWR(`scenarios/${scenario}/review`, getAll);

  return (
    <AsyncData loading={isLoading} error={error} >
      {data.title}
    </AsyncData>

  );
};

export default Review;