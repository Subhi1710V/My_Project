import React from 'react';
import Navbar from '../common/Navbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBullseye,
  faToriiGate,
  faHeart,
  faCheckCircle,
  faOm
} from '@fortawesome/free-solid-svg-icons';
import Footer from '../common/Footer';

function About() {
  return (
    <>
      <div>
        <Navbar />
      </div>
      <div class="container section-box">
        <div class="mb-4">
          <h5 class="section-title"><span class="section-icon">🌟</span>Our Mission</h5>
          <p>
            To reconnect people with their spiritual roots by providing seamless, safe, and soulful devotional tour experiences to sacred destinations across India and beyond.
          </p>
        </div>
        <div class="mb-4">
          <h5 class="section-title"><span class="section-icon">🌞</span>What We Offer</h5>
          <ul class="list-unstyled">
            <li class="section-item">✨ <strong>Curated Pilgrimage Packages:</strong> Visit renowned temples, ashrams, and spiritual retreats with fully guided tours.</li>
            <li class="section-item">✨ <strong>Customized Devotional Plans:</strong> Choose your destination, dates, and preferences to personalize your spiritual trip.</li>
            <li class="section-item">✨ <strong>Taxi & Travel Arrangements:</strong> Book comfortable transportation for individuals and groups directly through our platform.</li>
            <li class="section-item">✨ <strong>Daily Darshan Updates:</strong> Stay connected with live updates from temples, pujas, and special events.</li>
          </ul>
        </div>
        <div class="mb-4">
          <h5 class="section-title"><span class="section-icon">💜</span>Why Choose Us</h5>
          <ul class="list-unstyled">
            <li class="section-item">✔️ <strong>Easy Booking</strong> with secure payments</li>
            <li class="section-item">✔️ <strong>Devotee-Focused Support</strong> available 24/7</li>
            <li class="section-item">✔️ <strong>Trusted Partners & Certified Guides</strong></li>
            <li class="section-item">✔️ <strong>Clean, Devotional Interface</strong> to uplift your planning experience</li>
          </ul>
        </div>

        <div>
          <h5 class="section-title"><span class="section-icon">🌼</span>Join the Journey</h5>
          <p>
            Whether it’s your first pilgrimage or your hundredth, we’re here to make your spiritual journey peaceful, organized, and memorable.
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default About;
