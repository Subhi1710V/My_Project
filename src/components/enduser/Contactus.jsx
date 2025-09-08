import React from 'react'
import Navbar from '../common/Navbar'
import '../../styles/Contactus.css';
import Footer from '../common/Footer';
function Contactus() {
  return (
    <>
    <div>
        <Navbar />
    </div>
    <div className='card-container container mx-auto my-5'>
  <div className="row g-4">

    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body d-flex flex-column text-center">
          <h2 className="card-title">Email Us</h2>
          <p className="card-text">Reach out to us via email for any inquiries or support.</p>
          <p className="card-text">📧 thiruulaa@gmail.com</p>
          <a href="mailto:thiruulaa@gmail.com" className="btn btn-primary mt-auto mb-2">Send Email</a>
        </div>
      </div>
    </div>

    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body d-flex flex-column text-center">
          <h2 className="card-title">Call Us</h2>
          <p className="card-text">Have questions? Speak directly with our team.</p>
          <p className="card-text">📞 +91 98765 43210</p>
          <a href="tel:+919876543210" className="btn btn-primary mt-auto mb-2">Call Now</a>
        </div>
      </div>
    </div>

    <div className="col-12 col-md-6 col-lg-4">
      <div className="card h-100">
        <div className="card-body d-flex flex-column text-center">
          <h2 className="card-title">Visit Us</h2>
          <p className="card-text">Come meet us at our office for consultations.</p>
          <p className="card-text">📍 123 Main Street,TN</p>
          <a href="https://maps.google.com" target="_blank" className="btn btn-primary mt-auto mb-2">Get Directions</a>
        </div>
      </div>
    </div>

  </div>
</div>

<Footer />
</>
  )
}

export default Contactus;