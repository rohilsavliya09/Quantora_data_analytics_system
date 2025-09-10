import { faChartLine, faCogs } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useNavigate } from 'react-router-dom';
import './HeroSection.css';

const HeroSection = () => {
  const navigte = useNavigate()
  function redirect_About()
  {
    navigte("/about")
  }
  function redirect_Service()
  {
    navigte("/services")
  }

  return (
    <div className="content-img">
      <div className="content-text">
        <h1>Transform Data Into Strategic Insights</h1>
        <p>Quantora's advanced analytics platform helps businesses uncover hidden patterns, predict trends, and make data-driven decisions with confidence. Our AI-powered tools deliver actionable intelligence from your complex datasets.</p>
        
        <div className="button-group">
          <button className="btn-Ex" onClick={redirect_About}>
            <FontAwesomeIcon icon={faChartLine} /> Explore Analytics
          </button>
          <button className="btn-Ser" onClick={redirect_Service}>
            <FontAwesomeIcon icon={faCogs} /> Our Services
          </button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;