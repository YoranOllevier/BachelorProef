import MailList from '../../components/MailList/MailList';
import AsyncData from '../../components/General/AsyncData/AsyncData';
import { getAll } from '../../api';
import useSWR from 'swr';
import { useFilter } from '../../contexts/FilterContext';
import { useParams } from 'react-router';

const Mailbox = () => {
  const { scenario = 1 } = useParams();
  const { filter } = useFilter();

  var url = 'inbox';
  var filters = {};

  switch (filter) {
    case 'inbox':
      url = 'inbox';
      filters = { IsDeleted: false, Exclude: ['spam'] };
      break;
    case 'all':
      url = 'all';
      filters = { IsDeleted: false, Exclude: ['spam'] };
      break;
    case 'sent':
      url = 'outbox';
      filters = { IsDeleted: false };
      break;
    case 'starred':
      url = 'all';
      filters = { IsDeleted: false, IsStarred: true, Exclude: ['spam'] };
      break;
    case 'snoozed':
      url = 'all';
      filters = { IsDeleted: false, Include: ['snoozed'], Exclude: ['spam'] };
      break;
    case 'important':
      filters = { IsDeleted: false, Include: ['Important'], Exclude: ['spam'] };
      break;
    case 'drafts':
      url = 'outbox';
      filters = { IsDeleted: false, IsSent: false };
      break;
    case 'scheduled':
      url = 'outbox';
      filters = { IsDeleted: false, IsSent: false };
      break;
    case 'trash':
      url = 'all';
      filters = { IsDeleted: true, Exclude: ['spam'] };
      break;
    case 'spam':
      url = 'all';
      filters = { Include: ['spam'] };
      break;
  }

  const { data = {}, error, isLoading, mutate } = useSWR([url, filters],
    ([url, filters]) => getAll(`scenario/${scenario}/mails/${url}`, filters),
  );

  return (
    <AsyncData loading={isLoading} error={error} >
      <MailList mails={data.mails} mutate={mutate} />
    </AsyncData>
  );
};

export default Mailbox;