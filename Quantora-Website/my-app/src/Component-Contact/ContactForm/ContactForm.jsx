import axios from "axios";
import { useState } from 'react';
import './ContactForm.css';

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    axios.post('http://localhost:3000/api/users/contact', formData)
      .then(response => {
        alert('✅ ' + response.data.message);
        setFormData({ name: '', email: '', subject: '', message: '' });
      })
      .catch(error => {
        if (error.response && error.response.data.errors) {
          alert('❌ ' + error.response.data.errors.join('\n'));
        } else if (error.response && error.response.data.message) {
          alert('❌ ' + error.response.data.message);
        } else {
          alert('❌ Error submitting form. Please try again.');
        }
      });
  };

  return (
    <div className="contact-form-container">
      <h2>Send Us a Message</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            required
          ></textarea>
        </div>
        
        <button type="submit" className="submit-btn">
          Send Message <i className="fas fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
