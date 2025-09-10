import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import './ContactInfo.css';

const ContactInfo = () => {
  return (
    <div className="contact-info-container">
      <h2>Contact Information</h2>
      
      <div className="info-item">
        <div className="info-icon">
          <FaMapMarkerAlt />
        </div>
        <div className="info-content">
          <h3>Our Office</h3>
          <p>4th Floor, Sigma Corporate Tower,</p>
          <p>Opp. ISKCON Cross Road, SG Highway,</p>
          <p>Bodakdev, Ahmedabad – 380054, Gujarat, India</p>
        </div>
      </div>
      
      <div className="info-item">
        <div className="info-icon">
          <FaPhoneAlt />
        </div>
        <div className="info-content">
          <h3>Phone</h3>
          <p>+91 9428193964</p>
        </div>
      </div>
      
      <div className="info-item">
        <div className="info-icon">
          <FaEnvelope />
        </div>
        <div className="info-content">
          <h3>Email</h3>
          <p>Quantora45@gmail.com</p>
        </div>
      </div>
      
      <div className="info-item">
        <div className="info-icon">
          <FaClock />
        </div>
        <div className="info-content">
          <h3>Working Hours</h3>
          <p>Monday - Friday: 9AM - 6PM</p>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
