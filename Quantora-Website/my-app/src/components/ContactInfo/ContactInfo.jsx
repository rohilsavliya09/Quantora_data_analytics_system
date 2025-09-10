import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import './ContactInfo.css';

const ContactInfo = () => {
  const navigate = useNavigate()
  function redirect_Contact()
  {
    navigate('/contact')
  }
  return (
    <div className="Contact_info">
      <img src="https://nanostring.com/wp-content/uploads/skysphere-extended-1120x336.jpg" alt="Milky Way Galaxy" />
      <div className="contact-overlay">
        <h2>Contact Us</h2>
        <p>Ready to transform your data into actionable insights? Our team of analytics experts is standing by to help you unlock the full potential of your business data.</p>
        <button className="contact-btn" onClick={redirect_Contact}>
          <FontAwesomeIcon icon={faEnvelope} /> Get In Touch
        </button>
      </div>
    </div>
  );
};

export default ContactInfo;