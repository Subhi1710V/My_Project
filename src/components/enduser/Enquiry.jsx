import React, { useState } from "react";
import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

function Enquiry() {
  const [formData, setFormData] = useState({
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState({ type: null, msg: "" });
  const [loading, setLoading] = useState(false);
  const user_id=localStorage.getItem("userId")  // Replace with dynamic user_id if using auth

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const validate = () => {
    const { subject, message } = formData;
    if (!subject || !message) return "Please fill in all fields.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) return setStatus({ type: "danger", msg: err });

    setLoading(true);

    try {
      const payload = {
        user_id: user_id, // Replace with dynamic user_id if using auth
        subject: formData.subject,
        description: formData.message,
        enquiry_date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
        status: "Open",
      };

      const response = await fetch("https://api.thiruulaa.com/api/enquiries/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) throw new Error("Failed to send enquiry.");

      setStatus({ type: "success", msg: "Thank you! We’ll get back to you." });
      setFormData({ subject: "", message: "" });
      // navigate('/home');
      setTimeout(() => setStatus({ type: null, msg: "" }), 5000);
    } catch (err) {
      setStatus({
        type: "danger",
        msg: "Something went wrong. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container my-5" style={{ maxWidth: 640 }}>
        <h2 className="mb-4 fw-bold text-center" style={{ color: "#50568D" }}>
          Enquiry Form
        </h2>

        <form onSubmit={handleSubmit} noValidate>
          {/* Subject */}
          <div className="mb-3">
            <label htmlFor="subject" className="form-label fw-semibold">
              Subject <span className="text-danger">*</span>
            </label>
            <input
              className="form-control"
              id="subject"
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />
          </div>

          {/* Message */}
          <div className="mb-4">
            <label htmlFor="message" className="form-label fw-semibold">
              Comment or Message <span className="text-danger">*</span>
            </label>
            <textarea
              className="form-control"
              id="message"
              rows="4"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          {/* Status Alert */}
          {status.type && (
            <div className={`alert alert-${status.type}`} role="alert">
              {status.msg}
            </div>
          )}

          {/* Submit Button */}
          <button className="btn btn-primary px-5" type="submit" disabled={loading}>
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}

export default Enquiry;
