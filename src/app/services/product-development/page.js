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
          subject: "Service Quote Request - End-to-end Application Engineering | Flyhii Solutions Private Limited",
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
          <li className="breadcrumb-item active current">Full-Stack Application Engineering</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper">
      <h1>End-to-end Application Engineering</h1>
      <p>End-to-end application engineering with full-stack development across AI, Python, Java, and MERN stacks.</p>
    </div>
  </div>

  
  <section id="service-details" className="service-details section">
    <div className="container" data-aos="fade-up" data-aos-delay="100">
      <div className="row gy-4">

        
        <div className="col-lg-8">
          <div className="service-content">

            <h2>End-to-End Development, Seamless Integration</h2>
            <p className="lead">End-to-end application engineering combining AI, backend engineering, and modern front-ends.</p>

            <div className="service-image" data-aos="fade-up" data-aos-delay="200">
              <img src="/assets/img/services/product-developments.jpg"
                   alt="Full-Stack Development" className="img-fluid rounded" />
            </div>

            <p>Our expert team ensures flawless integration between front-end, back-end, and database systems.</p>

            
            <div className="service-features" data-aos="fade-up" data-aos-delay="300">
              <h4>What’s Included</h4>
              <div className="row gy-3">
                <div className="col-md-6">
                  <div className="feature-item">
                    <i className="bi bi-robot flex-shrink-0"></i>
                    <div>
                      <h5>AI Integration & Model Deployment</h5>
                      <p>Integrate ML models into production-ready applications.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item">
                    <i className="bi bi-code-slash flex-shrink-0"></i>
                    <div>
                      <h5>Python & Java Backend Engineering</h5>
                      <p>Build scalable APIs and secure backend systems.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item">
                    <i className="bi bi-layers flex-shrink-0"></i>
                    <div>
                      <h5>MERN Front-Ends</h5>
                      <p>Create modern React-based applications.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item">
                    <i className="bi bi-cloud-arrow-up flex-shrink-0"></i>
                    <div>
                      <h5>CI/CD, Cloud & Observability</h5>
                      <p>Deploy with Kubernetes, Docker, and CI/CD pipelines.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            
            <div className="service-process mt-5" data-aos="fade-up" data-aos-delay="400">
              <h4>Our Development Process</h4>
              <div className="process-steps">

                <div className="step-item">
                  <div className="step-number"><i className="bi bi-lightbulb"></i></div>
                  <div className="step-content">
                    <h5>1. Planning & Design</h5>
                    <p>Understand client goals, define architecture, and craft intuitive UI/UX wireframes tailored to business needs.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number"><i className="bi bi-code"></i></div>
                  <div className="step-content">
                    <h5>2. Full-Stack Development</h5>
                    <p>Develop robust front-end and back-end systems using modern frameworks and secure coding practices.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number"><i className="bi bi-check2-circle"></i></div>
                  <div className="step-content">
                    <h5>3. Testing & Optimization</h5>
                    <p>Perform rigorous unit, integration, and load testing to ensure reliability, scalability, and security.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number"><i className="bi bi-rocket-takeoff"></i></div>
                  <div className="step-content">
                    <h5>4. Deployment & Launch</h5>
                    <p>Deploy applications seamlessly and provide continuous monitoring, updates, and performance tuning.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number"><i className="bi bi-gear"></i></div>
                  <div className="step-content">
                    <h5>5. Maintenance & Evolution</h5>
                    <p>Monitoring, updates, scaling, feature enhancements, and long-term support for sustained performance and adaptability.</p>
                  </div>
                </div>

              </div>
            </div>


          </div>
        </div>

        
        <div className="col-lg-4">
          <div className="sidebar" data-aos="fade-up" data-aos-delay="200">

            <div className="service-info">
              <h4>Service Details</h4>
              <ul className="service-facts">
                <li><span className="fact-label">Duration:</span><span className="fact-value">Project-Based</span></li>
                <li><span className="fact-label">Delivery:</span><span className="fact-value">Custom Web Application</span></li>
                <li><span className="fact-label">Team Size:</span><span className="fact-value">4-10 Engineers</span></li>
                <li><span className="fact-label">Support:</span><span className="fact-value">24/7 Support</span></li>
              </ul>
            </div>

            <div className="service-testimonial">
              <div className="testimonial-content">
                <p>"Flyhii delivered our enterprise platform with exceptional quality."</p>
                <div className="testimonial-author">
                  <img src="/assets/img/person/Bhavya_pilliboina.jpg" alt="Bhavya Pilliboina" className="author-image" />
                  <div className="author-info">
                    <h5>Bhavya Pilliboina</h5>
                    <span>Project Manager</span>
                  </div>
                </div>
              </div>
            </div>

            
            <div className="inquiry-form" id="inquiry-form">
              <h4>Request a Project Quote</h4>
              
            <form onSubmit={handleQuoteSubmit} className="php-email-form">
              <div className="form-group mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Your Name"
                  value={quoteData.name}
                  onChange={handleQuoteChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Your Email"
                  value={quoteData.email}
                  onChange={handleQuoteChange}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  placeholder="Your Phone"
                  value={quoteData.phone}
                  onChange={handleQuoteChange}
                />
              </div>
              <div className="form-group mb-4">
                <textarea
                  className="form-control"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your project requirements..."
                  value={quoteData.message}
                  onChange={handleQuoteChange}
                  required
                ></textarea>
              </div>

              <div className="my-3">
                {quoteStatus.loading && <div className="loading" style={{ display: "block" }}>Loading</div>}
                {quoteStatus.error && (
                  <div className="error-message" style={{ display: "block" }}>
                    {quoteStatus.error}
                  </div>
                )}
                {quoteStatus.success && (
                  <div className="sent-message" style={{ display: "block" }}>
                    Your quote request has been sent. Thank you!
                  </div>
                )}
              </div>

              <button type="submit" className="btn-submit w-100" disabled={quoteStatus.loading}>
                Request Quote
              </button>
            </form>
  
            </div>

          </div>
        </div>

      </div>
    </div>
  </section>

  
<section className="service-audience section mt-5" data-aos="fade-up" data-aos-delay="150">
  <div className="container text-center">

    <div className="section-header mb-5">
      <h2 className="fw-bold" style={{ "color": "#ff7a00" }}>Who This Service Is For</h2>
      <p className="mx-auto" style={{ "maxWidth": "700px" }}>
        A perfectly tailored development service for every modern business.
      </p>
    </div>

    <div className="row gy-4 justify-content-center">

      <div className="col-md-6 col-lg-3 d-flex justify-content-center">
        <div className="audience-card p-4 text-center">
          <img src="/assets/img/services/Start ups.png" className="img-fluid rounded mb-3 audience-img" />
          <h5 className="fw-bold" style={{ "color": "#ff7a00" }}>Startups</h5>
          <p className="small">Looking to build MVPs from scratch.</p>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 d-flex justify-content-center">
        <div className="audience-card p-4 text-center">
          <img src="/assets/img/services/AI Driven Companies.png" className="img-fluid rounded mb-3 audience-img" />
          <h5 className="fw-bold" style={{ "color": "#ff7a00" }}>Enterprises</h5>
          <p className="small">Needing custom dashboards or SaaS.</p>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 d-flex justify-content-center">
        <div className="audience-card p-4 text-center">
          <img src="/assets/img/services/AI Driven Companies (1).png" className="img-fluid rounded mb-3 audience-img" />
          <h5 className="fw-bold" style={{ "color": "#ff7a00" }}>AI-Driven Companies</h5>
          <p className="small">Teams integrating AI/ML systems.</p>
        </div>
      </div>

      <div className="col-md-6 col-lg-3 d-flex justify-content-center">
        <div className="audience-card p-4 text-center">
          <img src="/assets/img/services/Growing Business.png" className="img-fluid rounded mb-3 audience-img" />
          <h5 className="fw-bold" style={{ "color": "#ff7a00" }}>Growing Businesses</h5>
          <p className="small">Needing scalable and secure systems.</p>
        </div>
      </div>

    </div>

    
    <div className="mt-5 text-center">
      <a  className="btn btn-orange-theme" href="#" onClick={showCalendar}>
        Contact Us for Product development
        <i className="bi bi-gear-wide-connected"></i>
      </a>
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
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .btn-orange-theme:hover,
    .btn-orange-theme:focus {
      background: linear-gradient(90deg, #ff7a00 0%, #ff8a1a 100%);
      box-shadow: 0 8px 24px rgba(255, 140, 40, 0.25);
      transform: translateY(-2px) scale(1.04);
      text-decoration: none;
    }

    .btn-orange-theme .bi {
      margin-left: 0.5em;
      font-size: 1.2em;
      vertical-align: middle;
    }
  `}</style>
</section>
    </>
  );
}
