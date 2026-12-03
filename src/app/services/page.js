"use client";
import KickOffSection from "@/components/KickOffSection";


import { useState } from "react";
import Header from "@/components/Header";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function ServicesPage() {
  const [showContact, setShowContact] = useState(false);
  return (
    <>
      <Header />

      <main style={{ paddingTop: "80px", fontFamily: "var(--font-poppins), sans-serif", background: "#FFFFFF" }}>
        
        {/* UNIQUE BRANDED HERO SECTION */}
        <section style={{ 
          padding: "120px 0 100px", 
          position: "relative",
          background: "#FFFFFF",
          overflow: "hidden"
        }}>
          {/* Decorative background elements */}
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(254,122,39,0.06)", zIndex: 0 }} />
          
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <div style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto" }}>
              
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.25)", borderRadius: "9999px", padding: "6px 20px", marginBottom: "30px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FE7A27", display: "inline-block", boxShadow: "0 0 10px rgba(254,122,39,0.5)" }}></span>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.15em" }}>Rapid Delivery Promise</span>
              </div>
              
              <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#0F172A", lineHeight: 1.15, marginBottom: "20px" }}>
                Idea to MVP in <br />
                <span style={{ color: "#FE7A27" }}>
                  Structured MVP Prototyping.
                </span>
              </h1>

              <p style={{ fontSize: "1.15rem", color: "#64748B", lineHeight: 1.75, marginBottom: "48px", maxWidth: "700px", margin: "0 auto 48px" }}>
                We engineer scalable applications, conduct market research, and deliver an investor-grade product without the months of waiting. 
              </p>

              <div style={{ 
                display: "inline-flex", 
                justifyContent: "center", 
                gap: "48px", 
                flexWrap: "wrap", 
                padding: "32px 40px", 
                background: "rgba(255,255,255,0.85)", 
                backdropFilter: "blur(12px)", 
                borderRadius: "20px", 
                border: "1px solid rgba(226,232,240,0.8)", 
                boxShadow: "0 20px 40px -10px rgba(0,0,0,0.05)"
              }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(2,132,199,0.1)", color: "#0284C7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}><i className="bi bi-pie-chart-fill"></i></div>
                  <span style={{ fontSize: "12px", fontWeight: 800, color: "#1E293B", textTransform: "uppercase", letterSpacing: "0.5px" }}>Zero Equity</span>
                </div>
                <div style={{ width: "1px", background: "#E2E8F0" }}></div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(5,150,105,0.1)", color: "#059669", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}><i className="bi bi-code-slash"></i></div>
                  <span style={{ fontSize: "12px", fontWeight: 800, color: "#1E293B", textTransform: "uppercase", letterSpacing: "0.5px" }}>100% IP Ownership</span>
                </div>
                <div style={{ width: "1px", background: "#E2E8F0" }}></div>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "12px", background: "rgba(254,122,39,0.1)", color: "#FE7A27", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem" }}><i className="bi bi-wallet2"></i></div>
                  <span style={{ fontSize: "12px", fontWeight: 800, color: "#1E293B", textTransform: "uppercase", letterSpacing: "0.5px" }}>50% On Delivery</span>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* AI DEVELOPMENT TEAM SECTION */}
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
                    <img src="/assets/img/team/mohan.png" alt="Team" className="rounded-circle border border-2 border-white shadow-sm bg-warning bg-opacity-25" style={{ width: '50px', height: '50px', objectFit: 'cover', zIndex: 5 }} />
                    <img src="/assets/img/team/neharika.png" alt="Team" className="rounded-circle border border-2 border-white shadow-sm bg-info bg-opacity-25" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 4 }} />
                    <img src="/assets/img/team/vamsi-new-tall.png" alt="Team" className="rounded-circle border border-2 border-white shadow-sm bg-danger bg-opacity-25" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 3 }} />
                    <img src="/assets/img/team/PavanT.png" alt="Team" className="rounded-circle border border-2 border-white shadow-sm bg-success bg-opacity-25" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 2 }} />
                    <img src="/assets/img/team/Aravind.png" alt="Team" className="rounded-circle border border-2 border-white shadow-sm bg-primary bg-opacity-25" style={{ width: '50px', height: '50px', objectFit: 'cover', marginLeft: '-15px', zIndex: 1 }} />
                  </div>
                  <div className="ms-3 lh-sm">
                    <span className="fw-bold text-dark d-block" style={{ fontSize: '0.9rem' }}>Backed by</span>
                    <span className="fw-bolder text-dark" style={{ fontSize: '0.9rem' }}>Dedicated Engineers</span>
                  </div>
                </div>

                <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.4rem', lineHeight: '1.2' }}>
                  Why tech leaders choose our AI development teams:
                </h2>

                <p className="text-dark opacity-75 mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  We help organizations move from experimentation to execution, transforming AI prototypes into production-ready solutions. Backed by deep expertise, our teams deliver enterprise-grade solutions that integrate with your existing systems.
                </p>
                <div style={{ display: 'flex' }}>
                  <a href="#" onClick={(e) => { e.preventDefault(); setShowContact(true); }} className="btn text-white fw-bold px-5 py-3 rounded-pill shadow-sm border-0" style={{ backgroundColor: '#10B981', fontSize: '1.05rem' }}>
                    Speak With Our Team
                  </a>
                </div>
              </div>

              {/* Right Column */}
              <div className="col-lg-7 ps-lg-4">
                <style jsx>{`
                  .feature-hover-card {
                    transition: all 0.3s ease;
                    cursor: pointer;
                  }
                  .feature-hover-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 12px 25px rgba(255, 122, 0, 0.12) !important;
                    border-color: #ff7a00 !important;
                  }
                  .feature-hover-card:hover .icon i {
                    opacity: 1 !important;
                    transform: scale(1.1);
                    transition: all 0.3s ease;
                  }
                `}</style>
                <div className="row g-3 mb-3">
                  <div className="col-md-4">
                    <div className="card h-100 border-2 rounded-3 p-4 feature-hover-card" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                      <div className="icon mb-4">
                        <i className="bi bi-patch-check fs-4" style={{ color: '#ff7a00' }}></i>
                      </div>
                      <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Experienced Senior AI Talent</h5>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card h-100 border-2 rounded-3 p-4 feature-hover-card" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                      <div className="icon mb-4">
                        <i className="bi bi-grid-1x2 fs-4" style={{ color: '#ff7a00' }}></i>
                      </div>
                      <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Production-Grade AI Delivery</h5>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card h-100 border-2 rounded-3 p-4 feature-hover-card" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                      <div className="icon mb-4">
                        <i className="bi bi-lock fs-4" style={{ color: '#ff7a00' }}></i>
                      </div>
                      <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Security, Governance, and Compliance</h5>
                    </div>
                  </div>
                </div>

                <div className="card border-2 rounded-3 p-4 feature-hover-card" style={{ borderColor: '#ff7a00', boxShadow: '0 4px 15px rgba(0,0,0,0.03)' }}>
                  <p className="text-dark m-0 opacity-80" style={{ fontSize: '0.95rem', lineHeight: '1.7' }}>
                    Our AI experts have an average of 8+ years of experience in data science, machine learning techniques, multi-layered neural networks, and other disciplines vital to providing exceptional AI development services. Every engineer passes a multi-stage evaluation covering multiple aspects of AI model architecture and development. We have a large talent pool and work on multiple engagements at any given time, allowing our engineers to develop highly specialized skill sets for specific AI projects.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ background: "linear-gradient(to bottom, #FFFFFF 70%, #F8F9FA 100%)", padding: "60px 0 100px" }}>
          <div className="container">
            <style>{`
              @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap');
              
              .service-card-new {
                background: #ffffff;
                border-radius: 20px;
                padding: 25px 25px;
                box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                height: 100%;
                display: flex;
                flex-direction: column;
                transition: transform 0.3s ease, box-shadow 0.3s ease;
                position: relative;
                overflow: hidden;
                border: 1px solid #f1f5f9;
              }
              .service-card-new:hover {
                transform: translateY(-5px);
                box-shadow: 0 15px 40px rgba(0,0,0,0.1);
              }
              
              .service-card-title {
                font-size: 1.1rem;
                font-weight: 700;
                color: #111;
                text-transform: uppercase;
                letter-spacing: 0.5px;
                margin-bottom: 20px;
                font-family: var(--font-quicksand), sans-serif;
                position: relative;
                z-index: 2;
                width: 100%;
              }
              
              .service-card-number {
                position: absolute;
                bottom: -15px; 
                font-size: 8.5rem;
                font-weight: 800;
                line-height: 0.8;
                background: linear-gradient(135deg, #FF7F50, #fc9069ff);
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                font-family: 'Montserrat', sans-serif;
                z-index: 1;
                pointer-events: none;
                letter-spacing: -4px;
              }
              
              .service-card-body {
                display: flex;
                align-items: flex-end;
                position: relative;
                margin-top: 0; 
                z-index: 2;
              }
              
              .service-card-content {
                width: 50%;
                display: flex;
                flex-direction: column;
                text-align: left;
              }
              
              .service-card-desc {
                font-size: 0.9rem;
                color: #555;
                line-height: 1.5;
                margin: 0;
              }
              
              .service-card-new.align-left .service-card-title {
                text-align: left;
              }
              .service-card-new.align-left .service-card-number {
                left: 10px;
              }
              .service-card-new.align-left .service-card-body {
                justify-content: flex-end;
              }
              
              .service-card-new.align-right .service-card-title {
                text-align: right;
              }
              .service-card-new.align-right .service-card-number {
                right: 10px;
                left: auto;
              }
              .service-card-new.align-right .service-card-body {
                justify-content: flex-start;
              }
              
              .service-badge-new {
                position: absolute;
                top: 20px;
                right: 20px;
                background: linear-gradient(135deg, #FF7F50, #FF4500);
                color: white;
                padding: 4px 12px;
                border-radius: 20px;
                font-size: 0.75rem;
                font-weight: 600;
                letter-spacing: 0.3px;
                text-transform: uppercase;
                z-index: 3;
              }

              .service-card-link {
                text-decoration: none;
                display: block;
                height: 100%;
              }
            `}</style>
            <div style={{ textAlign: "center", marginBottom: "64px" }} data-aos="fade-up">
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(2,132,199,0.07)", border: "1px solid rgba(2,132,199,0.2)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "16px" }}>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.1em" }}>What We Do</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 900, color: "#0F172A", marginBottom: "14px" }}>
                Our Core Services
              </h2>
              <p style={{ color: "#64748B", maxWidth: "600px", margin: "0 auto", fontSize: "1.05rem", lineHeight: 1.7 }}>
                End-to-end solutions across AI, cloud, and enterprise product engineering.
              </p>
            </div>

            <div className="row gy-4">
              {[
                { num: "01", title: "AI Development", desc: "AI-powered product design, research-driven innovation, and AI Agent ecosystems for multiple industries.", popular: true, href: "/services/ai-development/ai-product-development" },
                { num: "02", title: "Product Development", desc: "End-to-end application engineering with full-stack development across AI, Python, Java, and MERN stacks.", href: "/services/product-development" },
                { num: "03", title: "Enterprise Services", desc: "Comprehensive maintenance, monitoring, and migration services for enterprise applications and systems.", href: "/services/enterprise-solutions" },
                { num: "04", title: "Cloud Services", desc: "Advanced cloud solutions with AI-powered analytics, automation, and unified monitoring across platforms.", href: "/services/cloud-devops/cloud-devops" },
                { num: "05", title: "AI Automation", desc: "Customized AI applications for business automation including receipts, invoices, renewals, and workflows.", href: "/services/ai-automation-rpa" },
                { num: "06", title: "Research & Innovation", desc: "AI-driven research and development services to foster innovation and enhance product offerings.", href: "/services/reserach-innovation/research-innovation" },
              ].map((srv, idx) => {
                const isRightAlign = idx >= 3;
                const cardClass = `service-card-new ${isRightAlign ? 'align-right' : 'align-left'}`;
                return (
                  <div key={idx} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={100 * (idx + 1)}>
                    <Link href={srv.href} className="service-card-link">
                      <div className={cardClass}>
                        {srv.popular && <div className="service-badge-new">Most Popular</div>}
                        <h4 className="service-card-title">{srv.title}</h4>
                        <div
                          className="service-card-number"
                          data-aos="fade-up"
                          data-aos-delay={(100 * (idx + 1)) + 200}
                          data-aos-duration="1500"
                          data-aos-easing="ease-out-cubic"
                        >
                          {srv.num}
                        </div>
                        <div className="service-card-body">
                          <div className="service-card-content">
                            <p className="service-card-desc">{srv.desc}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

      </main>

      {/* Contact Form Modal */}
      {showContact && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="relative w-full max-w-5xl my-8">
            <ContactForm onClose={() => setShowContact(false)} />
          </div>
        </div>
      )}
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
