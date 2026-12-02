"use client";

import { useState } from "react";

interface ContactFormProps {
  onClose?: () => void;
}

export default function ContactForm({ onClose }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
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
        setFormData({ name: "", email: "", message: "" });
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
    <div
      className="bg-white rounded-3xl p-8 md:p-16 w-full max-w-5xl mx-auto shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-12 md:gap-24"
      style={{ boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.15)" }}
    >
      {/* Left Column */}
      <div className="flex-1 flex flex-col">
        <div className="w-20 h-8 bg-gradient-to-r from-[#FE7A27] to-[#FF9854] rounded-full mb-8 shadow-sm"></div>
        <h2
          className="text-5xl md:text-6xl font-medium mb-6 text-black tracking-tight"
          style={{ fontFamily: "var(--font-poppins), sans-serif", letterSpacing: "-0.02em" }}
        >
          Let&apos;s chat.
        </h2>

        {/* Contact Details */}
        <div className="mt-4 flex flex-col space-y-3">
          {/* Address */}
          <div>
            <h3 className="text-[13px] font-medium tracking-[0.2em] uppercase text-gray-600 mb-1">Address</h3>
            <p className="text-gray-900 font-medium text-[15px] leading-relaxed max-w-xs">
              Plot 203, Near Hyd Stories, Siddhi Vinayak Nagar, Madhapur, Hyderabad, Telangana 500081
            </p>
            <a
              href="https://maps.google.com/?q=Flyhii+Solutions+Madhapur+Hyderabad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-1.5 text-[11px] font-bold !text-gray-900 tracking-[0.15em] uppercase hover:!text-[#FE7A27] transition-colors"
            >
              Google Maps
            </a>
          </div>

          <div className="w-full h-[1px] bg-gray-200"></div>

          {/* Contact */}
          <div>
            <h3 className="text-[13px] font-medium tracking-[0.2em] uppercase text-gray-600 mb-1">Contact</h3>
            <p className="text-gray-900 font-medium text-[17px]">+91 6309620343</p>
          </div>

          <div className="w-full h-[1px] bg-gray-200"></div>

          {/* Email */}
          <div>
            <h3 className="text-[13px] font-medium tracking-[0.2em] uppercase text-gray-600 mb-1">Email</h3>
            <p className="text-gray-900 font-medium text-[17px]">contact@flyhii.in</p>
          </div>
        </div>
      </div>

      {/* Right Column (Form) */}
      <div className="flex-[1.2] relative">
        <div className="absolute -top-8 right-0 flex items-center gap-2">
          <div className="w-8 h-2.5 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2.5 bg-gray-200 rounded-full"></div>
          <div className="w-8 h-2.5 bg-gray-200 rounded-full"></div>
          {onClose && (
            <button
              onClick={onClose}
              className="ml-2 w-8 h-8 bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 hover:text-[#FE7A27] transition-colors z-50 shadow-sm"
              style={{ borderRadius: "50%" }}
              aria-label="Close modal"
            >
              <i className="bi bi-x-lg text-[14px]"></i>
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="mt-8 md:mt-4 space-y-6">
          <div className="space-y-6">
            <div>
              <div className="w-32 h-3 bg-gray-200 rounded-full mb-3"></div>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Name"
                required
                className="w-full border border-gray-300 rounded-full px-5 py-3 focus:outline-none focus:border-black transition-colors bg-white text-black h-12"
              />
            </div>

            <div>
              <div className="w-32 h-3 bg-gray-200 rounded-full mb-3"></div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email"
                required
                className="w-full border border-gray-300 rounded-full px-5 py-3 focus:outline-none focus:border-black transition-colors bg-white text-black h-12"
              />
            </div>

            <div>
              <div className="w-32 h-3 bg-gray-200 rounded-full mb-3"></div>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Enter Your Message"
                required
                rows={4}
                className="w-full border border-gray-300 rounded-3xl px-5 py-4 focus:outline-none focus:border-black transition-colors bg-white text-black resize-none"
              ></textarea>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-full font-medium text-sm hover:bg-gray-800 transition-colors inline-flex items-center justify-center min-w-[160px]"
              style={{ borderRadius: "9999px" }}
              disabled={status.loading}
            >
              {status.loading ? "Sending..." : "Send message"}
            </button>
            {status.error && <p className="text-red-500 mt-3 text-sm font-medium">{status.error}</p>}
            {status.success && <p className="text-green-500 mt-3 text-sm font-medium">Message sent successfully.</p>}
          </div>
        </form>
      </div>
    </div>
  );
}
