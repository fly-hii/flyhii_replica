"use client";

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
          subject: "Service Quote Request - Enterprise Maintenance & Migration | Flyhii Solutions Private Limited",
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
      <div className="page-title">
    <div className="breadcrumbs">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="/"><i className="bi bi-house"></i> Home</a></li>
          <li className="breadcrumb-item"><a href="/#services">Services</a></li>
          <li className="breadcrumb-item active current">Enterprise Services</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper text-center">
      <h1 className="fw-bold fade-in">Enterprise Maintenance, Monitoring & Migration</h1>
      <p className="mt-2 lead fade-in">Comprehensive enterprise services to stabilize, secure, and modernize your mission‑critical applications.</p>
    </div>
  </div>

  <section id="enterprise-overview" className="section py-5">
    <div className="container" data-aos="fade-up" data-aos-delay="100">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h2 className="section-title fw-semibold mb-3">Overview</h2>
          <p className="text">Flyhii Solutions provides end-to-end enterprise services designed to keep your mission-critical systems stable, secure, scalable, and future-ready. From ongoing maintenance to proactive monitoring and seamless application migrations, we ensure uninterrupted, peak-performance operations.</p>
          <p className="text">Whether you're upgrading legacy systems or modernizing infrastructure, our enterprise team delivers reliability, efficiency, and long-term value.</p>
        </div>
        <div className="col-lg-6">
          <img src="/assets/img/services/enterprise services.png" alt="Enterprise Overview" className="img-fluid rounded shadow" data-aos="fade-left" />
        </div>
      </div>
    </div>
  </section>

  <section id="what-we-offer" className="section py-5">
    <div className="container" data-aos="fade-up" data-aos-delay="150">
      <h2 className="section-title fw-semibold mb-4 text-center">What We Offer</h2>

      <div className="row gy-4">
        <div className="col-md-6">
          <div className="offer-card p-4 h-100 border rounded shadow-sm">
            <h5 className="fw-bold mb-2"><i className="bi bi-tools me-2 icon-animate" style={{ "color": "#ff6600" }}></i>Application Maintenance & Enhancements</h5>
            <ul className="text small">
              <li>Routine updates, security patches, and version upgrades</li>
              <li>Performance tuning & code optimization</li>
              <li>Bug fixing and continuous improvements</li>
              <li>Enhancing modules without downtime</li>
              <li>Stability assurance for large-scale systems</li>
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="offer-card p-4 h-100 border rounded shadow-sm">
            <h5 className="fw-bold mb-2"><i className="bi bi-activity me-2 icon-animate" style={{ "color": "#ff6600" }}></i>24/7 Monitoring & Incident Management</h5>
            <ul className="text small">
              <li>Real-time performance monitoring</li>
              <li>Health checks and automated alerts</li>
              <li>Proactive issue detection & rapid response</li>
              <li>Root cause analysis & resolution</li>
              <li>Monitoring for APIs, databases, cloud & on-prem</li>
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="offer-card p-4 h-100 border rounded shadow-sm">
            <h5 className="fw-bold mb-2"><i className="bi bi-cloud-arrow-up me-2 icon-animate" style={{ "color": "#ff6600" }}></i>Enterprise Application Migration</h5>
            <ul className="text small">
              <li>Legacy system to modern platform migration</li>
              <li>Cloud migration (AWS, Azure, GCP)</li>
              <li>Zero‑data‑loss data migration</li>
              <li>Smooth transition to new architectures</li>
              <li>Re-hosting, re-platforming, re-engineering</li>
            </ul>
          </div>
        </div>

        <div className="col-md-6">
          <div className="offer-card p-4 h-100 border rounded shadow-sm">
            <h5 className="fw-bold mb-2"><i className="bi bi-diagram-3 me-2 icon-animate" style={{ "color": "#ff6600" }}></i>System Integration & Interoperability</h5>
            <ul className="text small">
              <li>Connect enterprise apps, APIs & workflows</li>
              <li>Department-wide process automation</li>
              <li>Unified data flow & improved experience</li>
              <li>Bridge legacy & modern systems</li>
            </ul>
          </div>
        </div>

        <div className="col-md-12">
          <div className="offer-card p-4 border rounded shadow-sm">
            <h5 className="fw-bold mb-2"><i className="bi bi-shield-lock me-2 icon-animate" style={{ "color": "#ff6600" }}></i>Security, Compliance & Risk Management</h5>
            <ul className="text small columns-2">
              <li>Security audits & vulnerability scans</li>
              <li>Governance & compliance support</li>
              <li>Identity & access management</li>
              <li>Backup & Disaster Recovery (DR)</li>
              <li>Continuity planning</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section id="service-process" className="section py-5">
    <div className="container" data-aos="fade-up" data-aos-delay="200">
      <h2 className="section-title fw-semibold mb-4 text-center">Our Enterprise Service Process</h2>

      <div className="table-responsive">
        <table className="table table-bordered align-middle">
          <thead className="table">
            <tr>
              <th>Phase</th>
              <th>What Happens</th>
              <th>What You Get</th>
            </tr>
          </thead>
          <tbody>
            <tr data-aos="fade-right">
              <td>Assessment & Planning</td>
              <td>Evaluate applications, infra, and business needs</td>
              <td>Audit report, risk insights, action plan</td>
            </tr>
            <tr data-aos="fade-left">
              <td>Stabilization & Optimization</td>
              <td>Fix issues, upgrade systems, optimize performance</td>
              <td>Fast, stable, secure environment</td>
            </tr>
            <tr data-aos="fade-right">
              <td>Monitoring & Incident Control</td>
              <td>Set up tools, dashboards, alerts</td>
              <td>Real-time visibility & proactive prevention</td>
            </tr>
            <tr data-aos="fade-left">
              <td>Migration / Modernization</td>
              <td>Cloud/on-prem migration or re-engineering</td>
              <td>No-downtime, zero‑loss migration</td>
            </tr>
            <tr data-aos="fade-right">
              <td>Continuous Support</td>
              <td>Updates, improvements, long-term support</td>
              <td>Reliability & stress-free operations</td>
            </tr>
          </tbody>
        </table></div>
    <div className="d-flex justify-content-center">
  <img src="/assets/img/services/enterprise services (1).png" 
       alt="Service Process Diagram" 
       className="img-fluid mt-4 rounded shadow" 
       data-aos="zoom-in" />
</div></div>

  </section>

  <section id="why-choose-us" className="section py-5">
    <div className="container" data-aos="fade-up" data-aos-delay="250">
      <h2 className="section-title fw-semibold mb-4 text-center">Why Choose Flyhii</h2>

      <div className="row gy-4">
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100" data-aos="flip-left">
            <h5 className="fw-bold mb-2">End-to-End Expertise</h5>
            <p className="text small">Maintenance, migration, monitoring & optimization — all handled by experts.</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100" data-aos="flip-right">
            <h5 className="fw-bold mb-2">Minimal Downtime</h5>
            <p className="text small">We handle upgrades & migrations without interrupting your operations.</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100" data-aos="flip-left">
            <h5 className="fw-bold mb-2">Strong Security & Compliance</h5>
            <p className="text small">Modern security controls aligned with industry standards.</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-4 border rounded shadow-sm h-100" data-aos="flip-right">
            <h5 className="fw-bold mb-2">Scalable for Growing Enterprises</h5>
            <p className="text small">Solutions designed to grow with your business.</p>
          </div>
        </div>
      </div>
  
    </div>
  </section>

      
   <section className="section flyhii-dark-section py-5" data-aos="fade-up">
  <div className="container text-center">
    <div className="section-header mb-5">
      <h2 className="text-gradient-orange fw-bold">Enterprise Maintenance, Modernization & Migration</h2>
      <p className="lead text-light opacity-90">
        Empower your business with reliable maintenance, seamless modernization, and secure migration solutions designed to maximize performance, reduce downtime, and future-proof your enterprise ecosystem.
      </p>
    </div>


        <div className="service-testimonial mx-auto" style={{ "maxWidth": "700px" }}>
          <div className="testimonial-content p-4 rounded-4 shadow-lg position-relative"
            style={{ "background": "rgba(255, 255, 255, 0.04)", "border": "1px solid rgba(255, 122, 0, 0.2)" }}>
            <p className="fst-italic text-light opacity-90 mb-4">
           “Let’s accelerate your enterprise transformation <strong className="text-orange">80% faster</strong>!”
            </p>

            <div className="testimonial-author d-flex align-items-center justify-content-center gap-3">
              <img src="/assets/img/person/mohan.png" alt="Mohan"
                className="author-image rounded-circle border border-2 border-orange"
                style={{ "width": "70px", "height": "70px", "objectFit": "cover" }} />
              <div className="author-info text-start">
                <h5 className="text-white mb-1">Mohan</h5>
                <span className="text-light opacity-80 small">CEO,Founder</span>
              </div>
            </div>
          </div>
        </div>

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

          .btn-orange-theme:hover,
          .btn-orange-theme:focus {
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
          Contact Us for Enterpriser services
          <i className="bi bi-gear-wide-connected"></i>
        </a></div>
    </section>
    </>
  );
}
