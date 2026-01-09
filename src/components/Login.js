import React, { useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1); // 1: Phone, 2: OTP
  const [error, setError] = useState('');
  
  const fullNumber = {
      "phone": `+91${phone}`
    }
  // console.log("Phone number is"+phone)
  const handleSendOtp = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('send-otp',fullNumber);
      console.log(phone)
      console.log(res)
      setStep(2);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send OTP');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      const phoneNu = fullNumber;
      // const res = await api.post('/verify-otp', { fullNumber, otp });
      const res = await api.post('/verify-otp', { phoneNu, otp });
      login(res.data.token); // Save token to context
      alert('Login Successful!');
      navigate('/home')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid OTP');
    }
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '400px', margin: 'auto' }}>
      <h2>{step === 1 ? 'Login' : 'Verify OTP'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {step === 1 ? (
        <form onSubmit={handleSendOtp}>
          <input 
            type="text" placeholder="Phone (+91...)" 
            value={phone} onChange={(e) => setPhone(e.target.value)} required 
          />
          <button type="submit">Send OTP</button>
        </form>
      ) : (
        <form onSubmit={handleVerifyOtp}>
          <input 
            type="text" placeholder="Enter 6-digit OTP" 
            value={otp} onChange={(e) => setOtp(e.target.value)} required 
          />
          <button type="submit">Verify & Login</button>
          <button onClick={() => setStep(1)}>Edit Phone</button>
        </form>
      )}
    </div>
  );
};

export default Login;
