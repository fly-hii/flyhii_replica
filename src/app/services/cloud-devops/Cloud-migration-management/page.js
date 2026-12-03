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
          subject: "Service Quote Request - Cloud Migration & Management | Flyhii Solutions Private Limited",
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
            <li className="breadcrumb-item active">Cloud Migration & Management</li>
          </ol>
        </nav>
      </div>
      <div className="title-wrapper">
        <h1 className="fw-bold text-gradient-orange mb-3">Cloud Migration & Management</h1>
        <p className="lead text-secondary opacity-90 mx-auto" style={{ "maxWidth": "800px" }}>
          Seamlessly migrate and manage your cloud workloads with Flyhiiâ€™s certified cloud experts. We ensure
          cost-efficiency, security, and uninterrupted performance across all major cloud platforms.
        </p>
      </div>
    </div>

    
    <section className="section bg-light py-5" id="cloud-migration">
      <div className="container">
        
        <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="100">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h4 className="fw-bold text-gradient-orange mb-3">
              Overview
            </h4>
            <p className="text-secondary">
              Whether you're modernizing legacy systems or moving from on-premises, our team handles everything from
              strategy to post-deployment optimization. With Flyhii, your transition to the cloud is smooth, secure, and
              future-ready.
            </p>
          </div>
          <div className="col-lg-6 text-center">
            <img src="/assets/img/services/cm2-removebg-preview.png" alt="Cloud Overview" className="img-fluid rounded shadow-lg" />
          </div>
        </div>

        

        <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h4 className="fw-bold text-gradient-orange mb-3">Key Offerings</h4>
            <ul className="features-list">

              <li><i className=""></i> Cloud readiness assessment & migration strategy</li>
              <li><i className=" "></i> Lift-and-shift or re-architected migrations</li>
              <li><i className=""></i> Multi-cloud & hybrid infrastructure management</li>
              <li><i className=""></i> Cloud cost optimization & governance</li>
              <li><i className=" "></i> Backup, recovery & disaster management</li>
            </ul>
          </div>
          <div className="col-lg-6 text-center">
            <img src="/assets/img/services/cm1-removebg-preview.png" alt="Key Offerings" className="img-fluid rounded shadow-lg" />
          </div>
        </div>

        
        <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="150">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h4 className="fw-bold text-gradient-orange mb-3"> Tools & Technologies</h4>
            <p className="text-secondary">
              We leverage top-tier cloud-native tools to ensure smooth deployments, automation, monitoring, and
              scalability
              across environments â€” from infrastructure provisioning to CI/CD pipelines.
            </p>
          </div>
          <div className="col-lg-6 text-center">
            <img src="/assets/img/services/caws-removebg-preview.png" alt="Tools and Technologies"
              className="img-fluid rounded shadow-lg" />
          </div>
        </div>

        
        <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h4 className="fw-bold text-gradient-orange mb-3">Use Cases</h4>
            <ul className="usecase-list text-secondary">
              <li>Enterprise application modernization</li>
              <li>On-premises to AWS/Azure migration</li>
              <li>Hybrid deployment for regulated sectors</li>
              <li>Cost optimization for high-traffic systems</li>
            </ul>
          </div>
          <div className="col-lg-6 text-center">
            <img src="/assets/img/services/cloudmigration-removebg-preview.png" alt="Cloud Use Cases" className="img-fluid rounded shadow-lg" />
          </div>
        </div>

        
        <div className="why-flyhii text-center mt-5" data-aos="fade-up" data-aos-delay="200">
          <h4 className="text-gradient-orange mb-4"><i className="bi bi-stars "></i> Why Choose Flyhii</h4>
          <div className="row gy-4">
            <div className="col-md-3" data-aos="zoom-in" data-aos-delay="100">
              <i className="bi bi-award fs-1 text-orange mb-3"></i>
              <h6 className="text-secondary fw-semibold">Certified Multi-Cloud Engineers</h6>
            </div>
            <div className="col-md-3" data-aos="zoom-in" data-aos-delay="150">
              <i className="bi bi-clock-history fs-1 text-orange mb-3"></i>
              <h6 className="text-secondary fw-semibold">24/7 Monitoring & Support</h6>
            </div>
            <div className="col-md-3" data-aos="zoom-in" data-aos-delay="200">
              <i className="bi bi-lightning-charge fs-1 text-orange mb-3"></i>
              <h6 className="text-secondary fw-semibold">Zero Downtime Migration</h6>
            </div>
            <div className="col-md-3" data-aos="zoom-in" data-aos-delay="250">
              <i className="bi bi-graph-up fs-1 text-orange mb-3"></i>
              <h6 className="text-secondary fw-semibold">Proven Industry Success</h6>
            </div>
          </div>
        </div>

        
        <div className="business-value text-center mt-5" data-aos="fade-up" data-aos-delay="250">
          <h4 className="text-gradient-orange mb-3"><i className="bi bi-rocket-takeoff-fill"></i> Business Value</h4>
          <p className="text-secondary opacity-90 mx-auto" style={{ "maxWidth": "700px" }}>
            Unlock scalability, agility, and operational efficiency through cloud architectures designed
            to accelerate business growth and innovation.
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
          <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
            Talk to Our Cloud Experts
            <i className="bi bi-cloud-check-fill"></i>
          </a>

        </div>

      </div>
    </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
