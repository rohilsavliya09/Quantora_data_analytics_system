import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter
} from '@fortawesome/free-brands-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './Footer.css';

const Footer = () => {
  const services = [
    "Data Cleaning",
    "Data Visualization",
    "Predictive Analytics",
    "Statistical Analysis",
    "Business Intelligence",
    "Data Mining",
    "Customer Segmentation",
    "Sentiment Analysis",
    "Risk Analysis",
    "Market Basket Analysis"
  ];

  const socialLinks = [
    {
      icon: faInstagram,
      text: " @Quantora.Visuals",
      url: "https://instagram.com/Quantora2025"
    },
    {
      icon: faFacebookF,
      text: "@QuantoraAnalytics",
      url: "https://facebook.com/Quantora2025"
    },
    {
      icon: faTwitter,
      text: "@QuantoraTrends",
      url: "https://twitter.com/Quantora2025"
    },
    {
      icon: faLinkedinIn,
      text: "@Quantora Analytics",
      url: "https://linkedin.com/company/Quantora2025"
    }
  ];

  return (
    <footer>
      <div className="upper-content">
        <div className="Logo-footer">
          <h3>Quantora</h3>
          <p>The Data Analytics System</p>
        </div>

        <div className="content-footer">
          <h3>Our Services</h3>
          <div className="service-columns">
            <div className="column">
              {services.slice(0, 5).map((service, index) => (
                <p key={index}>{service}</p>
              ))}
            </div>
            <div className="column">
              {services.slice(5).map((service, index) => (
                <p key={index}>{service}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="social-icons">
          {socialLinks.map((social, index) => (
            <a href={social.url} target="_blank" rel="noopener noreferrer" key={index}>
              <FontAwesomeIcon icon={social.icon} />
              <span>{social.text}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="vertical-line"></div>
      <span className="horizontal-line"></span>
      <div className="copyright">
        © 2025 Quantora - The Data Analytics Company. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;