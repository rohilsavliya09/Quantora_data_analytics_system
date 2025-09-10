

import { useEffect, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import './CouponPopup.css';

const CouponPopup = ({ discountCallback }) => {
  const [showPopup, setShowPopup] = useState(false);
  const discountPercent = 30;  // 30% discount

  useEffect(() => {
    const popupData = JSON.parse(localStorage.getItem('couponPopupData')) || {};
    const lastShownDate = new Date(popupData.lastShown || 0);
    const now = new Date();
    const daysSinceLastShow = (now - lastShownDate) / (24); // ms to days

    if (daysSinceLastShow > 30 || !popupData.shown) {
      const timer = setTimeout(() => {
        setShowPopup(true);
        localStorage.setItem('couponPopupData', JSON.stringify({
          shown: true,
          lastShown: now.toISOString()
        }));
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  const closePopup = () => {
    if (typeof discountCallback === 'function') {
      discountCallback(discountPercent / 100);  // Send as decimal 0.3
    }
    setShowPopup(false);
  };

  if (!showPopup) return null;

  return (
    <div className="coupon-popup-overlay">
      <div className="coupon-popup-container">
        <div className="coupon-image-section">
          <div className="coupon-badge">SPECIAL OFFER</div>
          <div className="coupon-product-display"></div>
        </div>

        <div className="coupon-content-section">
          <button className="coupon-close-btn" onClick={closePopup}>
            <IoClose />
          </button>

          <h2 className="coupon-title">
            <span className="coupon-highlight">Exclusive</span> Discount
          </h2>

          <p className="coupon-description">
            Get <strong>{discountPercent}% OFF</strong> on your next purchase
          </p>

          <div className="coupon-code-container">
            <div className="coupon-code">EXP45ROHLIP43</div>
          </div>

          <p className="coupon-validity">Valid until: <span>25 August 2025</span></p>

          <button className="coupon-cta-btn" onClick={closePopup}>
            Claim Offer →
          </button>
        </div>
      </div>
    </div>
  );
};

export default CouponPopup;
