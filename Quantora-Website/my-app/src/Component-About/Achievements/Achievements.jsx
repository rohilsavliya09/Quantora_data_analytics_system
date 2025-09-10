import './Achievements.css';

function Achievements(){
  return (
    <div className="achievements-card">
      <div className="achievements-icon">
        <i className="fas fa-trophy"></i>
      </div>
      <h2>Our Achievements</h2>
      <div className="stats">
        <div className="stat">
          <h3>250+</h3>
          <p>Enterprise Clients</p>
        </div>
        <div className="stat">
          <h3>97%</h3>
          <p>Client Retention</p>
        </div>
      </div>
    </div>
  );
};

export default Achievements;