import React, { useRef, useState } from 'react';
import '../../../styles/Signin.css'; 
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../common/Navbar'; 
import Footer from '../../common/Footer';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [mob_no, setMob_no] = useState('');
  const [full_name, setFullName] = useState(''); 
  const [password, setPassword] = useState('');
  const [signupError, setSignupError] = useState(''); 
  const [usernameAvailabilityMessage, setUsernameAvailabilityMessage] = useState('');
  const [emailAvailabilityMessage, setEmailAvailabilityMessage] = useState('');
  const [mobNoAvailabilityMessage, setMobNoAvailabilityMessage] = useState('');

  const usernameRef = useRef(null);
  const emailRef = useRef(null);
  const mobileRef = useRef(null);
  const navigate = useNavigate(); 

 
  const handleSignup = async (e) => {
    e.preventDefault();
    setSignupError(''); 

    try {
      const response = await axios.post('https://api.thiruulaa.com/user/create', {
        username,
        full_name, 
        mob_no,
        email,
        password,
        role: "user" 
      });

      console.log("Signup successful:", response.data.detail.message);
      
      setUsername('');
      setEmail('');
      setMob_no('');
      setFullName('');
      setPassword('');
      
      setUsernameAvailabilityMessage('');
      setEmailAvailabilityMessage('');
      setMobNoAvailabilityMessage('');

  
      window.alert("successfully signup, please signin to continue");
      navigate("/signin", { replace: true });

    } catch (error) {
      console.error("Signup error:", error);
      if (error.response) {
       
        const errorData = error.response.data;
        if (errorData.detail) {
          if (Array.isArray(errorData.detail)) {
         
            const errorMessages = errorData.detail.map(err => {
              const loc = err.loc ? err.loc.join('.') : 'unknown'; 
              return `${loc}: ${err.msg}`; 
            }).join('; '); 
            setSignupError(`Validation Error: ${errorMessages}`);
          } else if (typeof errorData.detail === 'object' && errorData.detail.message) {
           
            setSignupError(errorData.detail.message);
          } else if (typeof errorData.detail === 'string') {
        
            setSignupError(errorData.detail);
          } else {
         
            setSignupError("Signup failed: An unexpected API error occurred.");
          }
        } else {
        
          setSignupError(errorData.message || "Signup failed: An unexpected error occurred.");
        }
      } else if (error.request) {
     
        setSignupError("Signup failed: No response from server. Please check your internet connection.");
      } else {
  
        setSignupError(`Signup failed: ${error.message}`);
      }
    }
  };

  
  const handleUsernameAvailability = async (e) => {
    const currentUsername = e.target.value;
    setUsername(currentUsername); 
    if (currentUsername) {
      try {
        const response = await axios.get(`https://api.thiruulaa.com/user/check-username?username=${currentUsername}`);
        const message = response.data.detail.message;
        if (message === "Username is already taken") {
          setUsernameAvailabilityMessage("Username is already taken, please choose another one.");
        } else {
          setUsernameAvailabilityMessage("Username is available.");
        }
      } catch (error) {
        console.error("Username availability error:", error);
        setUsernameAvailabilityMessage("Error checking username availability.");
      }
    } else {
      setUsernameAvailabilityMessage(''); 
    }
  };

 
  const handleEmailAvailability = async (e) => {
    const currentEmail = e.target.value;
    setEmail(currentEmail); 
    if (currentEmail) {
      try {
        const response = await axios.get(`https://api.thiruulaa.com/user/check-email?email=${currentEmail}`);
        const message = response.data.detail.message;
        if (message === "Email is already registered") {
          setEmailAvailabilityMessage("Email is already registered, please choose another one.");
        } else {
          setEmailAvailabilityMessage("Email is available.");
        }
      } catch (error) {
        console.error("Email availability error:", error);
        setEmailAvailabilityMessage("Error checking email availability.");
      }
    } else {
      setEmailAvailabilityMessage('');
    }
  };

  const handleMobNoAvailability = async (e) => {
    const currentMobNo = e.target.value;
    setMob_no(currentMobNo); 
    if (currentMobNo) {
      try {
      
        const response = await axios.get(`https://api.thiruulaa.com/user/check-mobile?mob_no=${currentMobNo}`);
        const message = response.data.detail.message;
        if (message && message.toLowerCase().includes("already registered")) {
          setMobNoAvailabilityMessage("Phone number is already registered, please choose another one.");
        } else {
          setMobNoAvailabilityMessage("Phone number is available.");
        }
      } catch (error) {
        console.error("Phone availability error:", error);
        setMobNoAvailabilityMessage("Error checking phone number availability.");
      }
    } else {
      setMobNoAvailabilityMessage(''); 
    }
  };

  return (
    <>
       <Navbar /> 
      <div className="login-container mx-auto mt-2 p-4">
        <form className='login-forms rounded' onSubmit={handleSignup}>
          <div className='text-center'>
            <h3>Signup</h3>
          </div>
        
          {signupError && (
            <div className="text-red-500 text-center mb-4 text-sm">
              {signupError}
            </div>
          )}
          <div>
            <label className='form-label Signup-label' htmlFor='create-username'>Username</label>
            <input
              type='text'
              className='form-control'
              id="create-username"
              ref={usernameRef}
              value={username}
              placeholder='Enter your username'
              onChange={handleUsernameAvailability} 
              onBlur={handleUsernameAvailability} 
              required
            />
          
            <div className='text-muted' style={{ fontSize: '10px', color: usernameAvailabilityMessage.includes('taken') ? 'red' : 'green' }}>
              {usernameAvailabilityMessage}
            </div>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-fullname'>Fullname</label>
            <input
              type='text'
              className='form-control'
              id="create-fullname"
              value={full_name}
              placeholder='Enter Fullname'
              onChange={(e) => setFullName(e.target.value)} 
              required
            />
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-mob_no'>Phone</label>
            <input
              type='text'
              className='form-control'
              id="create-mob_no"
              ref={mobileRef}
              value={mob_no}
              placeholder='Enter your phone number'
              onChange={handleMobNoAvailability} 
              onBlur={handleMobNoAvailability} 
              required
            />
          
            <div className='text-muted' style={{ fontSize: '10px', color: mobNoAvailabilityMessage.includes('registered') ? 'red' : 'green' }}>
              {mobNoAvailabilityMessage}
            </div>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-email'>Email</label>
            <input
              type='email'
              className='form-control'
              id="create-email"
              ref={emailRef}
              value={email}
              placeholder='Enter your email'
              onChange={handleEmailAvailability} 
              onBlur={handleEmailAvailability} 
              required
            />
            
            <div className='text-muted' style={{ fontSize: '10px', color: emailAvailabilityMessage.includes('registered') ? 'red' : 'green' }}>
              {emailAvailabilityMessage}
            </div>
          </div>
          <div>
            <label className='form-label Signup-label' htmlFor='create-password'>Password</label>
            <input
              type="password"
              className='form-control'
              id="create-password"
              value={password}
              placeholder='Enter your password'
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
          </div>
          <div className="action-row" style={{ justifyContent: 'center' }}>
            <button type="submit" className="submit">SignUp</button>
          </div>
          <div className='text-center mt-3'>
            <p>Already have an account? <Link to="/signin" className='text-decoration-none'>Sign In</Link></p>
          </div>
        </form>
      </div>
      <Footer />
    </>
    
  );
}

export default Signup;