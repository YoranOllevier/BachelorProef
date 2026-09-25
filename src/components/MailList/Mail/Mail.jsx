import { useNavigate } from 'react-router';
import ImgButton from '../../General/ImgButton/ImgButton';
import useSWRMutation from 'swr/mutation';
import { deleteById, put } from '../../../api';

const Mail = ({ id, from, subject, body, sentOn, isRead, isStarred, labels = [], mutate }) => {
  const formatMailDate = (date) => {
    const mailDate = new Date(date);
    const now = new Date();

    const sameDay =
      mailDate.getFullYear() === now.getFullYear() &&
      mailDate.getMonth() === now.getMonth() &&
      mailDate.getDate() === now.getDate();

    if (sameDay) {
      return mailDate.toLocaleTimeString([], {
        hour: 'numeric',
        minute: '2-digit',
      });
    }

    const sameYear =
      mailDate.getFullYear() === now.getFullYear();

    if (sameYear) {
      return mailDate.toLocaleDateString([], {
        month: 'short',
        day: 'numeric',
      });
    }

    return mailDate.toLocaleDateString([], {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const navigate = useNavigate();

  const { trigger: deleteMail, isMutating: deleteIsMutating } =
    useSWRMutation('mails', deleteById);
  const { trigger: updateMail, isMutating: updateIsMutating } =
    useSWRMutation(`mails/${id}/self`, put);
  const { trigger: setReadMail, isMutating: setReadIsMutating } =
    useSWRMutation(`mails/read/${id}/self`, put);

  const toggleStar = async (e) => {
    e.stopPropagation();
    await updateMail({ isStarred: !isStarred });
    await mutate();
  };

  const toggleRead = async (e) => {
    e.stopPropagation();
    await setReadMail({ isRead: !isRead });
    await mutate();
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    await deleteMail(`${id}/self`);
    await mutate();
  };

  const isImportant = labels.some((l) => l.name == 'important');
  const toggleImportant = async (e) => {
    e.stopPropagation();
    var _labels = labels.map((l) => l.name);

    if (isImportant)
      await updateMail({ labels: _labels.filter((l) => l !== 'important') });
    else
      await updateMail({ labels: ['important', ..._labels] });
    await mutate();
  };

  const isSnoozed = labels.some((l) => l.name == 'snoozed');
  const toggleSnoozed = async (e) => {
    e.stopPropagation();
    var _labels = labels.map((l) => l.name);

    if (isSnoozed)
      await updateMail({ labels: _labels.filter((l) => l !== 'snoozed') });
    else
      await updateMail({ labels: ['snoozed', ..._labels] });
    await mutate();
  };

  const expand = async () => {
    await setReadMail({ isRead: true });
    navigate(`/${id}`);
  };

  return (
    <div className={`mail ${isRead ? 'read' : 'unread'}`} onClick={expand} disabled={setReadIsMutating}>
      <ImgButton svg={'/select.png'} alt={'select'} />
      <ImgButton
        svg={`/star${isStarred ? '-selected' : ''}.png`}
        alt={isStarred ? 'Starred' : 'Not Starred'}
        onClick={toggleStar} disabled={updateIsMutating} />
      <ImgButton
        svg={`/important${isImportant ? '-selected' : ''}.png`}
        alt={isImportant ? 'Mark Important' : 'Mark Unimportant'}
        onClick={toggleImportant} disabled={updateIsMutating} />
      <div className='from'>{from?.name}</div>
      <div className='preview'><span><span className='subject'>{subject}</span> - {body}</span></div>
      <div className='actions'>
        <ImgButton svg={'/delete.png'} alt={'Delete'}
          onClick={handleDelete} disabled={deleteIsMutating} />
        <ImgButton svg={`/mail-${isRead ? 'un' : ''}read.png`}
          onClick={toggleRead} disabled={setReadIsMutating} />
        <ImgButton svg={`/snoozed${isSnoozed ? '-selected' : ''}.png`}
          onClick={toggleSnoozed} disabled={updateIsMutating} />
      </div>
      <div className='date'>{formatMailDate(sentOn)}</div>
    </div>
  );
};
export default Mail;