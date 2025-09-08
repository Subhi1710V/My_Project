// pages/Unauthorized.jsx
import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="text-center p-4">
      <h2>🚫 Unauthorized</h2>
      <p>You do not have permission to view this page.</p>
      <Link to="/">Go back to Home</Link> or <Link to="/signin">Sign In to continue</Link>
    </div>
  );
};

export default Unauthorized;
