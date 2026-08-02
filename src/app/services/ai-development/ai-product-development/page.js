"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export default function ServicePage() {
  const [showVideo, setShowVideo] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [activeService, setActiveService] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveService((prev) => (prev + 1) % 6);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  return (
    <>
      <section className="hero-custom-section bg-white" style={{ marginTop: '80px', paddingTop: '60px', paddingBottom: '60px' }}>
        <div className="container" data-aos="fade-up" style={{ maxWidth: '1100px' }}>
          <div className="row align-items-center">
            {/* Left Column */}
            <div className="col-lg-6 pe-lg-5">
              <h6 className="text-uppercase fw-bold text-secondary mb-3" style={{ letterSpacing: '0.15em', fontSize: '0.75rem', color: '#6b7280' }}>
                AI Developments for Websites
              </h6>
              <h1 className="mb-4 text-dark" style={{ fontSize: '2.6rem', lineHeight: '1.15', fontWeight: '800', letterSpacing: '-0.02em' }}>
                Transform your website into an intelligent, user-centric experience.
              </h1>
              <p className="text-dark mb-4" style={{ fontSize: '1.05rem', lineHeight: '1.6', color: '#374151', fontWeight: '500' }}>
                Flyhii Solutions integrates Artificial Intelligence and Machine Learning into web platforms to deliver personalized interactions, predictive content, and automated operations.
              </p>
              <img
                src={[
                  "/assets/img/AI.jpg",
                  "/assets/img/services/ai-development1.jpg",
                  "/assets/img/services/product-developments.jpg",
                  "/assets/img/services/services-3.webp",
                  "/assets/img/services/aiautomationser.png",
                  "/assets/img/services/research.png"
                ][activeService]}
                alt="AI Development"
                className="img-fluid w-100 mt-2 shadow-sm"
                style={{ objectFit: 'cover', height: '260px', borderRadius: '12px', transition: 'all 0.5s ease-in-out' }}
              />
            </div>

            {/* Right Column */}
            <div className="col-lg-6 ps-lg-5 pt-lg-2 mt-5 mt-lg-0">
              <style jsx>{`
                .animated-green-line {
                  position: relative;
                }
                .animated-green-line::before {
                  content: '';
                  position: absolute;
                  left: 0;
                  top: 0;
                  width: 3px;
                  background-color: #10b981;
                  height: 0;
                  animation: drawLineDown 4s ease-out forwards;
                  animation-delay: 0.2s;
                }
                @keyframes drawLineDown {
                  from { height: 0; }
                  to { height: 100%; }
                }
              `}</style>
              <div className="ps-4 mb-4 animated-green-line">
                <h5 className="text-dark mb-3" style={{ fontWeight: '600', fontSize: '1.15rem' }}>Agentic AI Systems and Custom LLM Projects</h5>
                <p className="text-dark mb-0" style={{ fontSize: '0.9rem', lineHeight: '1.7', color: '#4b5563' }}>
                  Enhance engagement and drive business growth by empowering your website to think, learn, and engage like a human. As part of our end-to-end AI software development services, our engineers design reliable architectures with memory, tool use, and safety layers, ensuring production-ready solutions that align with your business goals and technical requirements.
                </p>
              </div>

              {/* Services List (The 6 pages) */}
              <div className="services-list mt-4">
                {[
                  'Machine Learning Models',
                  'AI-Powered Predictive Analytics',
                  'Natural Language Processing (NLP)',
                  'Custom AI for Business Process Automation',
                  'Generative AI Product Development',
                  'Data Analysis and Business Intelligence Platforms'
                ].map((service, idx) => (
                  <div
                    key={idx}
                    className="ps-4 mb-3"
                    style={{
                      borderLeft: idx === activeService ? '3px solid #10b981' : '3px solid #e5e7eb',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <h5
                      className="m-0 text-dark"
                      style={{
                        fontSize: '1rem',
                        fontWeight: '600',
                        color: '#4b5563'
                      }}
                    >
                      {service}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <style jsx>{`
                  .testimonial-hover-card {
                    cursor: pointer;
                  }
                  .testimonial-img {
                    transition: all 0.4s ease;
                  }
                  .testimonial-hover-card:hover .testimonial-img {
                    transform: translateY(-8px);
                    filter: grayscale(0%) !important;
                  }
                `}</style>
                <div className="testimonial-card testimonial-hover-card position-relative rounded-4 d-flex align-items-center p-4 w-100 shadow-sm" style={{ minHeight: '160px', overflow: 'hidden', background: 'linear-gradient(to right, #ffffff 40%, #e2e8f0 100%)' }}>

                  {/* Person Image fit entirely inside the box */}
                  <img
                    src="/assets/img/team/Bhavya.png"
                    alt="Bhavya Pilliboina"
                    className="position-absolute testimonial-img"
                    style={{
                      right: '0',
                      top: '-40px',
                      height: '240px',
                      width: 'auto',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      filter: 'grayscale(100%)',
                      zIndex: 0
                    }}
                  />

                  {/* Content over the gradient */}
                  <div className="position-relative" style={{ zIndex: 1, width: '60%' }}>
                    <h5 className="fw-bold text-dark mb-1" style={{ fontSize: '1.25rem' }}>Bhavya Pilliboina</h5>
                    <p className="text-secondary small mb-3">HR Manager</p>
                    <div className="company-logo text-danger fw-bold fs-5">
                      <i className="bi bi-layers-fill me-2"></i>Flyhii
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-end w-100 pe-2">
                  <a href="#" onClick={(e) => { e.preventDefault(); setShowVideo(true); }} className="text-dark text-decoration-none fw-semibold">
                    Watch Bhavya's Testimonial <i className="bi bi-play-circle text-orange ms-1 fs-5 align-middle" style={{ color: '#ff7a00' }}></i>
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Divider & Text */}
          <div className="row mt-5 pt-4">
            <div className="col-lg-10 mx-auto text-center">
              <p className="text-secondary fw-semibold mb-0" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                The best partnerships are the ones you don't have to worry about. We deliver the kind of technical execution and reliability that builds long-term trust. It's why clients consistently praise our work quality and performance.
              </p>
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
                    <span className="fw-bolder text-dark" style={{ fontSize: '0.9rem' }}>50+ devs</span>
                  </div>
                </div>

                <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.4rem', lineHeight: '1.2' }}>
                  Why tech leaders choose our AI development teams:
                </h2>

                <p className="text-dark opacity-75 mb-5" style={{ fontSize: '1.05rem', lineHeight: '1.6' }}>
                  We help organizations move from experimentation to execution, transforming AI prototypes into production-ready solutions. Backed by deep expertise, our teams deliver enterprise-grade solutions that integrate with your existing systems.
                </p>
                <div style={{ display: 'flex' }}>
                  <Link href="/#contact" className="btn text-white fw-bold px-5 py-3 rounded-pill shadow-sm border-0" style={{ backgroundColor: '#10B981', fontSize: '1.05rem' }}>
                    Speak With Our Team
                  </Link>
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
                      <h5 className="fw-semibold text-dark m-0" style={{ fontSize: '1.1rem' }}>Top 1% Senior AI Talent</h5>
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


      <section className="projects-custom-section py-5 bg-white">
        <div className="container" data-aos="fade-up">
          <div className="row mb-5 text-center">
            <div className="col-lg-12 mx-auto">
              <h2 className="fw-bold text-dark mb-3" style={{ fontSize: '2.5rem' }}>
                Dozens of AI development projects delivered.
              </h2>
              <p className="text-dark opacity-75 mx-auto" style={{ fontSize: '1.1rem', lineHeight: '1.6', maxWidth: '1000px' }}>
                We've provided AI development services across industries, ranging from predictive analytics enterprise platforms to consumer-oriented mobile apps with AI features. Our clients consider us a leading AI development company deliver scalable solutions.
              </p>
            </div>
          </div>

          <div className="row gy-4">

            {/* Card 1 */}
            <div className="col-lg-4 col-md-6">
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/aiautomationser.png')" }}>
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
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/product-developments.jpg')" }}>
                <div className="project-card-overlay p-4 d-flex flex-column justify-content-between h-100">
                  <div className="badge-area">
                    <span className="badge bg-light text-dark fw-bold px-3 py-2 text-uppercase" style={{ letterSpacing: '1px' }}>Audio and Video Media</span>
                  </div>

                  <div className="content-area mt-auto">
                    <h4 className="project-title text-white fw-bold mb-0">Automated GenAI Video Integration for Campaigns</h4>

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
              <div className="project-card rounded-4" style={{ backgroundImage: "url('/assets/img/services/services-3.webp')" }}>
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
            background: rgba(35, 40, 50, 1);
            transition: background 0.4s ease;
          }

          .project-card:hover .project-card-overlay {
            background: rgba(35, 40, 50, 0.85);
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


      <section className="ai-augmented-section py-5 bg-white">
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

            {/* Right Column: 4x3 Grid */}
            <div className="col-lg-6">
              <style jsx>{`
                .hover-glow {
                  transition: all 0.3s ease;
                }
                .hover-glow:hover {
                  transform: translateY(-5px);
                  box-shadow: 0 12px 30px var(--glow-color, rgba(0,0,0,0.15)) !important;
                  z-index: 10;
                  position: relative;
                }
              `}</style>
              <div className="row g-3 mx-auto" style={{ maxWidth: '480px' }}>

                {/* Icon 1: Alien/Crab */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(232, 122, 93, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 11 8" fill="#e87a5d">
                      <path d="M2,1 h7 v1 h1 v3 h-1 v-1 h-1 v2 h-1 v-1 h-3 v1 h-1 v-2 h-1 v1 h-1 v-3 h1 z" />
                      <rect x="3" y="2" width="1" height="1" fill="#fff" />
                      <rect x="7" y="2" width="1" height="1" fill="#fff" />
                    </svg>
                  </div>
                </div>

                {/* Icon 2: GitHub */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(24, 23, 23, 0.4)' }}>
                    <i className="bi bi-github" style={{ fontSize: '2.5rem', color: '#181717' }}></i>
                  </div>
                </div>

                {/* Icon 3: Cloud Code */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(99, 102, 241, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#6366f1">
                      <path d="M30,16 A10,10 0 0,0 12,16 A8,8 0 0,0 12,32 H30 A8,8 0 0,0 30,16 Z" />
                      <path d="M16,22 L14,24 L16,26 M24,22 L26,24 L24,26" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                </div>

                {/* Icon 4: Black Cube */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(0, 0, 0, 0.35)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="3" strokeLinejoin="round">
                      <path d="M20,6 L34,14 L34,26 L20,34 L6,26 L6,14 Z" fill="#000" />
                      <path d="M6,14 L20,22 L34,14 M20,22 L20,34" stroke="#fff" strokeWidth="2" />
                    </svg>
                  </div>
                </div>

                {/* Icon 5: Orange Blocks */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(249, 115, 22, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#f97316">
                      <rect x="8" y="20" width="10" height="10" rx="2" />
                      <rect x="22" y="20" width="10" height="10" rx="2" />
                      <rect x="22" y="6" width="10" height="10" rx="2" />
                    </svg>
                  </div>
                </div>

                {/* Icon 6: AI Sparkle */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(66, 133, 244, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40">
                      <defs>
                        <linearGradient id="gemini" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#4285f4" />
                          <stop offset="50%" stopColor="#ea4335" />
                          <stop offset="100%" stopColor="#fbbc05" />
                        </linearGradient>
                      </defs>
                      <path d="M20,4 C20,17 17,20 4,20 C17,20 20,23 20,36 C20,23 23,20 36,20 C23,20 20,17 20,4 Z" fill="url(#gemini)" />
                    </svg>
                  </div>
                </div>

                {/* Icon 7: Ribbon */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(236, 72, 153, 0.45)' }}>
                    <svg width="40" height="40" viewBox="0 0 40 40">
                      <path d="M12,18 A8,8 0 0,1 28,18 V30 A4,4 0 0,1 20,30 V22 Z" fill="#3b82f6" />
                      <path d="M28,18 A8,8 0 0,1 12,18 V30 A4,4 0 0,1 20,30 V22 Z" fill="#ec4899" opacity="0.9" />
                    </svg>
                  </div>
                </div>

                {/* Icon 8: Alpaca */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(0, 0, 0, 0.35)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
                      <path d="M12,12 Q12,6 20,6 Q28,6 28,12 L30,22 Q32,32 25,32 L15,32 Q8,32 10,22 Z" />
                      <circle cx="16" cy="18" r="1.5" fill="#000" />
                      <circle cx="24" cy="18" r="1.5" fill="#000" />
                      <path d="M18,25 Q20,27 22,25" />
                    </svg>
                  </div>
                </div>

                {/* Icon 9: Wavy Line */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(0, 0, 0, 0.35)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M6,22 Q13,8 20,22 T34,22" />
                    </svg>
                  </div>
                </div>

                {/* Icon 10: Triangle */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(16, 185, 129, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#10b981">
                      <path d="M14,10 L30,20 L14,30 Z" />
                    </svg>
                  </div>
                </div>

                {/* Icon 11: Diamond */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(139, 92, 246, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#8b5cf6">
                      <path d="M20,6 L34,20 L20,34 L6,20 Z" />
                    </svg>
                  </div>
                </div>

                {/* Icon 12: Hexagon */}
                <div className="col-3">
                  <div className="bg-white rounded-4 shadow-sm d-flex align-items-center justify-content-center transition-all hover-glow" style={{ aspectRatio: '1/1', '--glow-color': 'rgba(239, 68, 68, 0.45)' }}>
                    <svg width="45" height="45" viewBox="0 0 40 40" fill="#ef4444">
                      <path d="M20,4 L34,12 L34,28 L20,36 L6,28 L6,12 Z" />
                    </svg>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      <section className="kick-off-custom-section py-5 bg-white">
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
                <img src="/assets/img/team/mohan.png" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm bg-warning bg-opacity-25" style={{ width: '80px', height: '80px', objectFit: 'cover', zIndex: 3 }} />
                <img src="/assets/img/team/neharika.png" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm bg-info bg-opacity-25" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 2 }} />
                <img src="/assets/img/team/vamsi-new-tall.png" alt="Rep" className="rounded-circle border border-3 border-white shadow-sm bg-danger bg-opacity-25" style={{ width: '80px', height: '80px', objectFit: 'cover', marginLeft: '-25px', zIndex: 1 }} />
              </div>
              <h5 className="fw-bold text-dark mb-3 text-center text-lg-start" style={{ fontSize: '1.2rem', lineHeight: '1.4' }}>
                We have reps<br />across the US.
              </h5>
              <p className="text-secondary opacity-90 text-center text-lg-start" style={{ fontSize: '0.95rem', lineHeight: '1.6' }}>
                Speak with a client<br />engagement specialist<br />near you.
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
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#10b981' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#10b981' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
                  <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle d-flex align-items-center justify-content-center border border-2 mt-1" style={{ width: '48px', height: '48px', borderColor: '#10b981' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
      {/* Video Modal Overlay */}
      {showVideo && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999 }}>
          <div className="position-relative" style={{ width: '90%', maxWidth: '900px' }}>
            <button
              onClick={() => setShowVideo(false)}
              className="btn btn-dark position-absolute rounded-circle shadow d-flex align-items-center justify-content-center"
              style={{ top: '-15px', right: '-15px', width: '35px', height: '35px', zIndex: 10000, border: '2px solid white', padding: 0 }}
            >
              <i className="bi bi-x-lg" style={{ fontSize: '14px' }}></i>
            </button>
            <video
              src="/assets/img/team/Generated Video July 25, 2026 - 5_11AM.mp4"
              controls
              autoPlay
              className="w-100 rounded-4 shadow-lg"
              style={{ backgroundColor: '#000' }}
            />
          </div>
        </div>
      )}
      {/* Contact Form Modal Overlay */}
      {showContact && (
        <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999 }}>
          <div className="position-relative w-100 p-3" style={{ maxWidth: '900px' }}>
            <ContactForm onClose={() => setShowContact(false)} />
          </div>
        </div>
      )}

    </>
  );
}
