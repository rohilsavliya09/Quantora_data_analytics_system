import { useState } from 'react';
import { Route, BrowserRouter as Router, Routes, useLocation } from 'react-router-dom';

import Footer from './components/Footer/Footer';
import Header from './components/Header/Header';
import { PriceProvider } from './context/PriceContext';
import CouponPopup from './core-component/CouponPopup/CouponPopup';
import AuthForm from './core-component/login/login';
import MembershipCards from './core-component/MembershipCards/MembershipCards';
import MembershipPayment from './core-component/MembershipPayment/MembershipPayment';
import AboutPage from './pages/About/AboutPage';
import ContactPage from './pages/Contact/ContactPage';
import HomePage from './pages/Home/HomePage';
import ServicesPage from './pages/Service/ServicesPage';


function LayoutWrapper({ children, showMembership, setShowMembership, showLogin, setShowLogin }) {
  const [disc, setDisc] = useState(0);
  const location = useLocation();
  const isPaymentPage = location.pathname === '/payment';
  const isMembershipPage = location.pathname === '/membership';

  if (isPaymentPage || isMembershipPage) {
    return <>{children}</>;
  }

  function onHandlePopup(value) {
    setDisc(value);
  }

  return (
    <>
      <CouponPopup discountCallback={onHandlePopup} />
      <Header
        onAccountClick={() => setShowMembership(true)}
        onLoginClick={() => setShowLogin(true)}
      />
      {showMembership && <MembershipCards onClose={() => setShowMembership(false)} disc={disc} />}
      {showLogin && <AuthForm isOpen={showLogin} onClose={() => setShowLogin(false)} />}
      {children}
      <Footer />
    </>
  );
}

function App() {
  const [showMembership, setShowMembership] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <PriceProvider>
      <Router>
        <LayoutWrapper
          showMembership={showMembership}
          setShowMembership={setShowMembership}
          showLogin={showLogin}
          setShowLogin={setShowLogin}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/payment" element={<MembershipPayment />} />
            <Route path="/membership" element={<MembershipCards />} />
            {/* <Route path="/Service" element={<Service />} /> */}
            {/* <Route path="/final-preview/:fileId" element={<FinalPreview />} /> */}
          </Routes>
        </LayoutWrapper>
      </Router>
    </PriceProvider>
  );
}

export default App;
