

import { useContext } from 'react';
import { IoClose } from 'react-icons/io5';
import { useNavigate } from 'react-router-dom';
import { PriceContext } from '../../../src/context/PriceContext';
import './MembershipCards.css';

const MembershipCards = ({ onClose, disc = 0 }) => {
  const { setPrice } = useContext(PriceContext);
  const navigate = useNavigate();

  // Calculate discounted prices
  const bronze = Math.round(499 * (1 - disc));
  const silver = Math.round(999 * (1 - disc));
  const gold = Math.round(1999 * (1 - disc));

  function checker(e) {
    const { name } = e.target;

    if (name === 'bronze') {
      setPrice(bronze);
    } else if (name === 'silver') {
      setPrice(silver);
    } else if (name === 'gold') {
      setPrice(gold);
    }
    navigate('/payment');
    if (onClose) onClose();
  }

  return (
    <div className="membership-modal-overlay" onClick={e => { if (e.target.className === 'membership-modal-overlay' && onClose) onClose(); }}>
      <div className="membership-cards-container">
        {onClose && (
          <button className="close-all-btn" onClick={onClose}>
            <IoClose />
          </button>
        )}
        <button className="close-all-btn" onClick={() => navigate('/')}>
          <IoClose />
        </button>

        <div className="card bronze">
          <h2>Bronze</h2>
          <div className="value-tag">BASIC PLAN</div>
          <ul>
            <li>data Cleaning</li>
            <li>handle missing value</li>
            <li>fill missing value using mean</li>
            <li>data type covetor</li>
            <li>Community Forum Access</li>
          </ul>
          <div className="price">₹{bronze} <span>/month</span></div>
          <button className="btn" onClick={checker} name="bronze">Get Started</button>
        </div>

        <div className="card silver">
          <h2>Silver</h2>
          <div className="value-tag">STANDARD</div>
          <ul>
            <li>data cleaning</li>
            <li>handle missing value</li>
            <li>fill missing value using mean</li>
            <li>data type covetor</li>
            <li>save csv on your model</li>
          </ul>
          <div className="price">₹{silver} <span>/month</span></div>
          <button className="btn" onClick={checker} name="silver">Upgrade Now</button>
        </div>

        <div className="card gold">
          <h2>Gold</h2>
          <div className="popular-tag">PREMIUM</div>
          <div className="price">₹{gold} <span>/month</span></div>
          <ul>
            <li>data cleaning</li>
            <li>handle missing value</li>
            <li>fill missing value using mean</li>
            <li>data type covetor</li>
            <li>download csv </li>
            <li>24/7 support</li>
          </ul>
          <button className="btn" onClick={checker} name="gold">Get Premium</button>
        </div>
      </div>
    </div>
  );
};

export default MembershipCards;
