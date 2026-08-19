import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

why_choose_jsx = """
      <section className="why-choose-custom-section py-5 bg-white">
        <div className="container" data-aos="fade-up">
          <div className="row gy-5">
            {/* Left Column */}
            <div className="col-lg-5 pe-lg-5">
              <h6 className="text-uppercase fw-bold text-secondary mb-4" style={{ letterSpacing: '0.1em', fontSize: '0.85rem' }}>
                OUR AI DEVELOPMENT TEAM
              </h6>
              
              <div className="d-flex align-items-center mb-4">
                <div className="avatar-group d-flex">
                  <img src="https://i.pravatar.cc/150?img=32" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 }} />
                  <img src="https://i.pravatar.cc/150?img=12" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 }} />
                  <img src="https://i.pravatar.cc/150?img=47" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 }} />
                  <img src="https://i.pravatar.cc/150?img=14" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 }} />
                  <img src="https://i.pravatar.cc/150?img=68" alt="Dev" className="rounded-circle border border-2 border-white shadow-sm" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 }} />
                </div>
                <div className="ms-3 lh-sm">
                  <span className="fw-bold text-dark d-block" style={{ fontSize: '0.9rem' }}>Backed by</span>
                  <span className="fw-bolder text-dark" style={{ fontSize: '0.9rem' }}>50+ devs</span>
                </div>
              </div>

              <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.4rem', lineHeight: '1.2' }}>
                Why tech leaders choose our AI development teams:
              </h2>
              
              <p className="text-dark opacity-75 mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                We help organizations move from experimentation to execution, transforming AI prototypes into production-ready solutions. Backed by deep expertise, our teams deliver enterprise-grade solutions that integrate with your existing systems.
              </p>

              <a href="#" className="btn text-white fw-bold px-4 py-3 rounded-2 shadow-sm" style={{ backgroundColor: '#10B981', fontSize: '1.05rem' }}>
                Speak With Our Team
              </a>
            </div>

            {/* Right Column */}
            <div className="col-lg-7 ps-lg-4">
              <div className="row g-3 mb-3">
                <div className="col-md-4">
                  <div className="card h-100 border-2 rounded-3 p-4" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                    <div className="icon mb-4">
                      <i className="bi bi-patch-check fs-4" style={{ color: '#ff7a00' }}></i>
                    </div>
                    <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Top 1% Senior AI Talent</h5>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card h-100 border rounded-3 p-4" style={{ borderColor: '#e5e7eb', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                    <div className="icon mb-4">
                      <i className="bi bi-grid-1x2 fs-4" style={{ color: '#ff7a00', opacity: 0.6 }}></i>
                    </div>
                    <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Production-Grade AI Delivery</h5>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="card h-100 border rounded-3 p-4" style={{ borderColor: '#e5e7eb', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                    <div className="icon mb-4">
                      <i className="bi bi-lock fs-4" style={{ color: '#ff7a00', opacity: 0.6 }}></i>
                    </div>
                    <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Security, Governance, and Compliance</h5>
                  </div>
                </div>
              </div>
              
              <div className="card border-2 rounded-3 p-4" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                <p className="text-dark m-0 opacity-80" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                  Our AI experts have an average of 8+ years of experience in data science, machine learning techniques, multi-layered neural networks, and other disciplines vital to providing exceptional AI development services. Every engineer passes a multi-stage evaluation covering multiple aspects of AI model architecture and development. We have a large talent pool and work on multiple engagements at any given time, allowing our engineers to develop highly specialized skill sets for specific AI projects.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
"""

# Find the end of the return block to insert this right before `</>`
target_str = "</>"
if target_str in content:
    parts = content.rsplit(target_str, 1)
    new_content = parts[0] + why_choose_jsx + "\n    </>" + parts[1]
    
    with open(filepath, "w") as f:
        f.write(new_content)
    print("Successfully appended Why Choose Us section.")
else:
    print("Error: Could not find closing </> tag.")
