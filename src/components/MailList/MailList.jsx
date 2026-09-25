import Mail from './Mail/Mail';

const MailList = ({ mails, mutate }) => {
  return <div className="maillist">
    {mails.map((m) => <Mail mutate={mutate} {...m} />)}
  </div>;
};

export default MailList;