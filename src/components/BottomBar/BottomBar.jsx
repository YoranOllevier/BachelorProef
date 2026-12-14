import { Route, useLocation, useNavigate } from 'react-router';
import ImgButton from '../General/ImgButton/ImgButton';
import { getAll } from '../../api';
import useSWR from 'swr';
import AsyncData from '../General/AsyncData/AsyncData';
import { useEffect } from 'react';

const Bottombar = () => {

  const { data: scenarios = [] } = useSWR('scenarios', getAll);
  useEffect(() => {
    if (scenarios.length > 0) {
      sessionStorage.setItem('scenarioId', scenarios[0].id);
      sessionStorage.setItem('scenarioCnt', scenarios.length);
    }
  }, [scenarios]);

  var path = useLocation();
  const id = sessionStorage.getItem('scenarioId');
  const cnt = sessionStorage.getItem('scenarioCnt');
  const { data = {}, isLoading } = useSWR(`scenarios/${id}`, getAll);

  const navigate = useNavigate();

  const PAGES = ['/preview', '/', '/review'];

  const handleNavigatePrev = async () => {
    if (path.pathname === '/preview' && id > 1)
      localStorage.setItem('scenarioId', id - 1);

    navigate(PAGES[(PAGES.indexOf(path.pathname) + 2) % 3]);
  };

  const handleNavigateNext = async () => {
    if (path.pathname === '/review' && id < cnt)
      localStorage.setItem('scenarioId', id + 1);

    navigate(PAGES[(PAGES.indexOf(path.pathname) + 1) % 3]);
  };

  return <div className='bottombar'>
    <div className='left' >
      <ImgButton svg={'/arrow-back.png'} alt="Preview" onClick={handleNavigatePrev}
        disabled={path.pathname === '/preview' && id <= 1} />
    </div>
    <div className='middle'>
      <AsyncData loading={isLoading}>
        <div><h2>{data?.title}</h2></div>
      </AsyncData>
    </div>
    <div className='right'>
      <ImgButton svg={'/arrow-next.png'} alt="Review" onClick={handleNavigateNext}
        disabled={path.pathname === '/review' && id >= cnt} />
    </div>
  </div >;
};

export default Bottombar;