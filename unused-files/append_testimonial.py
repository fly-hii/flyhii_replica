import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

testimonial_jsx = """
      <section className="testimonial-custom-section py-5 bg-white">
        <div className="container" data-aos="fade-up">
          <div className="row align-items-center gy-4">
            
            {/* Left Column: Big Quote */}
            <div className="col-lg-6 pe-lg-5">
              <div className="d-flex align-items-start">
                <span className="text-orange me-3" style={{ fontSize: '4rem', lineHeight: '0.8', fontFamily: 'serif', fontWeight: 'bold', color: '#ff7a00' }}>
                  “
                </span>
                <h2 className="fw-bold text-dark m-0" style={{ fontSize: '2rem', lineHeight: '1.4' }}>
                  Their engineers perform at very high standards. We've had a strong relationship for almost 7 years."
                </h2>
              </div>
            </div>

            {/* Right Column: Person Card */}
            <div className="col-lg-6 ps-lg-5">
              <div className="d-flex flex-column align-items-end">
                <div className="testimonial-card position-relative bg-light rounded-4 d-flex align-items-center p-4 w-100" style={{ minHeight: '160px', overflow: 'visible' }}>
                  <div className="w-50">
                    <h5 className="fw-bold text-dark mb-1">Bhavya Pilliboina</h5>
                    <p className="text-secondary small mb-3">Project Manager</p>
                    <div className="company-logo text-danger fw-bold fs-5">
                      <i className="bi bi-layers-fill me-2"></i>Flyhii
                    </div>
                  </div>
                  
                  {/* Person Image overlapping the box */}
                  <div className="w-50 position-relative h-100">
                    <img 
                      src="/assets/img/person/Bhavya_pilliboina.jpg" 
                      alt="Bhavya Pilliboina" 
                      className="position-absolute"
                      style={{ 
                        right: '-10px', 
                        bottom: '-25px', 
                        height: '200px', 
                        width: 'auto', 
                        objectFit: 'contain',
                        zIndex: 1
                      }} 
                    />
                  </div>
                </div>

                <div className="mt-3 text-end w-100 pe-2">
                  <a href="#" className="text-dark text-decoration-none fw-semibold">
                    Watch Bhavya's Testimonial <i className="bi bi-play-circle text-orange ms-1 fs-5 align-middle" style={{ color: '#ff7a00' }}></i>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Divider & Text */}
          <div className="row mt-5 pt-4 border-top">
            <div className="col-lg-10 mx-auto text-center">
              <p className="text-secondary opacity-90" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                The best partnerships are the ones you don't have to worry about. We deliver the kind of technical execution and reliability that builds long-term trust. It's why clients consistently praise our work quality and performance.
              </p>
            </div>
          </div>

        </div>
      </section>
"""

# Find the end of the hero section to insert this right after it
target_str = "</section>"
if target_str in content:
    parts = content.split(target_str, 1)
    new_content = parts[0] + target_str + "\n" + testimonial_jsx + parts[1]
    
    with open(filepath, "w") as f:
        f.write(new_content)
    print("Successfully appended testimonial section.")
else:
    print("Error: Could not find closing section tag.")
