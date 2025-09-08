import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    axios
      .get(`https://api.thiruulaa.com/api/bookings/filter?user_id=${userId}`)
      .then((res) => {
        setBookings(res.data || []);
        console.log("Bookings fetched:", res.data);
      })
      .catch((err) => {
        console.error('Failed to fetch bookings:', err);
      });
  }, [userId]);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">My Bookings</h2>

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-striped">
            <thead className="table-dark">
              <tr>
                <th>Booking ID</th>
                <th>Booking Date</th>
                <th>No. of Guests</th>
                <th>Status</th>
                <th>Help</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking) => (
                <tr key={booking.booking_id}>
                  <td>{booking.booking_id}</td>
                  <td>{booking.booked_date}</td>
                  <td>{booking.num_guests}</td>
                  <td>{booking.status}</td>
                  <td>
                    <Link to={`/raise-issue/${booking.booking_id}`}>
                      <button className="btn btn-warning btn-sm">Raise Issue</button>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
     <div className="text-center mt-4">
        <Link to="/home" className="btn btn-success">Back to Home</Link>  
      </div> 
    </div>
  );
};

export default BookingHistory;
