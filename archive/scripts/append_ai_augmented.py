import os

filepath = "src/app/services/ai-development/ai-product-development/page.js"

with open(filepath, "r") as f:
    content = f.read()

ai_augmented_jsx = """
      <section className="ai-augmented-section py-5" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="container py-4" data-aos="fade-up">
          <div className="row align-items-center gy-5">
            
            {/* Left Column */}
            <div className="col-lg-6 pe-lg-5">
              <h6 className="text-uppercase fw-bold text-secondary mb-3" style={{ letterSpacing: '0.1em', fontSize: '0.85rem' }}>
                AI EXPERTS
              </h6>
              <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem', lineHeight: '1.2' }}>
                Work with AI-augmented developers.
              </h2>
              <p className="text-secondary opacity-90" style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>
                Every developer we provide uses modern AI coding tools to ship faster than ever while producing cleaner, more consistent code.
              </p>
            </div>

            {/* Right Column: 3x3 Grid */}
            <div className="col-lg-6">
              <div className="row g-3 mx-auto" style={{ maxWidth: '380px' }}>
                
                {/* Icon 1: Alien/Crab */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 11 8" fill="#e87a5d">
                      <path d="M2,1 h7 v1 h1 v3 h-1 v-1 h-1 v2 h-1 v-1 h-3 v1 h-1 v-2 h-1 v1 h-1 v-3 h1 z"/>
                      <rect x="3" y="2" width="1" height="1" fill="#fff"/>
                      <rect x="7" y="2" width="1" height="1" fill="#fff"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 2: GitHub */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <i className="bi bi-github" style={{ fontSize: '2.5rem', color: '#181717' }}></i>
                  </div>
                </div>

                {/* Icon 3: Cloud Code */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#6366f1">
                      <path d="M30,16 A10,10 0 0,0 12,16 A8,8 0 0,0 12,32 H30 A8,8 0 0,0 30,16 Z"/>
                      <path d="M16,22 L14,24 L16,26 M24,22 L26,24 L24,26" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 4: Black Cube */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round">
                      <path d="M20,6 L34,14 L34,26 L20,34 L6,26 L6,14 Z" fill="#000"/>
                      <path d="M6,14 L20,22 L34,14 M20,22 L20,34" stroke="#fff" strokeWidth="2"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 5: Orange Blocks */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#f97316">
                      <rect x="8" y="20" width="10" height="10" rx="2" />
                      <rect x="22" y="20" width="10" height="10" rx="2" />
                      <rect x="22" y="6" width="10" height="10" rx="2" />
                    </svg>
                  </div>
                </div>

                {/* Icon 6: AI Sparkle */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40">
                      <defs>
                        <linearGradient id="gemini" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4285f4"/>
                          <stop offset="50%" stopColor="#ea4335"/>
                          <stop offset="100%" stopColor="#fbbc05"/>
                        </linearGradient>
                      </defs>
                      <path d="M20,4 C20,17 17,20 4,20 C17,20 20,23 20,36 C20,23 23,20 36,20 C23,20 20,17 20,4 Z" fill="url(#gemini)"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 7: Ribbon */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <path d="M12,18 A8,8 0 0,1 28,18 V30 A4,4 0 0,1 20,30 V22 Z" fill="#3b82f6" />
                      <path d="M28,18 A8,8 0 0,1 12,18 V30 A4,4 0 0,1 20,30 V22 Z" fill="#ec4899" opacity="0.9"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 8: Alpaca */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                      <path d="M12,12 Q12,6 20,6 Q28,6 28,12 L30,22 Q32,32 25,32 L15,32 Q8,32 10,22 Z"/>
                      <circle cx="16" cy="18" r="1.5" fill="#000"/>
                      <circle cx="24" cy="18" r="1.5" fill="#000"/>
                      <path d="M18,25 Q20,27 22,25"/>
                    </svg>
                  </div>
                </div>

                {/* Icon 9: Wavy Line */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-lift" style={{ aspectRatio: '1/1' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6,22 Q13,8 20,22 T34,22"/>
                    </svg>
                  </div>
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
    new_content = parts[0] + ai_augmented_jsx + "\n    </>" + parts[1]
    
    with open(filepath, "w") as f:
        f.write(new_content)
    print("Successfully appended AI Augmented section.")
else:
    print("Error: Could not find closing </> tag.")
