import { useNavigate } from 'react-router';
import Filter from './Filter/Filter';

const FilterList = ({ isExpanded, setIsExpanded, setFilter }) => {
  const navigate = useNavigate();

  var handleFilter = async (filter) => {
    setFilter(filter);
    navigate(`/#${filter}`);
  };

  return <div className='filterlist'>
    <Filter svg={'/inbox.png'} titel={'Inbox'} /*count={'5'}*/ onClick={() => handleFilter('inbox')} />
    <Filter svg={'/star.png'} titel={'Starred'} onClick={() => handleFilter('starred')} />
    <Filter svg={'/snoozed.png'} titel={'Snoozed'} onClick={() => handleFilter('snoozed')} />
    <Filter svg={'/sent.png'} titel={'Sent'} onClick={() => handleFilter('sent')} />
    <Filter svg={'/drafts.png'} titel={'Drafts'} onClick={() => handleFilter('drafts')} />
    <Filter svg={`/chevron-${isExpanded ? 'up' : 'down'}.png`} titel={isExpanded ? 'Less' : 'More'}
      onClick={() => setIsExpanded(!isExpanded)} />
    {isExpanded && <>
      <Filter svg={'/important.png'} titel={'Important'} onClick={() => handleFilter('important')} />
      <Filter svg={'/scheduled.png'} titel={'Scheduled'} onClick={() => handleFilter('scheduled')} />
      <Filter svg={'/all-mail.png'} titel={'All Mail'} onClick={() => handleFilter('all')} />
      <Filter svg={'/spam.png'} titel={'Spam'} onClick={() => handleFilter('spam')} />
      <Filter svg={'/delete.png'} titel={'Bin'} onClick={() => handleFilter('trash')} />
    </>}
  </div>;
};

export default FilterList;