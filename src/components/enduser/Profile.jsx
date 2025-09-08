import React, { useState, useEffect } from 'react';
import '../../styles/Profile.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faMobileScreen, faEnvelope, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import axios from 'axios';

function Profile() {
    const [Edit, setEdit] = useState(false);
    const [update, setUpdate] = useState(false);
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [Phonenum, setPhone] = useState('');
    const [password, setPassword] = useState('');

    // Fetch user data on component mount
    useEffect(() => {
        const userId = localStorage.getItem('userId') || 1;
        axios
            .get(`https://api.thiruulaa.com/user/user-profile?user_id=${userId}`)
            .then((res) => {
                const user = res.data?.data || {};
                setUserName(user.user_name || '');
                setEmail(user.email || '');
                setPhone(user.mob_no || '');
                // setPassword(''); // usually not returned; skip or handle separately
            })
            .catch((err) => {
                console.error('Error fetching profile:', err);
                alert('Failed to load profile');
            });
    }, []);

    const handleEdit = (e) => {
        e.preventDefault();
        setEdit(true);
        setUpdate(true);
    };

    return (
        <div>
            <Navbar />
            <div className='profile-page'>
                <div className='Profile-container'>
                    <div className='profile-wrap'>
                        <div className='profile-picture'>
                            <FontAwesomeIcon icon={faUser} className="Profile-head" />
                        </div>
                    </div>
                </div>

                <div className='form-content d-flex justify-content-center align-items-center py-5 pb-5'>
                    <form>
                        <div className="mb-3">
                            <div className="input-group">
                                <span className="input-group-text">
                                    <FontAwesomeIcon icon={faUser} />
                                </span>
                                <input className="form-control profile-control" type="text" placeholder="Your name" readOnly={!Edit} value={userName} onChange={(e) => setUserName(e.target.value)} />
                            </div>
                        </div>

                        <div className='mb-3'>
                            <div className='input-group'>
                                <span className='input-group-text'>
                                    <FontAwesomeIcon icon={faEnvelope} />
                                </span>
                                <input className='form-control profile-control' type='email' placeholder='Your Mail' readOnly={!Edit} value={email} onChange={(e) => setEmail(e.target.value)} />
                            </div>
                        </div>

                        <div className='mb-3'>
                            <div className='input-group'>
                                <span className='input-group-text'>
                                    <FontAwesomeIcon icon={faMobileScreen} />
                                </span>
                                <input className='form-control profile-control' type='text' placeholder='Phone number' readOnly={!Edit} value={Phonenum} onChange={(e) => setPhone(e.target.value)} />
                            </div>
                        </div>

                        <div className='mb-3'>
                            <div className='input-group'>
                                <span className='input-group-text'>
                                    <FontAwesomeIcon icon={faEyeSlash} />
                                </span>
                                <input className='form-control profile-control' type='password' placeholder='Password' readOnly={!Edit} value={password} onChange={(e) => setPassword(e.target.value)} />
                            </div>
                        </div>

                        <button className='btn edit-btn mt-4 rounded-pill' onClick={handleEdit}>
                            Edit profile
                        </button>

                        {update && (
                            <div className='border d-flex justify-content-center align-items-center'>
                                <button className='btn edit-btn mt-4 rounded-pill'>Confirm</button>
                            </div>
                        )}
                    </form>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default Profile;
