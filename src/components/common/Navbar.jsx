import React from 'react';
import temple from '../../assets/enduser_home.jpg';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../../styles/Navbar.css';
import { FaHome, FaUserCircle } from "react-icons/fa";
import {Link} from 'react-router-dom'
import './HeroCarousel'
import HeroCarousel from './HeroCarousel';

function Navbar() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [isLoggedIn, setIsLoggedIn] = React.useState(!!localStorage.getItem('userId'));
  const [email, setEmail] = React.useState(localStorage.getItem('email') || '');

  const handleMenuToggle = () => setMenuOpen((open) => !open);
  const handleMenuItemClick = () => setMenuOpen(false);

  // Close mobile menu when resizing to md and up
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update login state on storage change (e.g., from other tabs)
  React.useEffect(() => {
    const handleStorage = () => {
      setIsLoggedIn(!!localStorage.getItem('userId'));
      setEmail(localStorage.getItem('email') || '');
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Get current path for active state
  const currentPath = window.location.pathname;
  const isActive = (href) => currentPath === href;

  const handleLogout = () => {
    localStorage.removeItem('userId');
    console.log("User logged out");
    localStorage.removeItem('role');
    localStorage.removeItem('email');
    setIsLoggedIn(false);
    setEmail('');
    window.location.href = '/signin'; // or use navigate if using react-router
  };

  return (
    <>
      <div className="nav_head row justify-content-between align-items-center">
        <div className="col-12 col-md-3 d-flex align-items-center mb-2 mb-md-0">
          {isLoggedIn ? (
            <span
              className="welcome-message text-truncate"
              style={{
                fontSize: '14px',
                fontWeight: '400',
                color: 'aliceblue',
                maxWidth: '100%',
                display: 'inline-block',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis'
              }}
              title={email}
            >
              Welcome, {email.split('@')[0]} !
            </span>
          ) : (
            <Link to="/Admin_login" className="admin-link text-decoration-none d-flex align-items-center" href="/signin" >
              <FaHome className="admin-icon" size={14} /><span className="ms-1"style={{color:"#FEA802",textDecoration:"none"}}>Admin Signin</span>
            </Link>
          )}
        </div>
        <div className="col-6 col-md-3 d-flex justify-content-end align-items-center">
          <nav>
            <ul className="list-inline1 mb-0 d-none d-md-flex flex-wrap justify-content-end align-items-center">
              {!isLoggedIn ? (
                <>
                  <li className="list-inline-item mb-2 mx-1">
                    <a
                      className="text-decoration-none"
                      href="/signin"
                      style={isActive('/signin') ? { color: '#FEA800' } : {}}
                    >
                      SignIn
                    </a>
                  </li>
                  <li className="list-inline-item mb-2 mx-1">
                    <a
                      className="text-decoration-none"
                      href="/signup"
                      style={isActive('/signup') ? { color: '#FEA800' } : {}}
                    >
                      SignUp
                    </a>
                  </li>
                </>
              ) : (
                <li className="list-inline-item mx-1 d-flex align-items-center justify-content-center">
                  <Link className='history' to="/booking-history">History</Link>
                  <Link className='profile' to="/profile"><FaUserCircle size={16} style={{marginRight : '2px'}}/>Profile</Link>
                  <button
                    className="signout-btn"
                    onClick={handleLogout}
                  >
                    Signout
                  </button>
                  
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>

      <header className="p-1 bg-blue " style={{ position: 'relative' }}>
        <div className="row align-items-center justify-content-between">
          <div className="col-8 col-md-2 d-flex align-items-center">
            <h1 className="mb-0">THIRUULAA</h1>
          </div>
          <div className="col-4 d-md-none d-flex justify-content-end align-items-center">
            <button
              className="navbar-toggler"
              type="button"
              aria-label="Toggle navigation"
              onClick={handleMenuToggle}
              style={{
                border: 'none',
                background: 'transparent',
                fontSize: '2rem',
                color: '#000'
              }}
            >
              <span className="navbar-toggler-icon" style={{ fontSize: '2rem' }}>&#9776;</span>
            </button>
          </div>
          <div className="col-12 col-md-9 mt-1 d-none d-md-flex justify-content-end ">
            <nav>
              <ul className="list-inline mb-0">
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/home"
                    style={isActive('/home') ? { color: '#FEA800' } : {}}
                  >
                    Home
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/about"
                    style={isActive('/about') ? { color: '#FEA800' } : {}}
                  >
                    About
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/templelist"
                    style={isActive('/temples') ? { color: '#FEA800' } : {}}
                  >
                    Temples
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/packagelist"
                    style={isActive('/packagelist') ? { color: '#FEA800' } : {}}
                  >
                    Tour Package
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/terms"
                    style={isActive('/terms') ? { color: '#FEA800' } : {}}
                  >
                    Terms of use
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/contactus"
                    style={isActive('/contactus') ? { color: '#FEA800' } : {}}
                  >
                    Contact Us
                  </a>
                </li>
                <li className="list-inline-item mx-3">
                  <a
                    className="text-decoration-none"
                    href="/enquiry"
                    style={isActive('/enquiry') ? { color: '#FEA800' } : {}}
                  >
                    Enquiry
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        {menuOpen && (
          <div className="d-md-none mobile-menu w-100">
            <nav>
              <ul
                className="list-unstyled text-center mb-0"
                style={{
                  background: '#fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
                }}
              >
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/home"
                    onClick={handleMenuItemClick}
                    style={isActive('/home') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Home
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/about"
                    onClick={handleMenuItemClick}
                    style={isActive('/about') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    About
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/temples"
                    onClick={handleMenuItemClick}
                    style={isActive('/temples') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Temples
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/packagelist"
                    onClick={handleMenuItemClick}
                    style={isActive('/packagelist') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Tour Package
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/terms"
                    onClick={handleMenuItemClick}
                    style={isActive('/terms') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Terms of use
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/contactus"
                    onClick={handleMenuItemClick}
                    style={isActive('/contactus') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Contact Us
                  </a>
                </li>
                <li className="py-2">
                  <a
                    className="text-decoration-none"
                    href="/enquiry"
                    onClick={handleMenuItemClick}
                    style={isActive('/enquiry') ? { color: '#FEA800' } : { color: '#50568D' }}
                  >
                    Enquiry
                  </a>
                </li>
                {!isLoggedIn ? (
                  <>
                    <li className="py-2">
                      <a
                        className="text-decoration-none"
                        href="/signin"
                        onClick={handleMenuItemClick}
                        style={isActive('/signin') ? { color: '#FEA800' } : { color: '#50568D' }}
                      >
                        SignIn
                      </a>
                    </li>
                    <li className="py-2">
                      <a
                        className="text-decoration-none"
                        href="/signup"
                        onClick={handleMenuItemClick}
                        style={isActive('/signup') ? { color: '#FEA800' } : { color: '#50568D' }}
                      >
                        SignUp
                      </a>
                    </li>
                  </>
                ) : (
                  <li className="list-inline-item mx-1 d-flex align-items-center justify-content-center">
                  <Link className='history' to="/booking-history">History</Link>
                  <Link className='profile' to="/profile"><FaUserCircle size={16} style={{marginRight :'2px'}}/>Profile</Link>
                  <button
                    className="signout-btn"
                    onClick={handleLogout}
                  >
                    Signout
                  </button>
                  
                </li>
                )}
              </ul>
            </nav>
          </div>
        )}
      </header>
      <div>
      <HeroCarousel/>
     </div>
      <style>{`
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          z-index: 1000;
        }
        @media (max-width: 767.98px) {
          .mobile-menu ul {
            border-radius: 0 0 8px 8px;
          }
        }
      `}</style>
    </>
  )
}
export default Navbar;