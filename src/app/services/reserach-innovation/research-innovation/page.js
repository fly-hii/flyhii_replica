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
          subject: "Service Quote Request - Research & Innovation | Flyhii Solutions Private Limited",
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
      <div className="page-title" data-aos="fade-down">
      <div className="breadcrumbs">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/"><i className="bi bi-house"></i> Home</a></li>
            <li className="breadcrumb-item"><a href="../reserach-innovation/research-innovation">Services</a></li>
            <li className="breadcrumb-item active current">Research and Innovation</li>

          </ol>
        </nav>
      </div>
      <div className="title-wrapper text-center mt-3">
        <h1 className="animate-fadeup">Empowering Innovation Through Collaboration</h1>
        <p className="opacity-90">Building the Future of Technology with Startups, Students & Institutions..</p>
      </div>
    </div>


  
  <section className="service-details section" id="research-innovation">
    <div className="container" data-aos="fade-up" data-aos-delay="100">
      <div className="row align-items-center gy-4">
        <div className="col-lg-5" data-aos="fade-right">
            <img src="/assets/img/services/research and innovation/Intro.png" className="image-box" alt="Innovation" />
        </div>
        <div className="col-lg-7 service-content" data-aos="fade-left">
          <h2>Driving Innovation at Scale</h2>
          <p className="lead">
            At Flyhii Solutions Private Limited, we believe innovation grows stronger through collaboration.
            Our mission is to bridge the gap between education, research, and industry by empowering early-stage
            startups, nurturing young talent, and supporting institutions in becoming future-ready innovation hubs.
          </p>
          <p>
            With a focus on deep technology, AI, and product innovation, we help transform great ideas into scalable,
            market-ready products.
          </p>
        </div>
      </div>
    </div>
  </section>

  
  <section className="service-details section" id="research-innovation">
    <div className="container" data-aos="fade-up" data-aos-delay="150">
      <div className="row gy-4 align-items-center">
        <div className="col-md-8" data-aos="fade-right">
          <h2>Inspired Leadership. Collaborative Vision.</h2>
          <p>
            Our CEO recently represented Flyhii Solutions at the Global Startups Club, Hyderabad — sharing our commitment
            to enabling startups that have exceptional ideas but face challenges around funding, manpower, or technical expertise.
          </p>
          <blockquote className="blockquote">
            <p>“Innovation is not just about technology — it’s about empowering people who can create it.”</p>
          </blockquote>
        </div>
        <div className="col-md-4" data-aos="fade-left">
          <img src="/assets/img/services/research and innovation/ceo message.png" className="image-box" alt="CEO Message" />
        </div>
      </div>
    </div>
  </section>



<section className="service-details section py-5" id="research-innovation">
  <div className="container" data-aos="fade-up">

    <h2 className="text-center fw-bold mb-2">Startup Empowerment Program</h2>
    <p className="lead text-center mb-4">
      Supporting Early-Stage Startups With End-to-End Product Development
    </p>

    
    <div className="row g-4 justify-content-center">
      <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
        <img src="/assets/img/services/research and innovation/sep/27.png" 
             className="image-box" alt="" />
      </div>
      <div className="col-md-4" data-aos="fade-up" data-aos-delay="150">
        <img src="/assets/img/services/research and innovation/sep/26.png" 
             className="image-box" alt="" />
      </div>
      <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
        <img src="/assets/img/services/research and innovation/sep/28.png" 
             className="image-box" alt="" />
      </div>
    </div>

    
    <div className="row gy-4 mt-4">

      <div className="col-md-6">
        <ul className="list-unstyled fs-5">
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-people-fill feature-icon"></i>
            Dedicated development teams
          </li>
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-lightbulb-fill feature-icon"></i>
            R&D-backed technology consulting
          </li>
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-box-seam-fill feature-icon"></i>
            Prototype creation & MVP development
          </li>
        </ul>
      </div>

      <div className="col-md-6">
        <ul className="list-unstyled fs-5">
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-cpu-fill feature-icon"></i>
            AI, automation & product engineering support
          </li>
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-diagram-3-fill feature-icon"></i>
            Software architecture & cloud implementation
          </li>
          <li className="mb-3 d-flex align-items-center">
            <i className="bi bi-graph-up-arrow feature-icon"></i>
            End-to-end product scaling support
          </li>
        </ul>
      </div>

    </div>

    
    <div className="text-center mt-4">
      <a href="https://calendar.app.google/nwGYM2sgqEvXVFrSA" className="btn-orange-theme">
        Join the Program
      </a>
    </div>

  </div>
</section>

  
  <section className="service-details section" id="research-innovation">

    <div className="container" data-aos="fade-up">
      <div className="row gy-4">
        <div className="col-lg-6">
          <h2>R&D Incubation Cells</h2>
          <p className="lead">Creating Real-World Learning Experiences for Students</p>
          <ul>
            <li>1–2 months real-time project training</li>
            <li>Hands-on exposure to corporate workflows</li>
            <li>Mentoring from experienced professionals</li>
            <li>Live industry project involvement</li>
            <li>Research-led innovation challenges</li>
          </ul>
        </div>
        <div className="col-lg-6" data-aos="zoom-in">
          <img src="/assets/img/services/research and innovation/R&D .png" className="image-box" alt="Incubation" />
        </div>
      </div>
    </div>
  </section>

  
  <section className="service-details section" id="research-innovation">
    <div className="container" data-aos="fade-up">
      <h2>Centre of Excellence (CoE) Program</h2>
      <p className="lead">Transforming Academic Institutions into Innovation Hubs</p>
      <div className="row gy-4 mt-2">
        <div className="col-md-6">
          <ul>
            <li>AI & ML Learning Labs</li>
            <li>Software Product Development Cells</li>
            <li>Startup Support & Ideation Labs</li>
          </ul>
        </div>
        <div className="col-md-6">
          <ul>
            <li>Guest lectures, workshops & hackathons</li>
            <li>Access to Flyhii’s expert R&D team</li>
            <li>Joint research & product development</li>
          </ul>
        </div>
      </div>
      <div className="row mt-3">
        <div className="col-md-4" data-aos="fade-up">
          <img src="/assets/img/services/research and innovation/AI & ML/31.png " className="image-box" alt="" />
        </div>
        <div className="col-md-4" data-aos="fade-up" data-aos-delay="100">
          <img src="/assets/img/services/research and innovation/AI & ML/30.png" className="image-box" alt="" />
        </div>
        <div className="col-md-4" data-aos="fade-up" data-aos-delay="200">
          <img src="/assets/img/services/research and innovation/AI & ML/32.png" className="image-box" alt="" />
        </div>
      </div>
    </div>
  </section>

  
  <section className="service-details section" id="research-innovation">

    <div className="container" data-aos="fade-up" data-aos-delay="100">
      <h2>Collaboration Opportunities</h2>
      <p className="lead">Work With Us to Build the Future</p>
      <div className="row gy-4 align-items-center">
        <div className="col-md-6">
          <p>We invite:</p>
          <ul>
            <li>Engineering Colleges</li>
            <li>Universities</li>
            <li>Innovation Hubs & Incubation Centers</li>
            <li>Skill Development Institutions</li>
          </ul>
          <p>
            Together, we can build an ecosystem where startups innovate, students learn, and institutions become advanced
            technology leaders.
          </p>
        </div>
        <div className="col-md-6" data-aos="zoom-in">
          <img src="/assets/img/services/research and innovation/Collaboration Opportunities/33.png" className="image-box" alt="" />
        </div>
      </div>
    </div>
  </section>

  
  <section className="service-details section" id="research-innovation">

    <div className="container" data-aos="fade-up">
      <div className="row gy-4 align-items-center">
        <div className="col-lg-6" data-aos="fade-right">
          <img src="/assets/img/services/research and innovation/Our Vision for the Future.png" className="image-box" alt="Vision Image" />
        </div>
        <div className="col-lg-6" data-aos="fade-left">
          <h2>Our Vision for the Future</h2>
          <ul>
            <li>Strong R&D culture</li>
            <li>Practical industry exposure</li>
            <li>Multi-institution collaboration</li>
            <li>Scalable product development</li>
            <li>Advanced technology adoption</li>
            <li>Innovation-driven learning models</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
    
    <section className="section flyhii-dark-section py-5" data-aos="fade-up">
      <div className="container text-center">
        <div className="section-header mb-5">
          <h2 className="text-gradient-orange fw-bold">Partner With Us & Build Your Centre of Excellence</h2>
          <p className="lead text-light opacity-90">We take pride in driving innovation through research excellence and cutting-edge technology development.</p>
        </div>

        <div className="service-testimonial mx-auto" style={{ "maxWidth": "700px" }}>
          <div className="testimonial-content p-4 rounded-4 shadow-lg position-relative"
            style={{ "background": "rgba(255, 255, 255, 0.04)", "border": "1px solid rgba(255, 122, 0, 0.2)" }}>
            <p className="fst-italic text-light opacity-90 mb-4">
               Let’s shape the next generation of innovators-together <strong className="text-orange">80% faster</strong>!"
            </p>

            <div className="testimonial-author d-flex align-items-center justify-content-center gap-3">
              <img src="/assets/img/person/Bhavya_pilliboina.jpg" alt="Bhavya Pilliboina"
                className="author-image rounded-circle border border-2 border-orange"
                style={{ "width": "70px", "height": "70px", "objectFit": "cover" }} />
              <div className="author-info text-start">
                <h5 className="text-white mb-1">Bhavya Pilliboina</h5>
                <span className="text-light opacity-80 small">Project Manager</span>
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

          .btn-orange-theme:hover,
          .btn-orange-theme:focus {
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
        <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
          Contact Us for Research & Innovation Collaboration
          <i className="bi bi-gear-wide-connected"></i>
        </a></div>
    </section>
    </>
  );
}
