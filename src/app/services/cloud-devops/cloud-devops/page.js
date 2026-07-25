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
          subject: "Service Quote Request - Cloud & DevOps | Flyhii Solutions Private Limited",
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
      <div className="page-title" data-aos="fade-down">
      <div className="breadcrumbs">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/"><i className="bi bi-house"></i> Home</a></li>
            <li className="breadcrumb-item"><a href="/#services">Services</a></li>
            <li className="breadcrumb-item active current">Cloud & DevOps</li>
          </ol>
        </nav>
      </div>
      <div className="title-wrapper text-center mt-3">
        <h1 className="animate-fadeup">Cloud & DevOps</h1>
        <p className="opacity-90">Redefining enterprise agility with next-generation cloud and DevOps automation powered by AI, reliability, and scalability.</p>
      </div>
    </div>

    
  
 <section className="service-intro section" style={{ "padding": "4rem 0", "borderBottom": "1px solid rgba(255,122,0,0.10)", "background": "var(--flyhii-dark)" }}>
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center gy-4">
          <div className="col-lg-7" data-aos="fade-right">
            <h2 className="text-gradient-orange mb-3" >About Flyhii & Vision for Cloud Transformation</h2>
            <p className="lead opacity-90" style={{ "fontSize": "1.25rem", "marginBottom": "2rem" }}>Flyhii Cloud is built to redefine how enterprises monitor, automate, and scale their cloud infrastructure. With an AI-first approach, Flyhii transforms IT operations into autonomous, data-driven ecosystems.</p>
            <p style={{ "fontSize": "1.1rem" }}>Our mission is to simplify complex hybrid environments, reduce downtime, and deliver resilient digital experiences. Designed for agility and scalability, Flyhii bridges the gap between innovation and reliability — enabling every business to operate seamlessly across clouds.</p>
            <a href="#service-tabs" className="btn btn-orange-theme mt-4" style={{ "padding": "0.75rem 2rem" }}>Explore Our Capabilities <i className="bi bi-arrow-right-circle"></i></a>
          </div>
          <div className="col-lg-5 text-center" data-aos="fade-left">
            <img src="/assets/img/services/cloudser.png" alt="Cloud & DevOps" className="img-fluid rounded shadow-lg hover-scale" style={{ "maxWidth": "350px" }} />
          </div>
        </div>
      </div>
    </section>

    
<section className="section flyhii-dark-section py-5" data-aos="fade-up">
  <div className="container">
    <div className="section-header text-center mb-5">
      <h2 className="text-gradient-orange fw-bold">Our Core Capabilities</h2>
      <p className="lead text-light opacity-85">
        We specialize in optimizing infrastructure and enhancing delivery through next-generation Cloud & DevOps practices.
      </p>
    </div>

    
    <div className="row gy-4">
      
      <div className="col-md-6" data-aos="fade-right" data-aos-delay="50">
        <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
          <i className="bi bi-cpu flex-shrink-0 feature-icon"></i>
          <div>
            <h5 className="text-white fw-semibold mb-2">AI-Powered Intelligence & Automation (AWS)</h5>
            <p className="text-light opacity-85 mb-0">
              Unlock the power of Artificial Intelligence and Machine Learning with AWS. Flyhii Solutions helps businesses leverage Amazon Bedrock, SageMaker, and other AI services to automate decision-making, enhance customer experiences, and uncover valuable insights from data.
              <a href="AI-Powered-Intelligence" className="service-link">
                <span> Learn More</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>

      
      <div className="col-md-6" data-aos="fade-left" data-aos-delay="100">
        <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
          <i className="bi bi-cloud-upload flex-shrink-0 feature-icon"></i>
          <div>
            <h5 className="text-white fw-semibold mb-2">Cloud Migration & Management (AWS, Azure, GCP)</h5>
            <p className="text-light opacity-85 mb-0">
              Seamless transition and expert management across major cloud platforms for agility and uptime.
              <a href="Cloud-migration-management" className="service-link">
                <span> Learn More</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>

      
      <div className="col-md-6" data-aos="fade-right" data-aos-delay="200">
        <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
          <i className="bi bi-gear-wide-connected flex-shrink-0 feature-icon"></i>
          <div>
            <h5 className="text-white fw-semibold mb-2">Infra with DevOps Management</h5>
            <p className="text-light opacity-85 mb-0">
              Automated integration and delivery pipelines ensuring faster, reliable, and consistent software releases.
              <a href="Infra-with-DevOps-Management" className="service-link">
                <span> Learn More</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>

      
      <div className="col-md-6" data-aos="fade-left" data-aos-delay="300">
        <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
          <i className="bi bi-code-square flex-shrink-0 feature-icon"></i>
          <div>
            <h5 className="text-white fw-semibold mb-2">Infrastructure as Code (IaC)</h5>
            <p className="text-light opacity-85 mb-0">
              Managing and provisioning infrastructure through code for consistency and scalability.
              <a href="Infrastructure-as-Code" className="service-link">
                <span> Learn More</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>

    
    <div className="row justify-content-center pt-3 pb-3" data-aos="fade-up" data-aos-delay="400">
      <div className="col-md-6">
        <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
          <i className="bi bi-graph-up-arrow flex-shrink-0 feature-icon"></i>
          <div>
            <h5 className="text-white fw-semibold mb-2">Unified Observability & Alerting</h5>
            <p className="text-light opacity-85 mb-0">
              Proactive monitoring and robust alerting systems for maximum uptime and performance.
              <a href="Unified-Observability" className="service-link">
                <span> Learn More</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <style>{`
    /* ✨ Clean Orange Icons (No Background) */
    .feature-icon {
      font-size: 2rem;
      color: #ff7a00;
      margin-right: 14px;
    }

    .service-link {
      color: #ff7a00;
      font-weight: 500;
      text-decoration: none;
      transition: color 0.3s ease;
    }

    .service-link:hover {
      color: #fff;
    }

    .bg-glass-dark {
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 16px;
      transition: all 0.4s ease;
      padding: 1.8rem; /* extra inner padding */
    }

    .bg-glass-dark:hover {
      transform: translateY(-4px);
      border-color: rgba(255, 122, 0, 0.3);
      box-shadow: 0 0 18px rgba(255, 122, 0, 0.25);
    }
  `}</style>
</section>







    
    

    
    

    
    
      
      

  





    
<section className="section flyhii-dark-section" data-aos="fade-up">
  <div className="container">
    <div className="section-header text-center mb-5">
      <h2 className="text-gradient-orange">Backup, Recovery & Integrations</h2>
      <p className="lead text-light opacity-90">
        Flyhii ensures business continuity and unified collaboration through resilient cloud infrastructure and powerful ecosystem integrations.
      </p>
    </div>

    <div className="row gy-4">
      
      <div className="col-lg-6" data-aos="fade-right">
        <div className="theme-card enhanced-card h-100 p-4 rounded-4 position-relative overflow-hidden">
          <div className="icon-circle mb-3">
            <i className="bi bi-shield-check fs-2"></i>
          </div>
          <h3 className="text-orange">Backup, Recovery & Resilience Management</h3>
          <ul className="custom-list mt-3">
            <li>Multi-region backups and disaster recovery</li>
            <li>Continuous data protection and failover</li>
            <li>Predictive analytics for recovery optimization</li>
            <li>Compliance-aligned recovery strategies</li>
          </ul>
        </div>
      </div>

      
      <div className="col-lg-6" data-aos="fade-left">
        <div className="theme-card enhanced-card h-100 p-4 rounded-4 position-relative overflow-hidden">
          <div className="icon-circle mb-3">
            <i className="bi bi-diagram-3 fs-2"></i>
          </div>
          <h3 className="text-orange">Integrations & Partner Ecosystem</h3>
          <ul className="custom-list mt-3">
            <li>Plug-and-play connectors for AI, observability, and security</li>
            <li>Open APIs for custom workflows</li>
            <li>Unified visibility and interoperability</li>
            <li>Reduced context switching across teams</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <style>{`
    /* ✨ Enhanced cards (using existing Flyhii color variables only) */
    .enhanced-card {
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.05);
      transition: all 0.4s ease;
    }
    .enhanced-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 0 18px rgba(255, 122, 0, 0.25);
      border-color: rgba(255, 122, 0, 0.3);
    }

    /* ✨ Icon style */
    .icon-circle {
      width: 60px;
      height: 60px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(90deg, var(--flyhii-orange-light), var(--flyhii-orange));
      color: #fff;
      box-shadow: 0 0 12px rgba(255, 122, 0, 0.3);
      transition: transform 0.4s ease, box-shadow 0.4s ease;
    }
    .enhanced-card:hover .icon-circle {
      transform: rotate(8deg) scale(1.05);
      box-shadow: 0 0 18px rgba(255, 122, 0, 0.5);
    }

    /* ✨ List enhancement */
    .custom-list {
      list-style: none;
      padding: 0;
    }
    .custom-list li {
      padding-left: 1.5rem;
      position: relative;
      margin-bottom: 10px;
      color: #ddd;
    }
    .custom-list li::before {
      content: "›";
      position: absolute;
      left: 0;
      color: var(--flyhii-orange);
      font-weight: bold;
    }

    /* ✨ Responsive layout tweak */
    @media (max-width: 991px) {
      .icon-circle {
        width: 50px;
        height: 50px;
      }
      .enhanced-card h3 {
        font-size: 1.2rem;
      }
    }
  `}</style>
</section>

   
    
<section className="section flyhii-dark-section py-5" data-aos="fade-up">
  <div className="container text-center">
    <div className="section-header mb-5">
      <h2 className="text-gradient-orange fw-bold">What Our Clients Say</h2>
      <p className="lead text-light opacity-90">
        We take pride in transforming businesses with intelligent cloud solutions and automation excellence.
      </p>
    </div>

    <div className="service-testimonial mx-auto" style={{ "maxWidth": "700px" }}>
      <div className="testimonial-content p-4 rounded-4 shadow-lg position-relative" style={{ "background": "rgba(255, 255, 255, 0.04)", "border": "1px solid rgba(255, 122, 0, 0.2)" }}>
        <p className="fst-italic text-light opacity-90 mb-4">
          "Flyhii delivered a seamless cloud migration and set up our CI/CD pipeline flawlessly.
          Our deployment time is now <strong className="text-orange">80% faster</strong>!"
        </p>

        <div className="testimonial-author d-flex align-items-center justify-content-center gap-3">
          <img src="/assets/img/person/yassu.png" alt="Yashwanth Bonthu" className="author-image rounded-circle border border-2 border-orange" style={{ "width": "70px", "height": "70px", "objectFit": "cover" }} />
          <div className="author-info text-start">
            <h5 className="text-white mb-1">Yashwanth Bonthu</h5>
            <span className="text-light opacity-80 small">Project Manager</span>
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
                Contact Us for Cloud Services
                <i className="bi bi-gear-wide-connected"></i>
              </a></div>
</section>
    </>
  );
}
