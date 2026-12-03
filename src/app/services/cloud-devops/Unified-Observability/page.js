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
          subject: "Service Quote Request - Unified Observability & Alerting | Flyhii Solutions Private Limited",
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
          <li className="breadcrumb-item"><a href="../cloud-devops/cloud-devops">Cloud & Devops</a></li>
          <li className="breadcrumb-item active">Unified Observability & Alerting</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper">
      <h1 className="fw-bold text-gradient-orange mb-3">Unified Observability & Alerting</h1>
      <p className="lead text-secondary opacity-90 mx-auto" style={{ "maxWidth": "800px" }}>
        Gain complete visibility into your systems, applications, and infrastructure through Flyhiiâ€™s observability solutions.
        We integrate metrics, logs, and traces into a unified view to help you detect and resolve issues before they impact performance.
      </p>
    </div>
  </div>

  
  <section className="section bg-light py-5" id="observability">

    <div className="container">

      
      <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="100">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="text-gradient-orange mb-3">
            <i className="bi bi-eye-fill feature-icon"></i> Overview
          </h4>
          <p className="text-secondary">
            Our observability solutions unify monitoring, logging, and tracing to give teams actionable insights.
            Flyhii enables organizations to proactively detect anomalies, analyze trends, and resolve issues swiftly across distributed systems.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/cu1-removebg-preview.png" alt="Observability Overview" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

<div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
  <div className="col-lg-6 mb-4 mb-lg-0">
    <h4 className="text-gradient-orange mb-3">
      <i className="bi bi-list-check me-2"></i> Key Offerings
    </h4>
    <ul className="features-list text-secondary list-unstyled">
      <li><i className="bi bi-graph-up text-gradient-orange me-2"></i> Real-time monitoring dashboards with Grafana and AWS CloudWatch</li>
      <li><i className="bi bi-journal-text text-gradient-orange me-2"></i> Log aggregation and analytics using Loki and ELK Stack</li>
      <li><i className="bi bi-cpu text-gradient-orange me-2"></i> AI-driven anomaly detection and alerting</li>
      <li><i className="bi bi-speedometer text-gradient-orange me-2"></i> SLO/SLI metrics visualization and uptime tracking</li>
      <li><i className="bi bi-tools text-gradient-orange me-2"></i> Incident response and post-mortem automation</li>
    </ul>
  </div>

  <div className="col-lg-6 text-center">
    <img src="/assets/img/services/cu2-removebg-preview.png" 
         alt="Key Offerings" 
         className="img-fluid rounded shadow-lg" />
  </div>
</div>


      
      <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="text-gradient-orange mb-3"><i className="bi bi-gear-wide-connected"></i> Tools & Technologies</h4>
          <p className="text-secondary">
            We utilize industry-leading observability and monitoring tools including Grafana, Prometheus, Loki, CloudWatch,
            OpenTelemetry, and the ELK Stack to build unified, real-time performance visibility.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/unifiedobs-removebg-preview.png" alt="Tools & Technologies" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="text-gradient-orange mb-3"><i className="bi bi-briefcase-fill"></i> Use Cases</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-diagram-3"></i> Unified monitoring for microservices</li>
            <li><i className="bi bi-bell-fill"></i> Proactive alerting for critical applications</li>
            <li><i className="bi bi-file-earmark-text"></i> Centralized logs for compliance and audits</li>
            <li><i className="bi bi-speedometer2"></i> Performance tuning through historical insights</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/cu4.jpeg" alt="Use Cases" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="why-flyhii text-center mt-5" data-aos="fade-up" data-aos-delay="200">
        <h4 className="text-gradient-orange mb-4"><i className="bi bi-stars"></i> Why Choose Flyhii</h4>
        <div className="row gy-4">
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="100">
            <i className="bi bi-graph-up-arrow fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Full-Stack Observability Experts</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="150">
            <i className="bi bi-lightning-fill fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Real-Time Analytics & Alerting</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="200">
            <i className="bi bi-cash-coin fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Cost-Efficient & Scalable Setup</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="250">
            <i className="bi bi-headset fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">24/7 Proactive Support</h6>
          </div>
        </div>
      </div>

      
      <div className="business-value text-center mt-5" data-aos="fade-up" data-aos-delay="250">
        <h4 className="text-gradient-orange mb-3"><i className="bi bi-rocket-takeoff-fill"></i> Business Value</h4>
        <p className="text-secondary opacity-90 mx-auto" style={{ "maxWidth": "700px" }}>
          Stay ahead of outages, ensure application reliability, and deliver superior user experiences 
          with Flyhiiâ€™s unified observability and intelligent alerting solutions.
        </p>

        <style>{`
          .btn-orange-theme {
            background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
            color: #fff;
            border: none;
            border-radius: 9999px;
            font-weight: 600;
            padding: 0.75rem 2rem;
            box-shadow: 0 4px 16px rgba(255, 140, 40, 0.15);
            transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
            letter-spacing: 0.02em;
          }
          .btn-orange-theme:hover, .btn-orange-theme:focus {
            background: linear-gradient(90deg, #ff7a00 0%, #ff8a1a 100%);
            box-shadow: 0 8px 24px rgba(255, 140, 40, 0.25);
            color: #fff;
            transform: translateY(-2px) scale(1.04);
            text-decoration: none;
          }
          .btn-orange-theme .bi {
            margin-left: 0.5em;
            font-size: 1.2em;
            vertical-align: middle;
          }
        `}</style>

        <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
          Connect with Our Monitoring Team
          <i className="bi bi-chat-dots-fill"></i>
        </a>
      </div>

    </div>
  </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
