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
          subject: "Service Quote Request - Infra with DevOps Management | Flyhii Solutions Private Limited",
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

          <li className="breadcrumb-item active">Infra with DevOps Management</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper">
      <h1 className="fw-bold text-gradient-orange mb-3">Infra with DevOps Management</h1>
      <p className="lead text-secondary opacity-90 mx-auto" style={{ "maxWidth": "800px" }}>
        Accelerate development cycles with Flyhiiâ€™s DevOps management solutions. We automate integration, testing, deployment, and monitoring processes to deliver software faster, more reliably, and with fewer errors.
      </p>
    </div>
  </div>

  
  <section className="section bg-light py-5" id="devops-management">
    <div className="container">

      
      <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="100">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"> Overview</h4>
          <p className="text-secondary">
            Flyhii streamlines development and operations through automation-first DevOps frameworks. From CI/CD pipelines to monitoring, we ensure your teams deliver faster and deploy smarter with minimal downtime.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/infraasdevop.jpeg" alt="DevOps Overview" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"> Key Offerings</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-git text-orange me-2"></i> CI/CD pipeline setup with GitHub Actions, Jenkins, GitLab CI</li>
            <li><i className="bi bi-box-seam text-orange me-2"></i> Containerization using Docker, orchestration with Kubernetes, AWS ECS/EKS</li>
            <li><i className="bi bi-cloud-upload text-orange me-2"></i> Automated deployment and configuration management</li>
            <li><i className="bi bi-shield-check text-orange me-2"></i> Infrastructure security and compliance integration</li>
            <li><i className="bi bi-arrow-repeat text-orange me-2"></i> Continuous monitoring and rollback strategies</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/infraassevops1.png" alt="DevOps Key Offerings" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

   
<div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="150">
  <div className="col-lg-6 mb-4 mb-lg-0">
    <h4 className="fw-bold text-gradient-orange mb-3"> Tools & Technologies</h4>
    <ul className="text-secondary list-unstyled">
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Jenkins</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> GitHub Actions</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Docker</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Kubernetes</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> AWS CodePipeline</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Terraform</li>
      <li><i className="bi bi-check-circle-fill text-gradient-orange me-2"></i> Prometheus</li>
    </ul>
  </div>

  <div className="col-lg-6 text-center">
    <img src="/assets/img/services/cid2-removebg-preview.png" alt="DevOps Tools" className="img-fluid rounded shadow-lg" />
  </div>
</div>


      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"> Use Cases</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-hammer text-orange me-2"></i> Fully automated deployment pipelines</li>
            <li><i className="bi bi-diagram-2 text-orange me-2"></i> Multi-environment CI/CD workflows</li>
            <li><i className="bi bi-arrow-clockwise text-orange me-2"></i> Zero-downtime production releases</li>
            <li><i className="bi bi-cloud-lightning text-orange me-2"></i> Rapid rollback and disaster recovery automation</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/cid1-removebg-preview.png" alt="DevOps Use Cases" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="why-flyhii text-center mt-5" data-aos="fade-up" data-aos-delay="200">
        <h4 className="text-gradient-orange mb-4"><i className="bi bi-stars"></i> Why Choose Flyhii</h4>
        <div className="row gy-4">
          <div className="col-md-3"><i className="bi bi-code-slash fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Modern DevOps Toolchains</h6></div>
          <div className="col-md-3"><i className="bi bi-shield-lock fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Secure & Scalable Frameworks</h6></div>
          <div className="col-md-3"><i className="bi bi-speedometer2 fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Faster Release Cycles</h6></div>
          <div className="col-md-3"><i className="bi bi-people-fill fs-1 text-orange mb-3"></i><h6 className="text-secondary fw-semibold">Strong Devâ€“Ops Collaboration</h6></div>
        </div>
      </div>

      
      <div className="business-value text-center mt-5" data-aos="fade-up" data-aos-delay="250">
        <h4 className="text-gradient-orange mb-3"><i className="bi bi-rocket-takeoff-fill"></i> Business Value</h4>
        <p className="text-secondary opacity-90 mx-auto" style={{ "maxWidth": "700px" }}>
          Deliver faster, deploy safer, and scale smarter â€” ensuring your software delivery pipeline drives business success.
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
            transform: translateY(-2px) scale(1.04);
            color: #fff;
            text-decoration: none;
          }
          .btn-orange-theme .bi {
            margin-left: 0.5em;
            font-size: 1.2em;
            vertical-align: middle;
          }
        `}</style>

        <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
        Schedule a Consultation
          <i className="bi bi-chat-square-dots-fill"></i>
        </a>



       
      </div>

    </div>
  </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
