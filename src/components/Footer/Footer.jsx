import "./Footer.css";
import rakesh from '../../assets/rakesh.png';
import user_icon from '../../assets/user_icon.svg';

function Footer() {
  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-top-left">
            {/* <img src={rakesh} alt="" width={200} height={100}/> */}
        </div>
      </div>
      <hr/>
      <div className="footer-bottom">
        <p className="love">created with ❣️ by me</p>
      </div>
    </div>
  );
}

export default Footer;
