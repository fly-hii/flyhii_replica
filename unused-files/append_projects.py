import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

projects_jsx = """
      <section className="projects-custom-section py-5 bg-white">
        <div className="container" data-aos="fade-up">
          <div className="row mb-5">
            <div className="col-lg-8">
              <h2 className="fw-bold text-dark mb-3" style={{ fontSize: '2.5rem' }}>
                Dozens of AI development projects delivered.
              </h2>
              <p className="text-dark opacity-75" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                We've provided AI development services across industries, ranging from predictive analytics enterprise platforms to consumer-oriented mobile apps with AI features. Our clients consider us a leading AI development company because we repeatedly deliver scalable, robust solutions.
              </p>
            </div>
          </div>

          <div className="row gy-4">
            
            {/* Card 1 */}
            <div className="col-lg-4 col-md-6">
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/AI Automation.jpg')" }}>
                <div className="project-card-overlay p-4 d-flex flex-column justify-content-between h-100">
                  <div className="badge-area">
                    <span className="badge bg-light text-dark fw-bold px-3 py-2 text-uppercase" style={{ letterSpacing: '1px' }}>Legal</span>
                  </div>
                  
                  <div className="content-area mt-auto">
                    <h4 className="project-title text-white fw-bold mb-0">AI-Powered Legal Transcript Summarization</h4>
                    
                    <div className="project-details">
                      <p className="text-white opacity-90 mt-3 mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                        Our client needed to automate the time-consuming task of summarizing lengthy legal transcripts. We built an AI tool capable of summarizing 200-300 pages in under 4 seconds. The tool anonymizes sensitive data, returns editable Word files, and automatically segments text.
                      </p>
                      
                      <div className="tech-tags d-flex flex-wrap gap-2">
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">OpenAI</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">Azure</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">C#</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">.NET</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">SQL</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">React Native</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-lg-4 col-md-6">
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/Product Development.jpg')" }}>
                <div className="project-card-overlay p-4 d-flex flex-column justify-content-between h-100">
                  <div className="badge-area">
                    <span className="badge bg-light text-dark fw-bold px-3 py-2 text-uppercase" style={{ letterSpacing: '1px' }}>Audio and Video Media</span>
                  </div>
                  
                  <div className="content-area mt-auto">
                    <h4 className="project-title text-white fw-bold mb-0">Automated GenAI Video Integration for HubSpot Campaigns</h4>
                    
                    <div className="project-details">
                      <p className="text-white opacity-90 mt-3 mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                        Integrated generative AI into video production workflows, allowing automated creation of personalized marketing videos directly within HubSpot, driving a 300% increase in campaign engagement.
                      </p>
                      
                      <div className="tech-tags d-flex flex-wrap gap-2">
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">Python</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">AWS</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">HubSpot API</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">React</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-lg-4 col-md-6">
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/Enterprise Maintenance, Monitoring & Migration.jpg')" }}>
                <div className="project-card-overlay p-4 d-flex flex-column justify-content-between h-100">
                  <div className="badge-area">
                    <span className="badge bg-light text-dark fw-bold px-3 py-2 text-uppercase" style={{ letterSpacing: '1px' }}>Technology</span>
                  </div>
                  
                  <div className="content-area mt-auto">
                    <h4 className="project-title text-white fw-bold mb-0">Built an IDE That Simplifies AI Pipeline Prototyping</h4>
                    
                    <div className="project-details">
                      <p className="text-white opacity-90 mt-3 mb-4" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                        Developed a custom web-based IDE that allows data scientists to drag and drop ML components, streamlining the AI prototyping phase and reducing time-to-market for complex models by 40%.
                      </p>
                      
                      <div className="tech-tags d-flex flex-wrap gap-2">
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">Node.js</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">Vue.js</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">Docker</span>
                        <span className="tech-tag border border-secondary text-white px-3 py-1 rounded-pill small">TensorFlow</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <style>{`
          .project-card {
            position: relative;
            height: 500px;
            overflow: hidden;
            background-size: cover;
            background-position: center;
            cursor: pointer;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          }
          
          .project-card-overlay {
            position: absolute;
            inset: 0;
            background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.1) 100%);
            transition: background 0.4s ease;
          }

          .project-card:hover .project-card-overlay {
            background: rgba(0,0,0,0.95);
          }

          .project-card .project-title {
            transition: all 0.4s ease;
            transform: translateY(0);
          }

          .project-card:hover .project-title {
            font-size: 1.1rem;
            color: #ff7a00 !important;
          }

          .project-card .project-details {
            opacity: 0;
            max-height: 0;
            overflow: hidden;
            transition: all 0.4s ease;
            transform: translateY(20px);
          }

          .project-card:hover .project-details {
            opacity: 1;
            max-height: 500px;
            transform: translateY(0);
          }

          .tech-tag {
            background-color: rgba(255,255,255,0.05);
            transition: all 0.2s ease;
          }
          .tech-tag:hover {
            background-color: rgba(255,255,255,0.2);
            border-color: #fff !important;
          }
        `}</style>
      </section>
"""

target_str = "</>"
if target_str in content:
    parts = content.rsplit(target_str, 1)
    new_content = parts[0] + projects_jsx + "\n    </>" + parts[1]
    
    with open(filepath, "w") as f:
        f.write(new_content)
    print("Successfully appended Projects section.")
else:
    print("Error: Could not find closing </> tag.")
