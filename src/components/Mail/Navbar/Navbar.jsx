import { useNavigate, useParams } from 'react-router';
import ImgButton from '../../General/ImgButton/ImgButton';
import { deleteById, put } from '../../../api';
import useSWRMutation from 'swr/mutation';

const Navbar = ({ isDeleted, labels = [], mutate }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { trigger: deleteMail, isMutating } = useSWRMutation('/mails', deleteById);
  const { trigger: updateMail } = useSWRMutation(`/mails/${id}/self`, put);

  const handleRecover = async () => {
    await updateMail({ isDeleted: false });
    await mutate();
  };

  const handleDelete = async () => {
    await deleteMail(`${id}/self`);
    navigate(-1);
  };

  const isSpam = labels.some((l) => l.name == 'spam');
  const toggleSpam = async (e) => {
    e.stopPropagation();
    var _labels = labels.map((l) => l.name);

    if (isSpam)
      await updateMail({ labels: _labels.filter((l) => l !== 'spam') });
    else
      await updateMail({ labels: ['spam', ..._labels] });
    await mutate();
  };

  return (
    <div className='mail-navbar'>
      <ImgButton svg={'/arrow-back.png'} alt={'Back'} onClick={() => navigate(-1)} />
      <ImgButton svg={'/archive.png'} alt={'Archive'} onClick={() => { }} />
      {isSpam
        ? <button className='button' onClick={toggleSpam}>Not Spam</button>
        : <ImgButton svg={'/spam.png'} alt={'Report Spam'} onClick={toggleSpam} />
      }
      {isDeleted
        ? <ImgButton svg={'/inbox.png'} alt={'Recover'} onClick={handleRecover} />
        : <ImgButton svg={'/delete.png'} alt={'Delete'} onClick={handleDelete} disabled={isMutating} />
      }
    </div>
  );
};
export default Navbar;