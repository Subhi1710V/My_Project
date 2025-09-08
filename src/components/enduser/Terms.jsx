import React from 'react'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'

function Terms() {
  return (
    <>
        <div>
            <Navbar />
        </div>
        <div className="container py-4 text-center">
            <h4 className="text-center fw-bold text-primary mb-4">TERMS AND CONDITIONS</h4>

            <div className="mb-3 ">
                <h5>1. General Information</h5>
                <ul className="list-unstyled">
                    <li>1.By booking a devotional tour through our app, you agree to the terms mentioned below.</li>
                    <li>2.These terms may be updated at any time, and it is your responsibility to review them periodically.</li>
                </ul>
            </div>
            <div className="mb-3 ">
                <h5>1. General Information</h5>
                <ul className="list-unstyled">
                    <li>1.By booking a devotional tour through our app, you agree to the terms mentioned below.</li>
                    <li>2.These terms may be updated at any time, and it is your responsibility to review them periodically.</li>
                </ul>
            </div>

            <div className="mb-3">
                <h5>2. Eligibility</h5>
                <ul className="list-unstyled">
                    <li>1.Participants must be 18 years or older. Minors must be accompanied by a parent or legal guardian.</li>
                    <li>2.Participants should be physically fit for travel, especially in pilgrimage areas that require walking or climbing.</li>
                </ul>
            </div>
            <div className="mb-3">
                <h5>2. Eligibility</h5>
                <ul className="list-unstyled">
                    <li>1.Participants must be 18 years or older. Minors must be accompanied by a parent or legal guardian.</li>
                    <li>2.Participants should be physically fit for travel, especially in pilgrimage areas that require walking or climbing.</li>
                </ul>
            </div>

            <div className="mb-3">
                <h5>3. Booking & Confirmation</h5>
                <ul className="list-unstyled">
                    <li>1.A booking is considered confirmed only after full payment or minimum advance as specified.</li>
                    <li>2.All bookings are subject to availability and confirmation by the admin.</li>
                </ul>
            </div>
            <div className="mb-3">
                <h5>3. Booking & Confirmation</h5>
                <ul className="list-unstyled">
                    <li>1.A booking is considered confirmed only after full payment or minimum advance as specified.</li>
                    <li>2.All bookings are subject to availability and confirmation by the admin.</li>
                </ul>
            </div>

            <button className="btn btn-primary btn-sm btn-accept">Accept</button>
        </div>
        <Footer />
    </>
  )
}

export default Terms