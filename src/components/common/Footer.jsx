import React from 'react'
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <div>
  
    <footer style={{ backgroundColor: '#50568D', color: '#FEA800' }} className=" border-top mt-5">
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center">
        {/* Left - Copyright */}
        <div className="mb-3 mb-md-0 text-center text-md-start">
          <small>&copy; 2025 Thiruulla. All rights reserved.</small>
        </div>

        {/* Right - Navigation Links */}
        <div  className="text-center text-md-end">
          <Link to="/about" className="text-decoration-none me-3 " style={{ color: '#FEA800' }} >About Us</Link>
          <Link to="/contactus" className="text-decoration-none me-3 " style={{ color: '#FEA800' }}>Contact Us</Link>
          <Link to="/terms" className="text-decoration-none " style={{ color: '#FEA800' }}>Terms & Conditions</Link>
        </div>
      </div>
    </footer>
 


    </div>
  )
}

export default Footer;