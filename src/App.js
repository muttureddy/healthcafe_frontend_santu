import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Login from './components/Login';
import Home from './components/Home';
import Users from './components/Users'

const PrivateRoute = ({ children }) => {
  const { token } = useAuth();
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route 
            path="/home" 
            element={
              <PrivateRoute>
                <Home />
                
              </PrivateRoute>
            } 
          />
          <Route 
            path="/users" 
            element={
                <Users />
            } 
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;

// import React, { useState } from 'react';
// import axios from 'axios';

// const App = () => {
//   const [phone, setPhone] = useState('');
//   const [otp, setOtp] = useState('');
//   const [step, setStep] = useState(1); // 1: Enter Phone, 2: Enter OTP
//   const [loading, setLoading] = useState(false);

//   const handleSend = async () => {
//     setLoading(true);
//     console.log(phone)
//     try {
//       await axios.post('http://localhost:5001/auth/send-otp', { phone });
//       setStep(2);
//     } catch (err) {
//       alert(err.response?.data?.message || "Error sending OTP");
//     } finally { setLoading(false); }
//   };

//   const handleVerify = async () => {
//     setLoading(true);
//     try {
//       const { data } = await axios.post('http://localhost:5001/auth/verify-otp', { phone, otp });
//       localStorage.setItem('token', data.token);
//       alert("Login Successful!");
//     } catch (err) {
//       alert("Invalid Code");
//     } finally { setLoading(false); }
//   };

//   return (
//     <div className="auth-container" style={{display:'grid', justifyContent:'center', alignItems:'center'}}>
//       <h2>Mobile Login</h2>
//       {step === 1 ? (
//         <div>
//           <input placeholder="+1234567890" value={phone} onChange={e => setPhone(e.target.value)} />
//           <button onClick={handleSend} disabled={loading}>Send OTP</button>
//         </div>
//       ) : (
//         <div>
//           <input placeholder="6-digit code" value={otp} onChange={e => setOtp(e.target.value)} />
//           <button onClick={handleVerify} disabled={loading}>Verify & Login</button>
//           <button onClick={() => setStep(1)} style={{fontSize: '12px'}}>Change Number</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default App;