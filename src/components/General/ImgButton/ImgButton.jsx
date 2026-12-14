const ImgButton = ({ svg, alt, onClick, className = '', disabled, children }) => {
  return <button className={`imgbutton ${className}`} onClick={onClick} disabled={disabled}>
    <img className="icon" src={svg} alt={alt} />
    {children}
  </button>;
};

export default ImgButton;