import './TeamMembers.css';

const TeamMembers = () => {
  const team = [
    {
      name: "Rohil Savaliya",
      role: "Chief Data Scientist",
      email: "rohisavaliya@gmail.com"
    },
    {
      name: "Shreya Ghosle",
      role: "Customer Success Manager",
      email: "shreyaghosle@gmail.com"
    },
    {
      name: "Shiv Tarasiya",
      role: "Technical Support Lead",
      email: "shivkumar@gmail.com"
    },
    {
      name: "Maya Satasiya",
      role: "Senior Cloud Architect",
      email: "Mayasatasiya@gmail.com"
    }
  ];

  return (
    <div className="team-members-container">
      <h2>Our Contact Team</h2>
      <p>Directly reach out to our team members</p>
      
      <div className="team-grid">
        {team.map((member, index) => (
          <div key={index} className="team-card">
            <div className="team-avatar">
              {member.name.split(' ').map(n => n[0]).join('')}
            </div>
            <h3>{member.name}</h3>
            <p className="team-role">{member.role}</p>
            <a href={`mailto:${member.email}`} className="team-email">
              <i className="fas fa-envelope"></i> {member.email}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamMembers;
