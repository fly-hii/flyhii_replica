import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

kickoff_jsx = """
      <section className="kick-off-custom-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container py-5" data-aos="fade-up">
          <div className="row mb-5">
            <div className="col-12 text-center">
              <h2 className="fw-bold text-dark" style={{ fontSize: '2.5rem' }}>
                Kick off AI projects in 2-4 weeks.
              </h2>
            </div>
          </div>

          <div className="row gy-5 justify-content-center">
            
            {/* Left Column: Avatars */}
            <div className="col-lg-3 text-center text-lg-start d-flex flex-column align-items-center align-items-lg-start pe-lg-4">
              <div className="avatar-group d-flex mb-4">
                <img src="https://i.pravatar.cc/150?img=11" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 }} />
                <img src="https://i.pravatar.cc/150?img=5" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 }} />
                <img src="https://i.pravatar.cc/150?img=12" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 }} />
              </div>
              <h5 className="fw-bold text-dark mb-3 text-center text-lg-start" style={{ fontSize: '1.2rem', lineHeight: '1.4' }}>
                We have reps<br/>across the US.
              </h5>
              <p className="text-secondary opacity-90 text-center text-lg-start" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                Speak with a client<br/>engagement specialist<br/>near you.
              </p>
            </div>

            {/* Right Column: Timeline */}
            <div className="col-lg-7 ps-lg-5">
              <div className="custom-timeline position-relative pb-4">
                
                {/* Vertical Dotted Line */}
                <div className="position-absolute" style={{ left: '23px', top: '48px', bottom: '60px', borderLeft: '2px dashed #ced4da', zIndex: 0 }}></div>
                
                {/* Curved Elbow connecting to Button */}
                <div className="position-absolute" style={{ left: '23px', bottom: '30px', height: '30px', width: '25px', borderLeft: '2px dashed #ced4da', borderBottom: '2px dashed #ced4da', borderBottomLeftRadius: '15px', zIndex: 0 }}></div>

                {/* Step 1 */}
                <div className="timeline-step d-flex mb-5 position-relative" style={{ zIndex: 1 }}>
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#ff7a00' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff7a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                    </svg>
                  </div>
                  <div className="content ms-4 ps-2">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.3rem' }}>Discuss solutions and decide team structure.</h4>
                    <p className="text-secondary m-0" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                      Tell us more about your needs. We'll discuss the best-fit solutions and team structure based on your success metrics, timeline, budget, and required skill sets.
                    </p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="timeline-step d-flex mb-5 position-relative" style={{ zIndex: 1 }}>
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#ff7a00' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff7a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="18" cy="5" r="3"></circle>
                      <circle cx="6" cy="12" r="3"></circle>
                      <circle cx="18" cy="19" r="3"></circle>
                      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
                      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
                    </svg>
                  </div>
                  <div className="content ms-4 ps-2">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.3rem' }}>Onboard your team and get to work.</h4>
                    <p className="text-secondary m-0" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                      With project specifications finalized, we select your team. We're able to onboard developers and assemble dedicated teams in 2-4 weeks after signature.
                    </p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="timeline-step d-flex mb-5 position-relative" style={{ zIndex: 1 }}>
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#ff7a00' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff7a00" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                      <polyline points="17 6 23 6 23 12"></polyline>
                    </svg>
                  </div>
                  <div className="content ms-4 ps-2">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.3rem' }}>We track performance on an ongoing basis.</h4>
                    <p className="text-secondary m-0" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                      We continually monitor our teams' work to make sure they're meeting your quantity and quality of work standards at all times.
                    </p>
                  </div>
                </div>

                {/* Button connected to dotted line */}
                <div className="position-relative" style={{ zIndex: 1, paddingLeft: '48px' }}>
                  <button onClick={showCalendar} className="btn text-white fw-bold px-4 py-3 rounded-2 shadow-sm border-0" style={{ backgroundColor: '#ff7a00', fontSize: '1.1rem' }}>
                    Schedule a Call with Our Team
                  </button>
                </div>
                
              </div>
            </div>

          </div>
        </div>
      </section>
"""

target_str = "</>"
if target_str in content:
    parts = content.rsplit(target_str, 1)
    new_content = parts[0] + kickoff_jsx + "\n    </>" + parts[1]
    
    with open(filepath, "w") as f:
        f.write(new_content)
    print("Successfully appended Kick-off section.")
else:
    print("Error: Could not find closing </> tag.")
