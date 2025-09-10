

import { useState, useEffect } from 'react';
import { IoClose, IoLockClosed, IoMail, IoPerson } from 'react-icons/io5';
import './login.css';

const AuthForm = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [rememberMe, setRememberMe] = useState(false);
  const [data, setdata] = useState({
    username: '',
    email: '',
    password: '',
    agreeTerms: false,
  });

  useEffect(() => {
    if (isOpen) {
      document.body.classList.add('modal-blur');
    } else {
      document.body.classList.remove('modal-blur');
    }
    return () => {
      document.body.classList.remove('modal-blur');
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setdata(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && !data.agreeTerms) {
      alert("You must agree to the terms & conditions to register.");
      return;
    }

    const endpoint = isLogin
      ? 'http://localhost:3000/api/users/login'
      : 'http://localhost:3000/api/users/register';

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
        }),
      });

      const result = await response.json();

      if (response.ok) {
        alert(result.message);
        if (!isLogin) {
          setdata({ username: '', email: '', password: '', agreeTerms: false });
          setIsLogin(true); // Switch to login after registration
        } else {
          console.log('Login successful:', result.user);
          // Redirect or update UI after login if needed
        }
      } else {
        alert(result.error || result.message);
      }
    } catch (error) {
      alert("Something went wrong!");
      console.error(error);
    }
  };

  return (
    <div className={`wrapper ${isOpen ? 'active-popup' : ''}`} onClick={e => { if (e.target.className.includes('wrapper') && onClose) onClose(); }}>
      <div className={`form-box ${isLogin ? 'login' : 'register'}`}>
        <span className="icon-close" onClick={onClose}><IoClose /></span>

        {isLogin ? (
          <div className="login">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
              <div className="input-box">
                <span className="icon"><IoMail /></span>
                <input
                  type="email"
                  name="email"
                  required
                  value={data.email}
                  onChange={handleChange}
                />
                <label>Email</label>
              </div>

              <div className="input-box">
                <span className="icon"><IoLockClosed /></span>
                <input
                  type="password"
                  name="password"
                  required
                  value={data.password}
                  onChange={handleChange}
                />
                <label>Password</label>
              </div>

              <div className="remember-forgot">
                <label>
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>
                <a href="#">Forgot Password?</a>
              </div>

              <button type="submit" className="btn">Login</button>

              <div className="login-register">
                <p>
                  Don't have an account?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsLogin(false);
                    }}
                    className="register-link"
                  >
                    Register
                  </a>
                </p>
              </div>
            </form>
          </div>
        ) : (
          <div className="register">
            <h2>Registration</h2>
            <form onSubmit={handleSubmit}>
              <div className="input-box">
                <span className="icon"><IoPerson /></span>
                <input
                  type="text"
                  name="username"
                  required
                  value={data.username}
                  onChange={handleChange}
                />
                <label>Username</label>
              </div>

              <div className="input-box">
                <span className="icon"><IoMail /></span>
                <input
                  type="email"
                  name="email"
                  required
                  value={data.email}
                  onChange={handleChange}
                />
                <label>Email</label>
              </div>

              <div className="input-box">
                <span className="icon"><IoLockClosed /></span>
                <input
                  type="password"
                  name="password"
                  required
                  value={data.password}
                  onChange={handleChange}
                />
                <label>Password</label>
              </div>

              <div className="remember-forgot">
                <label>
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    checked={data.agreeTerms}
                    onChange={handleChange}
                    required
                  />
                  I agree to the terms & conditions
                </label>
              </div>

              <button type="submit" className="btn">Register</button>

              <div className="login-register">
                <p>
                  Already have an account?{' '}
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      setIsLogin(true);
                    }}
                    className="login-link"
                  >
                    Login
                  </a>
                </p>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthForm;
