import React from 'react'
import Navbar from '../../common/Navbar'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Admin_login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [showSuccessAlert, setShowSuccessAlert] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await axios.post('https://api.thiruulaa.com/user/login', {
                email,
                password
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const userId = response.data.data.user_id;
            localStorage.setItem('userId', userId);
            localStorage.setItem('email', email);
            localStorage.setItem('role', response.data.data.role);

            console.log("Login Success:", userId);

            setShowSuccessAlert(true);
            setEmail('');
            setPassword('');
            setErrorMessage('');

            if (response.data.data.role === 'admin') {
                navigate('/dashboard');
            }
            // else 
            //   if (response.data.data.role === 'user') {

            //     setTimeout(() => {
            //       navigate('/home', { state: { userId } });
            //     }, 1000);
            //   }
            else {
                navigate('/unauthorized');
            }

        } catch (error) {
            if (error.response) {
                console.error('Login error:', error.response.data);
                setErrorMessage(error.response.data?.detail || 'Login failed.');
            } else {
                console.error('Unexpected error:', error.message);
                setErrorMessage('Unexpected error occurred.');
            }
        }
    };
    return (
        <div>
            <Navbar />
            <div>
                <div className="login-container mx-auto my-5 p-4">
                    {showSuccessAlert && (
                        <div className="alert alert-success alert-dismissible fade show" role="alert">
                            <strong>Success!</strong> {email} is logged in.
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="alert"
                                aria-label="Close"
                                onClick={() => setShowSuccessAlert(false)}
                            ></button>
                        </div>
                    )}

                    {errorMessage && (
                        <div className="alert alert-danger" role="alert">
                            {errorMessage}
                        </div>
                    )}

                    <h4 className="text-center fw-600 mb-2" style={{ color: "#50568D" }}>
                        Sign In
                    </h4>
                    <form onSubmit={handleLogin} className='p-3 '>
                        <label htmlFor="email" className="form-label" style={{ color: "#FEA800" }}> Email ID</label>
                        <input
                            type="email"
                            className="form-control bg-white"
                            placeholder="Enter your email"
                            required
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />

                        <label htmlFor="password" className="form-label" style={{ color: "#FEA800" }}>Password</label>
                        <div className="input-group">
                            <input
                                type="password"
                                className="form-control bg-white"
                                placeholder="Enter your password"
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="action-row d-flex justify-content-center align-items-center">
                            <button type="submit" className="submit ">Login</button>
                            {/* <a href="forgotpassword">Forgot password?</a> */}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Admin_login