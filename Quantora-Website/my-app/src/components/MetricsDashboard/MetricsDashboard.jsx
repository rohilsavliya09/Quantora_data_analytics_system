import {
  faArrowUp,
  faChartLine,
  faEye,
  faStar,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './MetricsDashboard.css';

import { useEffect } from 'react';

const MetricsDashboard = () => {
  useEffect(() => {
    // Enhanced counter animation with delays
    function animateCounter(elementId, targetNumber, duration = 2000, delay = 0) {
      setTimeout(() => {
        const element = document.getElementById(elementId);
        const startNumber = 0;
        const increment = targetNumber / (duration / 16);
        let currentNumber = startNumber;
        
        const timer = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= targetNumber) {
            clearInterval(timer);
            currentNumber = targetNumber;
          }
          element.textContent = Math.floor(currentNumber).toLocaleString();
        }, 16);
      }, delay);
    }
    
    // Animate satisfaction meter
    function animateMeter() {
      document.querySelector('.satisfaction-fill').style.width = '94%';
    }
    
    // Start animations when section is visible
    function startAnimations() {
      animateCounter('views-counter', 15680, 2000, 200);
      animateCounter('users-counter', 9320, 2000, 400);
      animateCounter('reviews-counter', 8740, 2000, 600);
      animateCounter('reports-counter', 42350, 2000, 800);
      animateMeter();
    }
    
    // Intersection Observer with threshold
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          startAnimations();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    
    observer.observe(document.querySelector('.metrics-dashboard'));
    
    return () => observer.disconnect();
  }, []);

  const metrics = [
    {
      icon: faEye,
      value: "0",
      id: "views-counter",
      label: "Total Platform Views",
      trend: "12% from last month"
    },
    {
      icon: faUsers,
      value: "0",
      id: "users-counter",
      label: "Active Businesses",
      trend: "24% from last quarter"
    },
    {
      icon: faStar,
      value: "0",
      id: "reviews-counter",
      label: "5-Star Reviews",
      hasMeter: true,
      satisfaction: "94%"
    },
    {
      icon: faChartLine,
      value: "0",
      id: "reports-counter",
      label: "Reports Generated",
      trend: "18% from last year"
    }
  ];

  return (
    <section className="metrics-dashboard">
      <div className="dashboard-header">
        <h2 className="dashboard-title">Quantora in Numbers</h2>
        <p className="dashboard-subtitle">Real-time metrics showcasing our platform's impact and customer satisfaction</p>
      </div>
      
      <div className="metrics-grid">
        {metrics.map((metric, index) => (
          <div className="metric-card" key={index}>
            <div className="metric-icon">
              <FontAwesomeIcon icon={metric.icon} />
            </div>
            <div className="metric-value" id={metric.id}>{metric.value}</div>
            <div className="metric-label">{metric.label}</div>
            
            {metric.hasMeter ? (
              <>
                <div className="satisfaction-meter">
                  <div className="satisfaction-fill"></div>
                </div>
                <div className="satisfaction-label">
                  <span>{metric.satisfaction}</span> Customer Satisfaction Rate
                </div>
              </>
            ) : (
              <div className="metric-trend">
                <FontAwesomeIcon icon={faArrowUp} /> {metric.trend}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default MetricsDashboard;