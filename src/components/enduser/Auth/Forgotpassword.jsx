import React, { useState } from 'react';
import axios from 'axios';
import Navbar from '../../common/Navbar';
import { useNavigate } from 'react-router-dom';
import Footer from '../../common/Footer';

function Forgotpassword() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);

   
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      setLoading(false);
      return;
    }

   try {
  const response = await axios.post('https://api.thiruulaa.com/user/set-password', {
    email: email,
    password: password,
  });

  if (response.status === 200) {
    {/*setMessage("Password has been reset successfully!");*/}
    setTimeout(() => navigate('/signin'), 0); 
  } else {
    setError("Something went wrong. Please try again.");
  }
} 
 catch (err) {
  let errorMsg = "Failed to reset password."; 

  if (err.response && err.response.data) {
    if (typeof err.response.data === 'string') {
      errorMsg = err.response.data;
    } else if (err.response.data.detail) {
      
      if (typeof err.response.data.detail === 'string') {
        errorMsg = err.response.data.detail;
      } else if (err.response.data.detail.message) {
        errorMsg = err.response.data.detail.message;
      } else {
       
        errorMsg = JSON.stringify(err.response.data.detail);
      }
    } else if (err.response.data.msg) {
      errorMsg = err.response.data.msg;
    }
  }
  setError(errorMsg);
} finally {
  setLoading(false);
}
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5" style={{ maxWidth: "500px" }}>
        <h4 className="text-center mb-4" style={{ color: "#50568D" }}>Reset Password</h4>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={handleResetPassword}>
          <div className="mb-3">
            <label className="form-label" style={{ color: "#FEA800" }}>Registered Email</label>
            <input
              type="email"
              className="form-control bg-white"
              placeholder="Enter your email"
              value={email}
              required
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label" style={{ color: "#FEA800" }}>New Password</label>
            <input
              type="password"
              className="form-control bg-white"
              placeholder="Enter new password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn  w-100"
            style={{ backgroundColor: "#50568D", color: "#FEA800" }}
            disabled={loading}
          >
            {loading ? 'Resetting...' : 'Reset Password'}
          </button>
        </form>
      </div>
      <Footer />
    </>
  );
}

export default Forgotpassword;
