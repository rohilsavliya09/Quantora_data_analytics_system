import React, { useState, useRef } from "react";
import './Services.css'; // We'll create this CSS file

export default function Services() {
  const [showIframe, setShowIframe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const iframeRef = useRef(null);

  const toggleIframe = () => {
    if (!showIframe) {
      setIsLoading(true);
      // Simulate loading delay for better UX
      setTimeout(() => {
        setShowIframe(true);
        setIsLoading(false);
      }, 800);
    } else {
      setShowIframe(false);
    }
  };

  // Fullscreen function
  const goFullScreen = () => {
    if (iframeRef.current) {
      if (iframeRef.current.requestFullscreen) {
        iframeRef.current.requestFullscreen();
      } else if (iframeRef.current.webkitRequestFullscreen) {
        iframeRef.current.webkitRequestFullscreen();
      } else if (iframeRef.current.mozRequestFullScreen) {
        iframeRef.current.mozRequestFullScreen();
      } else if (iframeRef.current.msRequestFullscreen) {
        iframeRef.current.msRequestFullscreen();
      }
    }
  };

  return (
    <div className="services-container">
      <div className="services-header">
        <h2 className="services-title">Our Advanced Data Services</h2>
        <p className="services-subtitle">
          Access powerful data analysis tools directly in your browser
        </p>
      </div>

      <button
        onClick={toggleIframe}
        className={`toggle-button ${showIframe ? 'active' : ''}`}
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="loading-spinner"></span>
        ) : showIframe ? (
          <>
            <span className="icon">✕</span> Close Analysis Tool
          </>
        ) : (
          <>
            <span className="icon">📊</span> Launch Data Analysis App
          </>
        )}
      </button>

      {showIframe && (
        <div className="iframe-container">
          <iframe
            ref={iframeRef}
            src="http://localhost:3001"
            className="analysis-iframe"
            title="Data Analysis Service"
            onLoad={() => setIsLoading(false)}
          />
          <div className="iframe-overlay">
            <p>Interactive Data Analysis Environment</p>
            <div className="iframe-controls">
              <button 
                className="refresh-button"
                onClick={() => window.location.reload()}
              >
                ↻ Refresh
              </button>
              <button 
                className="fullscreen-button"
                onClick={goFullScreen}
              >
                ⛶ Fullscreen
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🔍</div>
          <h3>Data Exploration</h3>
          <p>Explore and visualize your datasets with interactive tools</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📈</div>
          <h3>Advanced Analytics</h3>
          <p>Run statistical models and machine learning algorithms</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🔄</div>
          <h3>Real-time Processing</h3>
          <p>Get instant results with our optimized processing engine</p>
        </div>
      </div>
    </div>
  );
}
