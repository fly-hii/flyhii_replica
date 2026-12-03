"use client";
import KickOffSection from "@/components/KickOffSection";


import { useState } from "react";
import Link from "next/link";

export default function ServicePage() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [quoteStatus, setQuoteStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleQuoteChange = (e) => {
    const { name, value } = e.target;
    setQuoteData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setQuoteStatus({ loading: true, error: "", success: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quoteData,
          subject: "Service Quote Request - Intelligent Content Automation | Flyhii Solutions Private Limited",
          message: `Phone: ${quoteData.phone}\n\nRequirements:\n${quoteData.message}`,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setQuoteStatus({ loading: false, error: "", success: true });
        setQuoteData({ name: "", email: "", phone: "", message: "" });
      } else {
        setQuoteStatus({
          loading: false,
          error: result.error || "Failed to submit quote request. Please try again.",
          success: false,
        });
      }
    } catch (err) {
      console.error(err);
      setQuoteStatus({
        loading: false,
        error: "Server connection failed. Please try again later.",
        success: false,
      });
    }
  };

  const showCalendar = (e) => {
    e.preventDefault();
    const url =
      "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(
      url,
      "calendarWindow",
      "width=700,height=700,top=100,left=100"
    );
  };

  return (
    <>
      <div className="page-title text-center" data-aos="fade-up">
      <div className="breadcrumbs mb-3">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb justify-content-center">
            <li className="breadcrumb-item"><a href="/"><i className="bi bi-house-door"></i> Home</a></li>
            <li className="breadcrumb-item"><a href="/#services">Services</a></li>
            <li className="breadcrumb-item"><a href="ai-product-development">AI Product Development</a></li>
            <li className="breadcrumb-item active">Intelligent Content Automation</li>
          </ol>
        </nav>
      </div>
    </div>

    
    <section id="content-automation" className="section py-5" data-aos="fade-up">
      <div className="container">
        <div className="section-header text-center mb-5">
          <h2 className="text-gradient-orange fw-bold">Intelligent Content Automation</h2>
          <p className="text-secondary opacity-85">
            Generate, manage, and optimize content at scale with AI-while maintaining your brand voice across every platform.
          </p>
        </div>

        
        <div className="row align-items-center gy-4 mb-5">
          <div className="col-lg-6" data-aos="fade-right">
            <h4 className="fw-semibold mb-3">Overview</h4>
            <p className="text-secondary opacity-85">
              AI-driven content automation enables your brand to create, refresh, and optimize copy effortlessly â€” from landing pages to social captions â€” all in your unique voice.
            </p>
          </div>
          <div className="col-lg-6" data-aos="fade-left">
            <div className="image-box">
              <img src="/assets/img/services/Intelligent Content Automation/11.svg" alt="Content Automation Overview" />
            </div>
          </div>
        </div>

        
        <div className="row align-items-center gy-4 mb-5 flex-lg-row-reverse">
          <div className="col-lg-6" data-aos="fade-left">
            <h4 className="fw-semibold mb-3">How It Works</h4>
            <ul className="list-unstyled text-secondary opacity-85">
              <li><i className="bi bi-check-circle me-2"></i><strong>AI Writing Engines:</strong> Generate context-aware, SEO-rich text.</li>
              <li><i className="bi bi-check-circle me-2"></i><strong>Semantic SEO Optimization:</strong> Suggests relevant topics and keywords for better reach.</li>
              <li><i className="bi bi-check-circle me-2"></i><strong>A/B Testing Automation:</strong> Automatically tests headlines, visuals, and layouts.</li>
              <li><i className="bi bi-check-circle me-2"></i><strong>Content Refreshing:</strong> Keeps older posts updated with minimal human effort.</li>
            </ul>
          </div>
          <div className="col-lg-6" data-aos="fade-right">
            <div className="image-box">
              <img src="/assets/img/services/Intelligent Content Automation/12.svg" alt="How Content Automation Works" />
            </div>
          </div>
        </div>

        
        <div className="row align-items-center gy-4" data-aos="fade-up">
          <div className="col-lg-6" data-aos="fade-right">
            <h4 className="fw-semibold mb-3">Benefits</h4>
            <ul className="list-unstyled text-secondary opacity-85">
              <li><i className="bi bi-check-circle me-2"></i>Saves countless hours of manual content creation.</li>
              <li><i className="bi bi-check-circle me-2"></i>Improves SEO ranking and visibility.</li>
              <li><i className="bi bi-check-circle me-2"></i>Delivers consistent and engaging brand voice.</li>
            </ul>
          </div>
          <div className="col-lg-6" data-aos="fade-left">
            <div className="image-box">
              <img src="/assets/img/services/Intelligent Content Automation/13.svg" alt="Content Automation Benefits" />
            </div>
          </div>
        </div>
      </div>
    </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
