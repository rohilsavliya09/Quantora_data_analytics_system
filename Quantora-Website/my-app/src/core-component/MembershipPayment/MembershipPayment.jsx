import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PriceContext } from '../../context/PriceContext';
import './MembershipPayment.css';


const MembershipPayment = () => {
  const { price } = useContext(PriceContext);
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const navigate = useNavigate()

  function redirect_Home()
  {
    navigate('/')
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'number') {
      // Format card number as 'xxxx xxxx xxxx xxxx'
      const formattedValue = value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
      setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
      return;
    }

    if (name === 'expiry') {
      // Format expiry as MM/YY
      const formattedValue = value.replace(/\D/g, '').replace(/(\d{2})(?=\d)/g, '$1/');
      setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
      return;
    }

    if (name === 'cvv') {
      // Limit CVV to max 4 digits
      const formattedValue = value.replace(/\D/g, '').slice(0, 4);
      setCardDetails(prev => ({ ...prev, [name]: formattedValue }));
      return;
    }

    setCardDetails(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!cardDetails.number.replace(/\s/g, '').match(/^\d{16}$/)) {
      newErrors.number = 'Enter a valid 16-digit card number';
    }

    if (!cardDetails.expiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
      newErrors.expiry = 'Enter valid expiry date (MM/YY)';
    }

    if (!cardDetails.cvv.match(/^\d{3,4}$/)) {
      newErrors.cvv = 'Enter valid CVV (3-4 digits)';
    }

    if (!cardDetails.name.trim()) {
      newErrors.name = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePayClick = () => {
    if (!validateForm()) return;
    setShowQR(true);
  };

  const handleQRSubmit = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setPaymentStatus('success');
      setIsProcessing(false);
    }, 3000);
  };

  const handleCancel = () => {
    setShowQR(false);
    setPaymentStatus(null);
    navigate(-1)
  };

  return (
    <div className="payment-gateway">
      {!showQR ? (
        <>
          <div className="payment-header">
            <h2>Secure Payment</h2>
            <div className="secure-badge">
              <span role="img" aria-label="lock">🔒</span> Secure SSL Encryption
            </div>
          </div>

          <div className="payment-amount">
            Amount to Pay: <span className="amount">₹{price}</span>
          </div>

          <div className="payment-form">
            <div className={`form-group ${errors.number ? 'error' : ''}`}>
              <label>Card Number</label>
              <input
                type="text"
                name="number"
                value={cardDetails.number}
                onChange={handleChange}
                placeholder="1234 5678 9012 3456"
                maxLength="19"
              />
              {errors.number && <span className="error-message">{errors.number}</span>}
            </div>

            <div className="form-row">
              <div className={`form-group ${errors.expiry ? 'error' : ''}`}>
                <label>Expiry Date</label>
                <input
                  type="text"
                  name="expiry"
                  value={cardDetails.expiry}
                  onChange={handleChange}
                  placeholder="MM/YY"
                  maxLength="5"
                />
                {errors.expiry && <span className="error-message">{errors.expiry}</span>}
              </div>

              <div className={`form-group ${errors.cvv ? 'error' : ''}`}>
                <label>CVV</label>
                <input
                  type="text"
                  name="cvv"
                  value={cardDetails.cvv}
                  onChange={handleChange}
                  placeholder="123"
                  maxLength="4"
                />
                {errors.cvv && <span className="error-message">{errors.cvv}</span>}
              </div>
            </div>

            <div className={`form-group ${errors.name ? 'error' : ''}`}>
              <label>Cardholder Name</label>
              <input
                type="text"
                name="name"
                value={cardDetails.name}
                onChange={handleChange}
                placeholder="Name on card"
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="payment-actions">
              <button type="button" className="cancel-btn" onClick={handleCancel}>Cancel</button>
              <button type="button" className="pay-btn" onClick={handlePayClick}>Pay ₹{price}</button>
            </div>
          </div>

          <div className="payment-methods">
            <div className="methods-label">We accept:</div>
            <div className="method-icons">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/visa/visa-original.svg" alt="Visa" />
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mastercard/mastercard-original.svg" alt="Mastercard" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/RuPay.svg/1200px-RuPay.svg.png" alt="RuPay" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" alt="UPI" />
            </div>
          </div>
        </>
      ) : paymentStatus === 'success' ? (
        <div className="payment-success-screen">
          <div className="success-circle">
            <div className="checkmark">✓</div>
          </div>
          <h2>Payment Done!</h2>
          <p>Your payment was successful</p>
          <button className='btn-redirect' onClick={redirect_Home}>Home</button>
        </div>
      ) : (
        <div className="qr-payment-screen">
          <div className="qr-header">
            <h3>Scan QR Code to Pay</h3>
          </div>

          <div className="qr-code-container">
            <img 
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=merchant@upi&pn=Merchant&am=${price}&tn=Payment`} 
              alt="UPI QR Code" 
              className="qr-code"
            />

            {isProcessing && (
              <div className="qr-processing-overlay">
                <div className="processing-animation">
                  <div className="spinning-circle"></div>
                </div>
                <p>Processing your payment...</p>
              </div>
            )}
          </div>

          <div className="qr-amount">
            Amount: <span>₹{price}</span>
          </div>

          <div className="qr-instructions">
            <p>1. Open any UPI app on your phone</p>
            <p>2. Scan the QR code above</p>
            <p>3. Complete the payment</p>
          </div>

          <div className="qr-actions">
            <button 
              className="qr-cancel-btn"
              onClick={handleCancel}
              disabled={isProcessing}
            >
              Cancel Payment
            </button>
            <button 
              className="qr-submit-btn"
              onClick={handleQRSubmit}
              disabled={isProcessing}
            >
              I've Paid
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembershipPayment;
