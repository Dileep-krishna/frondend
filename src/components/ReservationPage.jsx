import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ReservationPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Reservation request sent! (demo)");
    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      guests: "2",
      requests: "",
    });
  };

  return (
    <div className="bg-dark text-white min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="text-warning text-center mb-4">Make a Reservation</h1>
            <p className="text-center lead mb-5">
              Book a table for an unforgettable dining experience. Fill out the form below and we'll confirm your reservation.
            </p>

            <div className="card bg-secondary bg-opacity-25 border-secondary">
              <div className="card-body p-4">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control bg-dark text-white border-secondary"
                        name="name"
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control bg-dark text-white border-secondary"
                        name="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        className="form-control bg-dark text-white border-secondary"
                        name="phone"
                        placeholder="+91 1234567890"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Number of Guests</label>
                      <select
                        className="form-select bg-dark text-white border-secondary"
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Date</label>
                      <input
                        type="date"
                        className="form-control bg-dark text-white border-secondary"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label">Time</label>
                      <input
                        type="time"
                        className="form-control bg-dark text-white border-secondary"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Special Requests (optional)</label>
                      <textarea
                        className="form-control bg-dark text-white border-secondary"
                        name="requests"
                        rows="3"
                        placeholder="Dietary restrictions, occasion, etc."
                        value={formData.requests}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn btn-warning w-100 py-2">
                        Reserve Table
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            <div className="text-center mt-4">
              <p className="text-muted">
                <i className="bi bi-clock"></i> For same-day reservations, please call us at +91 940 061 3433.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReservationPage;