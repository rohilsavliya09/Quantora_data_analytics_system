import Achievements from '../../Component-About/Achievements/Achievements';
import Mission from '../../Component-About/Mission/Mission';
import Team from '../../Component-About/Team/Team';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Quantora Analytics</h1>
        <p>Transforming data into decisions since 2015</p>
      </div>
      
      <div className="about-components">
        <Mission />
        <Team />
        <Achievements />
      </div>
    </div>
  );
};

export default About;