import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); // Clear any previous errors
    
    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    try {
      if (isLogin) {
        const response = await axios.post('http://localhost:5000/api/auth/login', {
          email,
          password
        });
        
        if (response.data.token) {
          localStorage.setItem('token', response.data.token);
          localStorage.setItem('email', email);
          localStorage.setItem('isAdmin', response.data.isAdmin);
          navigate('/home');
        }
      } else {
        const response = await axios.post('http://localhost:5000/api/auth/register', {
          email,
          password
        });
        if (response.status === 201) {
          setError('');
          setIsLogin(true);
          alert('Registration successful! Please login.');
        }
      }
    } catch (err) {
      console.error('Auth error:', err);
      setError(err.response?.data?.message || err.response?.data?.error || 
        (isLogin ? 'Login failed. Please try again.' : 'Registration failed. Please try again.'));
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">{isLogin ? 'Login' : 'Register'}</button>
        </form>
        <div className="toggle-form">
          <button 
            className="toggle-button" 
            onClick={() => {
              setIsLogin(!isLogin);
              setError(''); // Clear error when switching forms
            }}
          >
            {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Login; 