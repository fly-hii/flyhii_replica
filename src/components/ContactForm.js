"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: "", success: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({ loading: false, error: "", success: true });
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setStatus({
          loading: false,
          error: result.error || "Something went wrong. Please try again.",
          success: false,
        });
      }
    } catch (err) {
      console.error(err);
      setStatus({
        loading: false,
        error: "Unable to connect to the server. Please check your connection and try again.",
        success: false,
      });
    }
  };

  return (
    <div className="contact-form-card-modern">
      <div className="mb-4">
        <div className="contact-form-icon-box">
          <i className="bi bi-chat-dots-fill"></i>
        </div>
        <h3 className="font-extrabold text-[#0F172A] text-2xl mb-2" style={{ fontFamily: "var(--font-poppins)" }}>
          Let's Start a Conversation
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed mb-0">
          Contact Flyhii Solutions for AI, cloud, and enterprise-grade software solutions. Our team is ready to help you innovate and scale.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="php-email-form">
        <div className="row g-3 mb-3">
          <div className="col-md-6">
            <input
              type="text"
              name="name"
              className="form-control contact-input-modern"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6">
            <input
              type="email"
              name="email"
              className="form-control contact-input-modern"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="mb-3">
          <input
            type="text"
            name="subject"
            className="form-control contact-input-modern"
            placeholder="What's this about?"
            value={formData.subject}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-4">
          <textarea
            name="message"
            className="form-control contact-input-modern"
            rows="4"
            placeholder="Tell us more about your project..."
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>

        <div className="my-3">
          {status.loading && <div className="loading" style={{ display: "block" }}>Sending your message...</div>}
          {status.error && (
            <div className="error-message" style={{ display: "block" }}>
              {status.error}
            </div>
          )}
          {status.success && (
            <div className="sent-message" style={{ display: "block" }}>
              Your message has been sent successfully. We will get back to you within 2-4 hours!
            </div>
          )}
        </div>

        <button type="submit" className="btn-contact-submit" disabled={status.loading}>
          <span>Send Message</span>
          <i className="bi bi-[#FE7A27] bi-send-fill ms-1"></i>
        </button>
      </form>
    </div>
  );
}
