import { useNavigate } from 'react-router-dom';
import './ServicePage.css';
import Serviceform from '../../Component-Service/Service-form/Service-form';
import Services from '../../Component-Service/Services/Services';

function ServicesPage() {

  return (
    <>
    <div className="services-page">
      {/* Hero Image Section */}
      <div className="about-hero">
        <h1>Welcome to Quantora Analytics Service</h1>
        </div>
    </div>
          <Services></Services>
          <Serviceform></Serviceform>
    </>
  );
}

export default ServicesPage;