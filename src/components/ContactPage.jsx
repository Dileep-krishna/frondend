import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! (demo)");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="bg-dark text-white min-vh-100 py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h1 className="text-warning text-center mb-4">Contact Us</h1>
            <p className="text-center lead mb-5">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>

            <div className="row g-4">
              <div className="col-md-6">
                <div className="card bg-secondary bg-opacity-25 border-secondary h-100">
                  <div className="card-body">
                    <h5 className="card-title text-warning">Get in Touch</h5>
                    <ul className="list-unstyled mt-3">
                      <li className="mb-3">
                        <i className="bi bi-geo-alt-fill me-2"></i> 
                        First floor, Sea Intlpark, Intlpark (2P), Kolkata
                      </li>
                      <li className="mb-3">
                        <i className="bi bi-telephone-fill me-2"></i> 
                        +91 940 061 3433
                      </li>
                      <li className="mb-3">
                        <i className="bi bi-envelope-fill me-2"></i> 
                        info@deepnetsoft.com
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card bg-secondary bg-opacity-25 border-secondary">
                  <div className="card-body">
                    <h5 className="card-title text-warning">Send a Message</h5>
                    <form onSubmit={handleSubmit}>
                      <div className="mb-3">
                        <input
                          type="text"
                          className="form-control bg-dark text-white border-secondary"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <input
                          type="email"
                          className="form-control bg-dark text-white border-secondary"
                          name="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-3">
                        <textarea
                          className="form-control bg-dark text-white border-secondary"
                          name="message"
                          rows="4"
                          placeholder="Your Message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <button type="submit" className="btn btn-warning w-100">
                        Send Message
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;