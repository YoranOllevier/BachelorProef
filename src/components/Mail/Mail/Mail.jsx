import useSWRMutation from 'swr/mutation';
import ImgButton from '../../General/ImgButton/ImgButton';
import { useParams } from 'react-router';
import { put } from '../../../api';

const Mail = ({ from, to, subject, body, sentOn, isPhishing, isStarred, labels = [], mutate }) => {
  const { id } = useParams();

  const formatMailDate = (date) => {
    const mailDate = new Date(date);
    return mailDate.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
  };

  const { trigger: updateMail, isMutating } = useSWRMutation(`/mails/${id}/self`, put);

  const toggleStar = async (e) => {
    e.stopPropagation();
    await updateMail({ isStarred: !isStarred });
    await mutate();
  };

  const togglePhishing = async (e) => {
    e.stopPropagation();
    var _labels = labels.map((l) => l.name);
    await updateMail({ labels: ['spam', ..._labels], isPhishing: !isPhishing });
    await mutate();
  };

  const isImportant = labels.some((l) => l.name === 'important');
  const toggleImportant = async (e) => {
    e.stopPropagation();
    var _labels = labels.map((l) => l.name);

    if (isImportant)
      await updateMail({ labels: _labels.filter((l) => l !== 'important') });
    else
      await updateMail({ labels: ['important', ..._labels] });
    await mutate();
  };

  return (
    <div className="mail-body">
      <div className="mail-header">
        <h2>{subject}</h2>
        <ImgButton
          svg={`/important${isImportant ? '-selected' : ''}.png`}
          alt={isImportant ? 'Mark Important' : 'Unmark Important'}
          onClick={toggleImportant}
          className='important'
          disabled={isMutating} />
      </div>
      <div className='mail-info'>
        <div className='sender-row'>
          <div className='sender-details'>
            <h3 className='name'>{from.name}</h3>
            <div className='email'>{`<${from.email}>`}</div>
          </div>
          <div className='mail-actions'>
            {formatMailDate(sentOn)}
            <ImgButton
              svg={`/star${isStarred ? '-selected' : ''}.png`}
              alt={isStarred ? 'Starred' : 'Not Starred'}
              onClick={toggleStar}
              disabled={isMutating} />
            <ImgButton
              svg={'/reply.png'}
              alt={'Reply'}
              onClick={() => { }} />
            <ImgButton
              svg={isPhishing ? '/undo.png' : '/phishing.png'}
              alt={isPhishing ? 'Not Phishing' : 'Phishing'}
              onClick={togglePhishing}
              disabled={isMutating} />
          </div>
        </div>
        <div className='recipients'>{to.map((a) => <div>{a.name}</div>)}</div>
      </div>
      <div className='mail-content'>
        {body}
      </div>
    </div>
  );
};

export default Mail;