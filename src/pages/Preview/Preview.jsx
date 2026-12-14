import { useParams } from 'react-router';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/General/AsyncData/AsyncData';

const Preview = () => {
  const { scenario = 1 } = useParams();
  const { data = {}, error, isLoading } = useSWR(`scenarios/${scenario}`, getAll);

  return (
    <AsyncData loading={isLoading} error={error} >
      {data.title}
      {data.description}
    </AsyncData>

  );
};

export default Preview;