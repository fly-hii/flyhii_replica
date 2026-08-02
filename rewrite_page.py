import os

filepath = 'src/app/services/product-development/page.js'

with open(filepath, 'r') as f:
    content = f.read()

# We will just write a fully refactored return block.
new_return = """  return (
    <>
      <div className="page-title text-center" data-aos="fade-down">
        <div className="breadcrumbs mb-3">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb justify-content-center">
              <li className="breadcrumb-item"><a href="/"><i className="bi bi-house-door"></i> Home</a></li>
              <li className="breadcrumb-item"><a href="/#services">Services</a></li>
              <li className="breadcrumb-item active current">Full-Stack Application Engineering</li>
            </ol>
          </nav>
        </div>
        <div className="title-wrapper">
          <h1 className="fw-bold animate-fadeup text-gradient-orange">End-to-end Application Engineering</h1>
          <p className="mt-2 text-secondary opacity-90 animate-fadeup" style={{ animationDelay: "0.1s" }}>
            End-to-end application engineering with full-stack development across AI, Python, Java, and MERN stacks.
          </p>
        </div>
      </div>

      <section id="service-details" className="service-details section bg-light py-5">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-5">
            <div className="col-lg-8">
              <div className="service-content">
                <h2 className="fw-bold mb-4">End-to-End Development, Seamless Integration</h2>
                <p className="lead text-secondary opacity-90">
                  End-to-end application engineering combining AI, backend engineering, and modern front-ends.
                </p>

                <div className="service-image my-4" data-aos="fade-up" data-aos-delay="200">
                  <img src="/assets/img/services/product-developments.jpg"
                       alt="Full-Stack Development" className="img-fluid rounded-4 shadow-sm w-100" />
                </div>

                <p className="text-secondary opacity-90 mb-5">
                  Our expert team ensures flawless integration between front-end, back-end, and database systems, delivering highly scalable and maintainable products.
                </p>

                <div className="service-features mb-5" data-aos="fade-up" data-aos-delay="300">
                  <h4 className="fw-bold mb-4 text-dark">What's Included</h4>
                  <div className="row gy-4">
                    <div className="col-md-6">
                      <div className="feature-item d-flex align-items-start bg-white shadow-sm border rounded-4 p-4 h-100 transition-all hover-lift">
                        <i className="bi bi-robot flex-shrink-0 text-primary-orange fs-2 me-3"></i>
                        <div>
                          <h5 className="text-dark fw-semibold mb-2">AI Integration & Model Deployment</h5>
                          <p className="text-secondary opacity-85 mb-0 small">Integrate ML models into production-ready applications with robust APIs.</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="feature-item d-flex align-items-start bg-white shadow-sm border rounded-4 p-4 h-100 transition-all hover-lift">
                        <i className="bi bi-code-slash flex-shrink-0 text-primary-orange fs-2 me-3"></i>
                        <div>
                          <h5 className="text-dark fw-semibold mb-2">Python & Java Backend Engineering</h5>
                          <p className="text-secondary opacity-85 mb-0 small">Build highly scalable APIs, microservices, and secure backend systems.</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="feature-item d-flex align-items-start bg-white shadow-sm border rounded-4 p-4 h-100 transition-all hover-lift">
                        <i className="bi bi-layers flex-shrink-0 text-primary-orange fs-2 me-3"></i>
                        <div>
                          <h5 className="text-dark fw-semibold mb-2">MERN Front-Ends</h5>
                          <p className="text-secondary opacity-85 mb-0 small">Create modern, responsive, and dynamic React-based web applications.</p>
                        </div>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="feature-item d-flex align-items-start bg-white shadow-sm border rounded-4 p-4 h-100 transition-all hover-lift">
                        <i className="bi bi-cloud-arrow-up flex-shrink-0 text-primary-orange fs-2 me-3"></i>
                        <div>
                          <h5 className="text-dark fw-semibold mb-2">CI/CD, Cloud & Observability</h5>
                          <p className="text-secondary opacity-85 mb-0 small">Deploy seamlessly with Kubernetes, Docker, and automated CI/CD pipelines.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="service-process mt-5 pt-3" data-aos="fade-up" data-aos-delay="400">
                  <h4 className="fw-bold mb-4 text-dark">Our Development Process</h4>
                  <div className="process-timeline position-relative ps-4 border-start border-2 border-orange-light">
                    
                    <div className="timeline-item position-relative mb-4 pb-2">
                      <div className="timeline-icon position-absolute bg-white border border-2 border-orange text-orange rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", left: "-42px", top: "-4px" }}>
                        <i className="bi bi-1-circle-fill"></i>
                      </div>
                      <h5 className="text-dark fw-bold mb-1">Planning & Design</h5>
                      <p className="text-secondary opacity-85 small m-0">Understand client goals, define architecture, and craft intuitive UI/UX wireframes.</p>
                    </div>

                    <div className="timeline-item position-relative mb-4 pb-2">
                      <div className="timeline-icon position-absolute bg-white border border-2 border-orange text-orange rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", left: "-42px", top: "-4px" }}>
                        <i className="bi bi-2-circle-fill"></i>
                      </div>
                      <h5 className="text-dark fw-bold mb-1">Full-Stack Development</h5>
                      <p className="text-secondary opacity-85 small m-0">Develop robust front-end and back-end systems using modern frameworks.</p>
                    </div>

                    <div className="timeline-item position-relative mb-4 pb-2">
                      <div className="timeline-icon position-absolute bg-white border border-2 border-orange text-orange rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", left: "-42px", top: "-4px" }}>
                        <i className="bi bi-3-circle-fill"></i>
                      </div>
                      <h5 className="text-dark fw-bold mb-1">Testing & Optimization</h5>
                      <p className="text-secondary opacity-85 small m-0">Perform rigorous unit, integration, and load testing to ensure reliability.</p>
                    </div>
                    
                    <div className="timeline-item position-relative mb-4 pb-2">
                      <div className="timeline-icon position-absolute bg-white border border-2 border-orange text-orange rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", left: "-42px", top: "-4px" }}>
                        <i className="bi bi-4-circle-fill"></i>
                      </div>
                      <h5 className="text-dark fw-bold mb-1">Deployment & Launch</h5>
                      <p className="text-secondary opacity-85 small m-0">Deploy applications seamlessly and provide continuous monitoring.</p>
                    </div>

                    <div className="timeline-item position-relative">
                      <div className="timeline-icon position-absolute bg-white border border-2 border-orange text-orange rounded-circle d-flex align-items-center justify-content-center" style={{ width: "36px", height: "36px", left: "-42px", top: "-4px" }}>
                        <i className="bi bi-5-circle-fill"></i>
                      </div>
                      <h5 className="text-dark fw-bold mb-1">Maintenance & Evolution</h5>
                      <p className="text-secondary opacity-85 small m-0">Monitoring, scaling, feature enhancements, and long-term support.</p>
                    </div>

                  </div>
                </div>

              </div>
            </div>

            <div className="col-lg-4">
              <div className="sidebar" data-aos="fade-left" data-aos-delay="200">

                <div className="service-info bg-white shadow-sm border rounded-4 p-4 mb-4 transition-all hover-lift">
                  <h4 className="fw-bold text-dark mb-4 fs-5 border-bottom pb-2">Service Details</h4>
                  <ul className="service-facts list-unstyled m-0">
                    <li className="d-flex justify-content-between mb-3"><span className="text-secondary"><i className="bi bi-clock me-2 text-primary-orange"></i>Duration:</span><span className="fw-semibold text-dark">Project-Based</span></li>
                    <li className="d-flex justify-content-between mb-3"><span className="text-secondary"><i className="bi bi-box-seam me-2 text-primary-orange"></i>Delivery:</span><span className="fw-semibold text-dark">Web App</span></li>
                    <li className="d-flex justify-content-between mb-3"><span className="text-secondary"><i className="bi bi-people me-2 text-primary-orange"></i>Team:</span><span className="fw-semibold text-dark">4-10 Engineers</span></li>
                    <li className="d-flex justify-content-between"><span className="text-secondary"><i className="bi bi-headset me-2 text-primary-orange"></i>Support:</span><span className="fw-semibold text-dark">24/7 Support</span></li>
                  </ul>
                </div>

                <div className="service-testimonial bg-white shadow-sm border rounded-4 p-4 mb-4 transition-all hover-lift">
                  <div className="testimonial-content position-relative">
                    <i className="bi bi-quote position-absolute text-orange-light opacity-25" style={{ fontSize: "4rem", top: "-20px", left: "-10px", zIndex: 0 }}></i>
                    <p className="fst-italic text-secondary opacity-90 position-relative" style={{ zIndex: 1 }}>"Flyhii delivered our enterprise platform with exceptional quality."</p>
                    <div className="testimonial-author d-flex align-items-center gap-3 mt-4 pt-3 border-top position-relative" style={{ zIndex: 1 }}>
                      <img src="/assets/img/person/Bhavya_pilliboina.jpg" alt="Bhavya Pilliboina" className="rounded-circle border border-2 border-orange" style={{ width: "50px", height: "50px", objectFit: "cover" }} />
                      <div className="author-info">
                        <h6 className="text-dark fw-bold mb-0">Bhavya Pilliboina</h6>
                        <span className="text-secondary small" style={{ fontSize: "0.8rem" }}>Project Manager</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="inquiry-form bg-white shadow-sm border rounded-4 p-4 transition-all hover-lift" id="inquiry-form">
                  <h4 className="fw-bold text-dark mb-4 fs-5 text-center">Request a Quote</h4>
                  
                  <form onSubmit={handleQuoteSubmit} className="php-email-form">
                    <div className="form-group mb-3">
                      <input type="text" name="name" className="form-control rounded-pill px-3 py-2 bg-light border-0" placeholder="Your Name" value={quoteData.name} onChange={handleQuoteChange} required />
                    </div>
                    <div className="form-group mb-3">
                      <input type="email" name="email" className="form-control rounded-pill px-3 py-2 bg-light border-0" placeholder="Your Email" value={quoteData.email} onChange={handleQuoteChange} required />
                    </div>
                    <div className="form-group mb-3">
                      <input type="tel" name="phone" className="form-control rounded-pill px-3 py-2 bg-light border-0" placeholder="Your Phone" value={quoteData.phone} onChange={handleQuoteChange} />
                    </div>
                    <div className="form-group mb-4">
                      <textarea className="form-control rounded-4 px-3 py-3 bg-light border-0" name="message" rows={4} placeholder="Tell us about your project..." value={quoteData.message} onChange={handleQuoteChange} required></textarea>
                    </div>

                    <div className="my-3">
                      {quoteStatus.loading && <div className="text-center text-primary-orange small fw-bold mb-2">Loading...</div>}
                      {quoteStatus.error && <div className="text-center text-danger small fw-bold mb-2">{quoteStatus.error}</div>}
                      {quoteStatus.success && <div className="text-center text-success small fw-bold mb-2">Request sent. Thank you!</div>}
                    </div>

                    <button type="submit" className="btn btn-orange-theme w-100 rounded-pill py-2" disabled={quoteStatus.loading}>
                      Submit Request <i className="bi bi-arrow-right ms-1"></i>
                    </button>
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="service-audience section py-5 bg-white" data-aos="fade-up">
        <div className="container text-center">
          <div className="section-header mb-5">
            <h2 className="text-gradient-orange fw-bold">Who This Service Is For</h2>
            <p className="text-secondary opacity-90 mx-auto" style={{ maxWidth: "700px" }}>
              A perfectly tailored development service for every modern business.
            </p>
          </div>

          <div className="row gy-4 justify-content-center">
            {[
              { img: "Start ups.png", title: "Startups", desc: "Looking to build MVPs from scratch." },
              { img: "AI Driven Companies.png", title: "Enterprises", desc: "Needing custom dashboards or SaaS." },
              { img: "AI Driven Companies (1).png", title: "AI-Driven Cos.", desc: "Teams integrating AI/ML systems." },
              { img: "Growing Business.png", title: "Growing Biz", desc: "Needing scalable & secure systems." }
            ].map((item, i) => (
              <div className="col-md-6 col-lg-3 d-flex" key={i}>
                <div className="audience-card bg-light border rounded-4 p-4 text-center w-100 transition-all hover-lift hover-scale-img-wrapper">
                  <div className="overflow-hidden rounded-3 mb-3" style={{ height: "140px" }}>
                    <img src={`/assets/img/services/${item.img}`} className="img-fluid w-100 h-100 object-fit-cover hover-scale-img" alt={item.title} />
                  </div>
                  <h5 className="fw-bold text-dark mb-2">{item.title}</h5>
                  <p className="small text-secondary mb-0">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-3 text-center">
            <a className="btn btn-orange-theme rounded-pill px-4 py-2" href="#" onClick={showCalendar}>
              Contact Us for Product Development <i className="bi bi-calendar-event ms-2"></i>
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* ✨ Unified Enhancements ✨ */
        .text-primary-orange { color: #ff7a00; }
        .border-orange { border-color: #ff7a00 !important; }
        .border-orange-light { border-color: rgba(255, 122, 0, 0.2) !important; }
        .text-orange { color: #ff7a00 !important; }
        .text-orange-light { color: #ff7a00 !important; }
        
        .transition-all { transition: all 0.3s ease; }
        
        .hover-lift:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(255, 122, 0, 0.15) !important;
          border-color: rgba(255, 122, 0, 0.3) !important;
        }

        .hover-lift:hover .text-primary-orange,
        .hover-lift:hover .text-orange {
          color: #ff8a1a !important;
        }

        .hover-scale-img { transition: transform 0.4s ease; }
        .hover-scale-img-wrapper:hover .hover-scale-img { transform: scale(1.08); }

        .timeline-item:hover .timeline-icon {
          background-color: #ff7a00 !important;
          color: #fff !important;
          box-shadow: 0 0 15px rgba(255, 122, 0, 0.3);
        }

        .btn-orange-theme {
          background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
          color: #fff;
          border: none;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(255, 140, 40, 0.15);
          transition: background 0.3s, box-shadow 0.3s, transform 0.3s;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-orange-theme:hover, .btn-orange-theme:focus {
          background: linear-gradient(90deg, #ff7a00 0%, #ff8a1a 100%);
          box-shadow: 0 6px 18px rgba(255, 140, 40, 0.25);
          transform: translateY(-2px);
          color: #fff;
        }
      `}</style>
    </>
  );
}"""

start_idx = content.find('  return (')
if start_idx != -1:
    content = content[:start_idx] + new_return
    with open(filepath, 'w') as f:
        f.write(content)
    print("Rewrote page.js return block successfully.")
else:
    print("Could not find return block!")

