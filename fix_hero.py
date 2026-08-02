import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"



with open(filepath, "r") as f:
    content = f.read()

# We will replace the entire hero section
hero_start = '<section className="hero-custom-section py-5 mt-4 bg-white">'
hero_end = '</section>'

if hero_start in content and hero_end in content:
    pre = content.split(hero_start)[0]
    post = content.split(hero_start)[1].split(hero_end, 1)[1]
    
    new_hero = """<section className="hero-custom-section bg-white" style={{ paddingTop: '80px', paddingBottom: '60px' }}>
        <div className="container" data-aos="fade-up" style={{ maxWidth: '1200px' }}>
          <div className="row">
            {/* Left Column */}
            <div className="col-lg-6 pe-lg-5">
              <h6 className="text-uppercase fw-bold text-secondary mb-4" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', color: '#6b7280' }}>
                AI Developments for Websites
              </h6>
              <h1 className="mb-4 text-dark" style={{ fontSize: '3.5rem', lineHeight: '1.1', fontWeight: '800', letterSpacing: '-0.02em' }}>
                Transform your website into an intelligent, user-centric experience.
              </h1>
              <p className="text-dark mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#374151', fontWeight: '500' }}>
                Flyhii Solutions integrates Artificial Intelligence and Machine Learning into web platforms to deliver personalized interactions, predictive content, and automated operations.
              </p>
              <img 
                src="/assets/img/AI.jpg" 
                alt="AI Development" 
                className="img-fluid w-100 mt-2" 
                style={{ objectFit: 'cover', height: '260px', borderRadius: '12px' }} 
              />
            </div>

            {/* Right Column */}
            <div className="col-lg-6 ps-lg-5 pt-lg-2 mt-5 mt-lg-0">
              <div className="ps-4 mb-5" style={{ borderLeft: '3px solid #10b981' }}>
                <h5 className="text-dark mb-3" style={{ fontWeight: '600', fontSize: '1.25rem' }}>Intelligent Web Interactions and Custom LLM Projects</h5>
                <p className="text-dark mb-3" style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#4b5563' }}>
                  Enhance engagement and drive business growth by empowering your website to think, learn, and engage like a human. As part of our end-to-end AI software development services, our engineers design reliable architectures with memory, tool use, and safety layers, ensuring production-ready solutions that align with your business goals and technical requirements.
                </p>
                <p className="text-dark mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.7', color: '#4b5563' }}>
                  Many companies struggle to move from simple LLM integrations to robust, production-grade agentic systems. We help clients overcome these challenges. Our engineers design reliable architectures with memory, tool use, and safety layers, ensuring production-ready solutions that align with your business goals and technical requirements.
                </p>
              </div>

              {/* Services List (The 6 pages) */}
              <div className="services-list ps-1 mt-4">
                {[
                  'Machine Learning Models', 
                  'AI-Powered Predictive Analytics', 
                  'Natural Language Processing (NLP)', 
                  'Custom AI for Business Process Automation', 
                  'Generative AI Product Development', 
                  'Data Analysis and Business Intelligence Platforms'
                ].map((service, idx) => (
                  <div key={idx} className="ps-3 mb-3" style={{ borderLeft: '3px solid #e5e7eb' }}>
                    <h5 className="text-dark m-0" style={{ fontSize: '1rem', fontWeight: '600' }}>{service}</h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>"""
      
    with open(filepath, "w") as f:
        f.write(pre + new_hero + post)
    print("Hero section updated successfully.")
else:
    print("Could not find hero section boundaries.")
