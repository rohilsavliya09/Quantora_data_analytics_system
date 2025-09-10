import ContactForm from '../../Component-Contact/ContactForm/ContactForm';
import ContactInfo from '../../Component-Contact/ContactInfo/ContactInfo';
import LocationMap from '../../Component-Contact/LocationMap/LocationMap';
import TeamMembers from '../../Component-Contact/TeamMembers/TeamMembers';
import './ContactPage.css';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="contact-hero">
        <h1>Get In Touch</h1>
        <p>We'd love to hear from you. Reach out for inquiries, partnerships, or just to say hello.</p>
      </div>
      
      <div className="contact-container">
        <div className="contact-left">
          <ContactForm />
          <TeamMembers />
        </div>
        
        <div className="contact-right">
          <ContactInfo />
          <LocationMap />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;