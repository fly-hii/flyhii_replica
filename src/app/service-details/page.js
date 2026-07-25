"use client";

import { useState } from "react";
import Link from "next/link";

export default function ServiceDetails() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "", success: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          subject: "Service Quote Request - Digital Marketing Strategy",
          message: `Phone: ${formData.phone}\n\nRequirements:\n${formData.message}`,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({ loading: false, error: "", success: true });
        setFormData({ name: "", email: "", phone: "", message: "" });
      } else {
        setStatus({
          loading: false,
          error: result.error || "Failed to submit quote request. Please try again.",
          success: false,
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        loading: false,
        error: "Server connection failed. Please try again later.",
        success: false,
      });
    }
  };

  return (
    <>
      {/* Page Title */}
      <div className="page-title">
        <div className="breadcrumbs">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">
                  <i className="bi bi-house"></i> Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/#services">Services</Link>
              </li>
              <li className="breadcrumb-item active current">Service Details</li>
            </ol>
          </nav>
        </div>

        <div className="title-wrapper">
          <h1>Service Details</h1>
          <p>
            Dive into our digital marketing strategy solutions and find out how we accelerate brand
            growth.
          </p>
        </div>
      </div>

      {/* Service Details Section */}
      <section id="service-details" className="service-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {/* Service Overview */}
            <div className="col-lg-8">
              <div className="service-content">
                <h2>Digital Marketing Strategy</h2>
                <p className="lead">
                  Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac
                  turpis egestas. Vestibulum tortor quam, feugiat vitae, ultricies eget, tempor sit
                  amet, ante.
                </p>

                <div className="service-image" data-aos="fade-up" data-aos-delay="200">
                  <img
                    src="/assets/img/services/services-3.webp"
                    alt="Digital Marketing"
                    className="img-fluid rounded"
                  />
                </div>

                <p className="mt-4">
                  Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
                  veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                  consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
                  dolore eu fugiat nulla pariatur.
                </p>

                {/* Service Features */}
                <div className="service-features" data-aos="fade-up" data-aos-delay="300">
                  <h4>What's Included</h4>
                  <div className="row gy-3">
                    <div className="col-md-6">
                      <div className="feature-item d-flex gap-2">
                        <i className="bi bi-graph-up-arrow flex-shrink-0 text-orange"></i>
                        <div>
                          <h5>Performance Analytics</h5>
                          <p>Comprehensive tracking and reporting of all marketing metrics and KPIs.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="feature-item d-flex gap-2">
                        <i className="bi bi-bullseye flex-shrink-0 text-orange"></i>
                        <div>
                          <h5>Target Audience Research</h5>
                          <p>In-depth analysis to identify and reach your ideal customer base.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="feature-item d-flex gap-2">
                        <i className="bi bi-palette flex-shrink-0 text-orange"></i>
                        <div>
                          <h5>Content Creation</h5>
                          <p>Engaging visual and written content tailored to your brand voice.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="feature-item d-flex gap-2">
                        <i className="bi bi-share flex-shrink-0 text-orange"></i>
                        <div>
                          <h5>Social Media Management</h5>
                          <p>Complete management of your social media presence across platforms.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Process Steps */}
                <div className="service-process" data-aos="fade-up" data-aos-delay="400">
                  <h4>Our Process</h4>
                  <div className="process-steps">
                    <div className="step-item">
                      <div className="step-number">01</div>
                      <div className="step-content">
                        <h5>Strategy Development</h5>
                        <p>
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris tempus
                          vestibulum mauris quis aliquam.
                        </p>
                      </div>
                    </div>
                    <div className="step-item">
                      <div className="step-number">02</div>
                      <div className="step-content">
                        <h5>Implementation</h5>
                        <p>
                          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
                          ad minim veniam.
                        </p>
                      </div>
                    </div>
                    <div className="step-item">
                      <div className="step-number">03</div>
                      <div className="step-content">
                        <h5>Optimization</h5>
                        <p>
                          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore
                          eu fugiat nulla.
                        </p>
                      </div>
                    </div>
                    <div className="step-item">
                      <div className="step-number">04</div>
                      <div className="step-content">
                        <h5>Results &amp; Reporting</h5>
                        <p>
                          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                          deserunt mollit.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-4">
              <div className="sidebar" data-aos="fade-up" data-aos-delay="200">
                {/* Service Quick Facts */}
                <div className="service-info">
                  <h4>Service Details</h4>
                  <ul className="service-facts">
                    <li className="d-flex justify-content-between">
                      <span className="fact-label">Duration:</span>
                      <span className="fact-value">3-6 Months</span>
                    </li>
                    <li className="d-flex justify-content-between">
                      <span className="fact-label">Delivery:</span>
                      <span className="fact-value">Weekly Reports</span>
                    </li>
                    <li className="d-flex justify-content-between">
                      <span className="fact-label">Team Size:</span>
                      <span className="fact-value">4-6 Specialists</span>
                    </li>
                    <li className="d-flex justify-content-between">
                      <span className="fact-label">Support:</span>
                      <span className="fact-value">24/7 Available</span>
                    </li>
                  </ul>
                </div>

                {/* Testimonial */}
                <div className="service-testimonial">
                  <div className="testimonial-content">
                    <p>
                      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
                      deserunt mollit anim id est laborum sed ut perspiciatis."
                    </p>
                    <div className="testimonial-author d-flex align-items-center gap-2 mt-3">
                      <img
                        src="/assets/img/person/person-f-3.webp"
                        alt="Sarah Johnson"
                        className="author-image rounded-circle"
                        style={{ width: "50px", height: "50px", objectFit: "cover" }}
                      />
                      <div className="author-info">
                        <h5 className="mb-0">Sarah Johnson</h5>
                        <span>Marketing Director</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quote Form */}
                <div className="inquiry-form">
                  <h4>Get a Quote</h4>
                  <form onSubmit={handleSubmit} className="php-email-form">
                    <div className="form-group mb-3">
                      <input
                        type="text"
                        name="name"
                        className="form-control"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <input
                        type="tel"
                        name="phone"
                        className="form-control"
                        placeholder="Your Phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group mb-4">
                      <textarea
                        className="form-control"
                        name="message"
                        rows="5"
                        placeholder="Tell us about your project requirements..."
                        value={formData.message}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>

                    <div className="my-3">
                      {status.loading && <div className="loading" style={{ display: "block" }}>Loading</div>}
                      {status.error && (
                        <div className="error-message" style={{ display: "block" }}>
                          {status.error}
                        </div>
                      )}
                      {status.success && (
                        <div className="sent-message" style={{ display: "block" }}>
                          Your quote request has been sent. Thank you!
                        </div>
                      )}
                    </div>

                    <button type="submit" className="btn-submit w-100" disabled={status.loading}>
                      Request Quote
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
