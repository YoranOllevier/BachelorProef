import { useParams } from 'react-router';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../../components/General/AsyncData/AsyncData';

const Preview = () => {
  const { scenario = 1 } = useParams();
  const { data = {}, error, isLoading } = useSWR(`scenarios/${scenario}`, getAll);

  return (<div className='preview'>
    <AsyncData loading={isLoading} error={error} >
      <h2>{data.title}</h2>
      {data.description}
    </AsyncData>
  </div>
  );
};

export default Preview;