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
          subject: "Service Quote Request - AI Automation & RPA | Flyhii Solutions Private Limited",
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
          <li className="breadcrumb-item active current">AI Automation & RPA</li>
        </ol>
      </nav>
    </div>

    <div className="title-wrapper text-center">
      <h1>AI Automation & RPA</h1>
      <p>
        Intelligent AI + Low-Code Automation for smarter, faster and highly efficient business operations.
      </p>
    </div>
  </div>
  



  
  <section id="service-details" className="service-details section">
    <div className="container" data-aos="fade-up" data-aos-delay="100">

      <div className="row gy-5">

        
        <div className="col-lg-8">

          <div className="service-content">

            
            <h2 className="fw-bold">Intelligent AI Automation for Modern Businesses</h2>
            <p className="lead">
              Flyhii Solutions delivers custom automation using AI (OCR, NLP, ML) and low-code platforms like n8n, Make.com, Zapier, and UiPath — enabling you to eliminate repetitive tasks, reduce costs, and scale operations effortlessly.
            </p>

            <div className="service-image my-4" data-aos="fade-up" data-aos-delay="200">
              
              <img src="/assets/img/AI Automation (1).png" alt="AI Automation Solutions"
                className="img-fluid rounded" />
            </div>

            <p>
              Whether you're processing invoices, managing renewals, or automating workflows across teams, our AI-powered solutions
              integrate seamlessly with your existing systems to deliver accuracy, speed, and operational excellence.
            </p>



            
            <div className="service-features mt-5" data-aos="fade-up" data-aos-delay="300">
              <h3 className="fw-bold mb-4">What We Offer</h3>

              <div className="row gy-4">

                <div className="col-md-6">
                  <div className="feature-item d-flex">
                    <i className="bi bi-receipt flex-shrink-0"></i>
                    <div>
                      <h5>Receipt & Invoice Automation</h5>
                      <p>AI-powered OCR, validation, duplicate detection & ERP posting.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item d-flex">
                    <i className="bi bi-repeat flex-shrink-0"></i>
                    <div>
                      <h5>Renewals & Customer Lifecycle</h5>
                      <p>ML-based renewal predictions, reminders, pipelines & follow-ups.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item d-flex">
                    <i className="bi bi-diagram-3 flex-shrink-0"></i>
                    <div>
                      <h5>Workflow Automation</h5>
                      <p>Approvals, escalations, ticketing, API workflows & 3rd-party app integration.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item d-flex">
                    <i className="bi bi-file-earmark-text flex-shrink-0"></i>
                    <div>
                      <h5>Document Understanding</h5>
                      <p>Extract structured data from PDFs, images & handwritten forms.</p>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="feature-item d-flex">
                    <i className="bi bi-cpu flex-shrink-0"></i>
                    <div>
                      <h5>Custom AI Application Development</h5>
                      <p>AI copilots, chatbots, predictive models & cloud-ready microservices.</p>
                    </div>
                  </div>
                </div>

              </div>
            </div>



            
            <div className="mt-5" data-aos="fade-up" data-aos-delay="350">
  <h3 className="fw-bold mb-3">Low-Code / No-Code Tools We Work With</h3>

  <ul className="ps-0" style={{ "listStyle": "none" }}>

    <li className="d-flex mb-2">
      <i className="bi bi-diagram-3 me-2" style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>n8n</strong> – Open-source workflow automation</span>
    </li>

    <li className="d-flex mb-2">
      <i className="bi bi-intersect me-2"   style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>Make.com</strong> – Visual cross-app automation</span>
    </li>

    <li className="d-flex mb-2">
      <i className="bi bi-lightning-charge-fill me-2"  style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>Zapier</strong> – 5000+ SaaS app integrations</span>
    </li>

    <li className="d-flex mb-2">
      <i className="bi bi-robot me-2" style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>UiPath / Automation Anywhere</strong> – Enterprise RPA</span>
    </li>

    <li className="d-flex mb-2">
      <i className="bi bi-microsoft me-2" style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>Microsoft Power Automate</strong> – SharePoint/Office integration</span>
    </li>

    <li className="d-flex mb-2">
      <i className="bi bi-link-45deg me-2"  style={{ "color": "#ff6b00", "fontSize": "20px" }}></i>
      <span><strong>Pabbly Connect</strong> – Affordable SMB automation</span>
    </li>

  </ul>
</div>



            
            <div className="service-process mt-5" data-aos="fade-up" data-aos-delay="400">
              <h3 className="fw-bold mb-4">Our Automation Process</h3>

              <div className="process-steps">

                <div className="step-item">
                  <div className="step-number">01</div>
                  <div className="step-content">
                    <h5>Workflow Discovery</h5>
                    <p>We analyze your manual processes & identify automation opportunities.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">02</div>
                  <div className="step-content">
                    <h5>AI + Model Setup</h5>
                    <p>OCR, NLP & ML pipelines trained or integrated to achieve accuracy.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">03</div>
                  <div className="step-content">
                    <h5>Workflow Development</h5>
                    <p>We build n8n/Make/Zapier/UiPath flows and API integrations.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">04</div>
                  <div className="step-content">
                    <h5>Testing & Optimization</h5>
                    <p>Accuracy, speed, security & correctness validation.</p>
                  </div>
                </div>

                <div className="step-item">
                  <div className="step-number">05</div>
                  <div className="step-content">
                    <h5>Deployment & Support</h5>
                    <p>On-prem/cloud deployment + continuous enhancements.</p>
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
              <a  className="btn btn-orange-theme mt-4"  href="#" onClick={showCalendar}>
                Book a Free Automation Consultation
                <i className="bi bi-gear-wide-connected"></i>
              </a>
          

          </div>
        </div>





        
        <div className="col-lg-4">

          <div className="sidebar" data-aos="fade-up" data-aos-delay="200">

            
            <div className="service-info">
              <h4>Service Details</h4>
              <ul className="service-facts">
                <li><span className="fact-label">Duration:</span><span className="fact-value">Flexible</span></li>
                <li><span className="fact-label">Delivery:</span><span className="fact-value">End-to-End Automation</span></li>
                <li><span className="fact-label">Team Size:</span><span className="fact-value">4–8 Automation Experts</span></li>
                <li><span className="fact-label">Support:</span><span className="fact-value">24/7 Available</span></li>
              </ul>
            </div>


        

<div className="service-testimonial mt-4">
  <h3 className="fw-bold mb-3">What Our Clients Say</h3>

  <div className="testimonial-content">
    <p>
      "Flyhii Solutions transformed our operations with AI automation. Huge time savings and near-zero manual errors!"
    </p>

    <div className="testimonial-author d-flex align-items-center mt-3">
      <img src="/assets/img/person/Bhavya_pilliboina.jpg" className="author-image" alt="Client Image" />

      <div className="author-info ms-3">
        <h5 className="mb-0">Bhavya Pilliboina</h5>
                    <span>Project Manager</span>

        <span className="text-muted">Project Manager</span>
      </div>
    </div>
  </div>
</div>


            
            <div id="inquiry-form" className="inquiry-form">
              <h4>Get a Quote</h4>
              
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
    </>
  );
}
