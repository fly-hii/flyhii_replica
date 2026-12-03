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
          subject: "Service Quote Request - AI Chatbots & Virtual Assistants | Flyhii Solutions Private Limited",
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
            <li className="breadcrumb-item active">AI Chatbots & Virtual Assistants</li>
          </ol>
        </nav>
      </div></div>



      
      <section id="ai-chatbots" className="section py-5" data-aos="fade-up">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="text-gradient-orange fw-bold">AI Chatbots & Virtual Assistants</h2>
            <p className="text-secondary opacity-85">
              Engage your users 24/7 with intelligent, human-like AI assistants powered by NLP and deep learning.
            </p>
          </div>

          
          <div className="row align-items-center gy-4 mb-5">
            <div className="col-lg-6" data-aos="fade-right">
              <h4 className="fw-semibold mb-3">Overview</h4>
              <p className="text-secondary opacity-85">
                AI chatbots are no longer just automated responders-theyâ€™re full-fledged digital concierges.
                Our NLP-powered assistants deliver 24/7 customer interaction, capable of understanding tone,
                intent, and even sentiment.
              </p>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <div className="image-box">
                <img src="/assets/img/services/AI Chatbots & Virtual Assistants/5.svg" alt="AI Chatbots Overview"
                  className="img-fluid rounded-3 shadow-sm" />
              </div>
            </div>
          </div>

          
          <div className="row align-items-center gy-4 mb-5 flex-lg-row-reverse">
            <div className="col-lg-6" data-aos="fade-left">
              <h4 className="fw-semibold mb-3">How It Works</h4>
              <ul className="list-unstyled text-secondary opacity-85">
                <li><i className="bi bi-check-circle me-2"></i><strong>Natural Language Understanding (NLU):</strong>
                  Processes and comprehends user messages contextually.</li>
                <li><i className="bi bi-check-circle me-2"></i><strong>Conversational Flow AI:</strong> Maintains smooth,
                  human-like dialogue.</li>
                <li><i className="bi bi-check-circle me-2"></i><strong>Generative AI Integration:</strong> Enables dynamic,
                  situation-based responses.</li>
                <li><i className="bi bi-check-circle me-2"></i><strong>Omnichannel Support:</strong> Works across your
                  website, WhatsApp, Messenger, and mobile apps.</li>
              </ul>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-right">
              <div className="image-box">
                <img src="/assets/img/services/AI Chatbots & Virtual Assistants/6.svg" alt="How AI Chatbots Work"
                  className="img-fluid rounded-3 shadow-sm" />

              </div>
            </div>
          </div>

          
          <div className="row align-items-center gy-4" data-aos="fade-up">
            <div className="col-lg-6" data-aos="fade-right">
              <h4 className="fw-semibold mb-3">Benefits</h4>
              <ul className="list-unstyled text-secondary opacity-85">
                <li><i className="bi bi-check-circle me-2"></i>Reduces support costs by up to 60%.</li>
                <li><i className="bi bi-check-circle me-2"></i>Improves response time and customer satisfaction.</li>
                <li><i className="bi bi-check-circle me-2"></i>Collects valuable insights about customer queries and
                  feedback trends.</li>
              </ul>
            </div>
            <div className="col-lg-6 text-center" data-aos="fade-left">
              <div className="image-box">
                <img src="/assets/img/services/AI Chatbots & Virtual Assistants/7.svg" alt="AI Chatbots Benefits"
                  className="img-fluid rounded-3 shadow-sm" />
              </div>
            </div>
          </div>
        </div>
      </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
