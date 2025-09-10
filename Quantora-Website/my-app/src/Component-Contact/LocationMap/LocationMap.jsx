import './LocationMap.css';

const LocationMap = () => {
  return (
    <div className="location-map-container">
      <h2>Our Office Location (Near ISKCON Ahmedabad)</h2>
      <div className="map-embed">
        {/* Google Maps iframe for Sigma Corporate Tower near ISKCON */}
        <iframe
          title="Office Location Near ISKCON Ahmedabad"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.3653101837883!2d72.52977791500123!3d23.04252868491451!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e847e0a5b58ab%3A0xf4e3d0bcf5209de9!2sSigma%20Corporate%20Tower%2C%20Bodakdev%2C%20Ahmedabad%2C%20Gujarat%20380054!5e0!3m2!1sen!2sin!4v1690889999999!5m2!1sen!2sin"
          width="100%"
          height="400"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
      <button
        className="directions-btn"
        onClick={() =>
          window.open(
            "https://www.google.com/maps/dir/?api=1&destination=Sigma+Corporate+Tower,+Opposite+ISKCON+Cross+Road,+Bodakdev,+Ahmedabad+380054",
            "_blank"
          )
        }
      >
        <i className="fas fa-directions"></i> Get Directions
      </button>
    </div>
  );
};

export default LocationMap;
