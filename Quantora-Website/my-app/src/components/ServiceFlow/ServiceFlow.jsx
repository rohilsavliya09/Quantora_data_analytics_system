import {
  faArrowRight,
  faBrain,
  faChartBar,
  faPlug,
  faSlidersH,
  faSyncAlt,
  faUserPlus
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './ServiceFlow.css';

const ServiceFlow = () => {
  const steps = [
    {
      icon: faUserPlus,
      title: "Quick Registration",
      description: "Create your account in under 2 minutes with our streamlined onboarding process.",
      linkText: "Get started"
    },
    {
      icon: faPlug,
      title: "Seamless Integration",
      description: "Connect your data sources with our one-click API integrations.",
      linkText: "View integrations"
    },
    {
      icon: faSlidersH,
      title: "Custom Configuration",
      description: "Tailor your dashboard with our intuitive customization tools.",
      linkText: "Customize now"
    },
    {
      icon: faBrain,
      title: "Smart Analysis",
      description: "Our AI processes your data to uncover hidden patterns and trends.",
      linkText: "How it works"
    },
    {
      icon: faChartBar,
      title: "Insight Generation",
      description: "Receive actionable reports tailored to your business needs.",
      linkText: "See samples"
    },
    {
      icon: faSyncAlt,
      title: "Continuous Optimization",
      description: "Get ongoing recommendations to improve your results.",
      linkText: "Learn more"
    }
  ];

  return (
    <section className="service-flow">
      <div className="flow-header">
        <h2 className="flow-title">Our Simple Process</h2>
        <p className="flow-subtitle">Quantora's streamlined approach to data analytics in just six effortless steps</p>
      </div>
      
      <div className="flow-steps">
        {steps.map((step, index) => (
          <div className="flow-step" key={index}>
            <div className="step-icon">
              <FontAwesomeIcon icon={step.icon} />
            </div>
            <h3 className="step-title">{step.title}</h3>
            <p className="step-desc">{step.description}</p>
            <a href="#" className="step-link">
              {step.linkText} <FontAwesomeIcon icon={faArrowRight} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceFlow;