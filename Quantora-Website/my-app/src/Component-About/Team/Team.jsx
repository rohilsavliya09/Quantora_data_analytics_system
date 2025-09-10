import './Team.css';

const Team = () => {
  return (
    <div className="team-card">
      <div className="team-icon">
        <i className="fas fa-users"></i>
      </div>
      <h2>Our Team</h2>
      <p>50+ data scientists, engineers and business analysts working together to deliver cutting-edge analytics solutions.</p>
      <button className="team-btn">
        Meet the Team <i className="fas fa-arrow-right"></i>
      </button>
    </div>
  );
};

export default Team;