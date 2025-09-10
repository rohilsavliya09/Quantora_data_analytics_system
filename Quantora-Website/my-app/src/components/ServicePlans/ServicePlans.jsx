import { faCheckCircle, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import './ServicePlans.css';
import img1 from './img1.webp';
const ServicePlans = () => {
  const navigate = useNavigate()
  function redirect_plans()
  {
    navigate('/membership')
  }
  return (
    <div className="service-plans">
      <div className="plan-content">
        <h2>Our Strategic Plans</h2>
        <p className="plan-intro">We offer Bronze, Silver, and Gold membership tiers designed to scale with your business growth.</p>
        
        <div className="plan-features">
          <p><FontAwesomeIcon icon={faCheckCircle} /> All plans include seamless API integration</p>
          <p><FontAwesomeIcon icon={faCheckCircle} /> Enterprise-grade security protocols</p>
          <p><FontAwesomeIcon icon={faCheckCircle} /> 24/7 priority support</p>
          <p><FontAwesomeIcon icon={faCheckCircle} /> Competitive transaction rates</p>
        </div>
        
        <p className="plan-upgrade">Upgrade to unlock advanced analytics, higher processing limits, and premium features.</p>
        
        <button className="plan-button" onClick={redirect_plans}>
          Compare Plans <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
      
      <div className="plan-images">
        <div className="plan-image-container">
          <img src={img1} alt="Analytics Dashboard Preview" />
        </div>  
      </div>
    </div>
  );
};

export default ServicePlans;