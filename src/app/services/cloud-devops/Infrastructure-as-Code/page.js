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
          subject: "Service Quote Request - Infrastructure as Code (IaC) | Flyhii Solutions Private Limited",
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

          <li className="breadcrumb-item active">Infrastructure as Code (IaC)</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper">
      <h1 className="fw-bold text-gradient-orange mb-3">Infrastructure as Code (IaC)</h1>
      <p className="lead text-secondary opacity-90 mx-auto" style={{ "maxWidth": "800px" }}>
        Transform your infrastructure provisioning with code-driven automation. Flyhii Solutions ensures consistency, repeatability, and security across environments â€” from development to production.
      </p>
    </div>
  </div>

  <section className="section bg-light py-5" id="infrastructure-code">
    <div className="container">

      
      <div className="row align-items-center mb-5" data-aos="fade-right">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"><i className="bi bi-file-code"></i> Overview</h4>
          <p className="text-secondary">
            We bring automation-first infrastructure with IaC principles â€” enabling predictable, version-controlled, and secure provisioning of your cloud infrastructure.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/cias1-removebg-preview.png" alt="IaC Overview" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold  text-gradient-orange mb-3"><i className="bi bi-list-check"></i> Key Offerings</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-code-slash text-orange me-2"></i> IaC deployment using Terraform, AWS CloudFormation, and Ansible</li>
            <li><i className="bi bi-cloud-check text-orange me-2"></i> Multi-environment provisioning (Dev, Staging, Prod)</li>
            <li><i className="bi bi-git text-orange me-2"></i> Version-controlled infrastructure (GitOps)</li>
            <li><i className="bi bi-shield-lock text-orange me-2"></i> Policy enforcement and drift detection</li>
            <li><i className="bi bi-cloud-arrow-up text-orange me-2"></i> Secure, scalable, reproducible environments</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/ciasc.png" alt="IaC Offerings" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
<div className="row align-items-center mb-5" data-aos="fade-right">
  <div className="col-lg-6 mb-4 mb-lg-0">
    <h4 className="fw-bold text-gradient-orange mb-3">
      <i className="bi bi-gear me-2"></i> Tools & Technologies
    </h4>
    <ul className="text-secondary list-unstyled">
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Terraform</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> AWS CloudFormation</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Ansible</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Pulumi</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> GitLab CI/CD</li>
    </ul>
  </div>

  <div className="col-lg-6 text-center">
    <img src="/assets/img/services/Infrastructure as code_ what is it and its benefits.jpeg" 
         alt="IaC Tools" 
         className="img-fluid rounded shadow-lg" />
  </div>
</div>


      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"><i className="bi bi-briefcase-fill"></i> Use Cases</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-terminal text-orange me-2"></i> Automated environment creation for developers</li>
            <li><i className="bi bi-cloud-arrow-down text-orange me-2"></i> Scalable and repeatable cloud setup</li>
            <li><i className="bi bi-arrow-counterclockwise text-orange me-2"></i> Simplified infrastructure rollbacks</li>
            <li><i className="bi bi-lock text-orange me-2"></i> Compliance-driven configuration management</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/iascode.jpeg" alt="IaC Use Cases" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="why-flyhii text-center mt-5" data-aos="fade-up">
        <h4 className="text-gradient-orange mb-4"><i className="bi bi-stars"></i> Why Choose Flyhii</h4>
        <div className="row gy-4">
          <div className="col-md-3"><i className="bi bi-gear-fill fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Automation-First Infrastructure</h6></div>
          <div className="col-md-3"><i className="bi bi-shield-check fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Security & Compliance Focused</h6></div>
          <div className="col-md-3"><i className="bi bi-speedometer2 fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">60% Faster Setup Times</h6></div>
          <div className="col-md-3"><i className="bi bi-cloudy-fill fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Cloud-Agnostic Frameworks</h6></div>
        </div>
      </div>

      
      <div className="business-value text-center mt-5" data-aos="fade-up">
        <h4 className="text-gradient-orange mb-3"><i className="bi bi-rocket-takeoff-fill"></i> Business Value</h4>
        <p className="text-secondary opacity-90 mx-auto" style={{ "maxWidth": "700px" }}>
          Simplify operations, minimize manual errors, and achieve faster, predictable deployments with fully automated infrastructure.
        </p>

          <style>{`
            /* Keeping the orange theme for consistency */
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
          <a className="btn btn-orange-theme mt-4">
           Request a Demo
            <i className="bi bi-cloud-check-fill"></i>
          </a>
      
      </div>

    </div>
  </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
