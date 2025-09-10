import { library } from '@fortawesome/fontawesome-svg-core';
import {
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faTwitter
} from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faArrowUp,
  faBars,
  faBrain, faChartBar,
  faChartLine,
  faCheckCircle, faChevronRight,
  faCogs,
  faEnvelope,
  faEye,
  faIdCardAlt,
  faPlug, faSlidersH,
  faStar,
  faSyncAlt,
  faUser,
  faUserPlus,
  faUsers
} from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import { createRoot } from 'react-dom/client'; // ✅ This is new
import App from './App';
import reportWebVitals from './reportWebVitals';

library.add(
  faBars, faIdCardAlt, faUser, faChartLine, faCogs,
  faCheckCircle, faChevronRight, faEnvelope, faUserPlus,
  faPlug, faSlidersH, faBrain, faChartBar, faSyncAlt,
  faArrowRight, faEye, faUsers, faStar, faArrowUp,
  faInstagram, faFacebookF, faTwitter, faLinkedinIn
);

// ✅ New way to render in React 18+
const container = document.getElementById('root');
const root = createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();
