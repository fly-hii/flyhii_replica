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
          subject: "Service Quote Request - AI-Powered Web Personalization  | Flyhii Solutions Private Limited",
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
          <li className="breadcrumb-item"><a href="ai-product-development">AI Product development</a></li>
          <li className="breadcrumb-item active">  AI-Powered Web Personalization</li>
        </ol>
      </nav>
    </div></div>



<section id="ai-personalization" className="section py-5" data-aos="fade-up">
  <div className="container">

    
    <div className="section-header text-center mb-5">
      <h2 className="text-gradient-orange fw-bold"> AI-Powered Web Personalization</h2>
      <p className="text-secondary opacity-85">
        Transforming static websites into dynamic, user-aware experiences through real-time AI-driven personalization.
      </p>
    </div>

    
    <div className="row align-items-center gy-4 mb-5">
      <div className="col-lg-6" data-aos="fade-right">
        <h4 className="fw-semibold mb-3">Overview</h4>
        <p className="text-secondary opacity-85">
          AI-Powered Web Personalization transforms static websites into dynamic, user-aware experiences.
          By leveraging machine learning algorithms, our system studies real-time user behavior â€” clicks,
          scrolls, time on page, and interaction patterns â€” to deliver customized experiences unique to each visitor.
        </p>
      </div>
      <div className="col-lg-6 text-center" data-aos="fade-left">
          <div className="image-box">

        <img src="/assets/img/services/AI-Powered Web Personalization/18.jpg" alt="AI Web Personalization Overview" className="img-fluid rounded-3 shadow-sm" />
      </div>
      
      </div>
    </div>

    
    <div className="row align-items-center gy-4 mb-5 flex-lg-row-reverse">
      <div className="col-lg-6" data-aos="fade-left">
        <h4 className="fw-semibold mb-3">How It Works</h4>
        <ul className="list-unstyled text-secondary opacity-85">
          <li><i className="bi bi-check-circle me-2"></i><strong>Behavioral Modeling:</strong> Tracks and learns from user actions in real-time.</li>
          <li><i className="bi bi-check-circle me-2"></i><strong>Segmentation Intelligence:</strong> Groups users based on interests, goals, and engagement levels.</li>
          <li><i className="bi bi-check-circle me-2"></i><strong>Dynamic Rendering:</strong> Adjusts banners, content blocks, and CTAs based on predictions.</li>
          <li><i className="bi bi-check-circle me-2"></i><strong>Data Integration:</strong> Syncs with CRM, email tools, and analytics for deeper insights.</li>
        </ul>
      </div>
      <div className="col-lg-6 text-center" data-aos="fade-right">
          <div className="image-box">
        <img src="/assets/img/services/AI-Powered Web Personalization/19.jpg" alt="How AI Personalization Works" className="img-fluid rounded-3 shadow-sm" />
     </div>
      </div>
    </div>

    
    <div className="row align-items-center gy-4" data-aos="fade-up">
      <div className="col-lg-6" data-aos="fade-right">
        <h4 className="fw-semibold mb-3">Benefits</h4>
        <ul className="list-unstyled text-secondary opacity-85">
          <li><i className="bi bi-check-circle me-2"></i>Boosts conversion rates through hyper-personalized CTAs and recommendations.</li>
          <li><i className="bi bi-check-circle me-2"></i>Increases user retention and session duration.</li>
          <li><i className="bi bi-check-circle me-2"></i>Strengthens brand relevance by aligning content with user intent.</li>
        </ul>
      </div>
      <div className="col-lg-6 text-center" data-aos="fade-left">
          <div className="image-box">
        <img src="/assets/img/services/AI-Powered Web Personalization/20.jpg" alt="AI Personalization Benefits" className="img-fluid rounded-3 shadow-sm" />
      </div>
      </div>
    </div>

  </div>
</section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
