"use client";

import { useState } from "react";
import Link from "next/link";

export default function PortfolioDetails() {
  const [activeAccordion, setActiveAccordion] = useState(1); // 1: Overview, 2: Challenge, 3: Solution
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = [
    "/assets/img/portfolio/portfolio-5.webp",
    "/assets/img/portfolio/portfolio-7.webp",
    "/assets/img/portfolio/portfolio-8.webp",
  ];

  const thumbnails = [
    "/assets/img/portfolio/portfolio-4.webp",
    "/assets/img/portfolio/portfolio-6.webp",
    "/assets/img/portfolio/portfolio-11.webp",
    "/assets/img/portfolio/portfolio-12.webp",
  ];

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <>
      {/* Page Title */}
      <div className="page-title">
        <div className="breadcrumbs">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link href="/">
                  <i className="bi bi-house"></i> Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link href="/store">Category</Link>
              </li>
              <li className="breadcrumb-item active current">Portfolio Details</li>
            </ol>
          </nav>
        </div>

        <div className="title-wrapper">
          <h1>Portfolio Details</h1>
          <p>
            Take a deep dive into our innovative financial dashboard application project details.
          </p>
        </div>
      </div>

      {/* Portfolio Details Section */}
      <section id="portfolio-details" className="portfolio-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-6" data-aos="fade-right">
              <div className="portfolio-details-media">
                <div className="main-image position-relative">
                  <div className="portfolio-details-slider swiper-initialized">
                    <div className="swiper-wrapper">
                      <div className="swiper-slide text-center">
                        <img
                          src={images[activeImageIndex]}
                          alt="Portfolio Image"
                          className="img-fluid rounded"
                          style={{ maxHeight: "400px", width: "100%", objectFit: "cover" }}
                        />
                      </div>
                    </div>
                    {/* Manual Sliders Nav */}
                    <div
                      className="swiper-button-prev position-absolute top-50 start-0 translate-middle-y ms-3 bg-dark text-white rounded-circle p-2 cursor-pointer"
                      onClick={prevImage}
                      style={{ zIndex: 10, opacity: 0.8 }}
                    >
                      <i className="bi bi-chevron-left"></i>
                    </div>
                    <div
                      className="swiper-button-next position-absolute top-50 end-0 translate-middle-y me-3 bg-dark text-white rounded-circle p-2 cursor-pointer"
                      onClick={nextImage}
                      style={{ zIndex: 10, opacity: 0.8 }}
                    >
                      <i className="bi bi-chevron-right"></i>
                    </div>
                  </div>
                </div>

                <div className="thumbnail-grid" data-aos="fade-up" data-aos-delay="200">
                  <div className="row g-2 mt-3">
                    {thumbnails.map((thumb, idx) => (
                      <div key={idx} className="col-3">
                        <a href={thumb} target="_blank" rel="noopener noreferrer">
                          <img
                            src={thumb}
                            alt={`Gallery Image ${idx + 1}`}
                            className="img-fluid rounded hover-shadow"
                            style={{ cursor: "pointer", transition: "0.3s" }}
                          />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="tech-stack-badges" data-aos="fade-up" data-aos-delay="300">
                  <span>Angular</span>
                  <span>Express.js</span>
                  <span>PostgreSQL</span>
                  <span>GraphQL</span>
                  <span>Firebase</span>
                </div>
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left">
              <div className="portfolio-details-content">
                <div className="project-meta">
                  <div className="badge-wrapper">
                    <span className="project-badge">UX/UI Design</span>
                  </div>
                  <div className="date-client">
                    <div className="meta-item">
                      <i className="bi bi-calendar-check"></i>
                      <span>September 2024</span>
                    </div>
                    <div className="meta-item">
                      <i className="bi bi-buildings"></i>
                      <span>DigitalCraft Solutions</span>
                    </div>
                  </div>
                </div>

                <h2 className="project-title">Innovative Financial Dashboard App</h2>

                <div className="project-website">
                  <i className="bi bi-link-45deg"></i>
                  <a href="https://projectwebsite.example.com" target="_blank" rel="noopener noreferrer">
                    projectwebsite.example.com
                  </a>
                </div>

                <div className="project-overview">
                  <p className="lead">
                    Transforming user experience by converting complex multi-layered bank ledger datasets
                    into responsive, clean, and real-time dashboard analytics.
                  </p>

                  <div className="accordion project-accordion" id="portfolio-details-projectAccordion">
                    {/* Overview */}
                    <div className="accordion-item" data-aos="fade-up">
                      <h2 className="accordion-header">
                        <button
                          className={`accordion-button ${activeAccordion !== 1 ? "collapsed" : ""}`}
                          type="button"
                          onClick={() => setActiveAccordion(activeAccordion === 1 ? null : 1)}
                        >
                          <i className="bi bi-clipboard-data me-2"></i> Project Overview
                        </button>
                      </h2>
                      <div className={`accordion-collapse collapse ${activeAccordion === 1 ? "show" : ""}`}>
                        <div className="accordion-body">
                          <p>
                            Cras ultricies ligula sed magna dictum porta. Nulla quis lorem ut libero
                            malesuada feugiat. Curabitur non nulla sit amet nisl tempus convallis quis ac
                            lectus. Pellentesque in ipsum id orci porta dapibus. Vestibulum ac diam sit amet
                            quam vehicula elementum sed sit amet dui.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Challenge */}
                    <div className="accordion-item" data-aos="fade-up" data-aos-delay="100">
                      <h2 className="accordion-header">
                        <button
                          className={`accordion-button ${activeAccordion !== 2 ? "collapsed" : ""}`}
                          type="button"
                          onClick={() => setActiveAccordion(activeAccordion === 2 ? null : 2)}
                        >
                          <i className="bi bi-exclamation-diamond me-2"></i> The Challenge
                        </button>
                      </h2>
                      <div className={`accordion-collapse collapse ${activeAccordion === 2 ? "show" : ""}`}>
                        <div className="accordion-body">
                          <p>
                            Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Vivamus suscipit
                            tortor eget felis porttitor volutpat. Curabitur aliquet quam id dui posuere
                            blandit. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.
                            Sed porttitor lectus nibh.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Solution */}
                    <div className="accordion-item" data-aos="fade-up" data-aos-delay="200">
                      <h2 className="accordion-header">
                        <button
                          className={`accordion-button ${activeAccordion !== 3 ? "collapsed" : ""}`}
                          type="button"
                          onClick={() => setActiveAccordion(activeAccordion === 3 ? null : 3)}
                        >
                          <i className="bi bi-award me-2"></i> The Solution
                        </button>
                      </h2>
                      <div className={`accordion-collapse collapse ${activeAccordion === 3 ? "show" : ""}`}>
                        <div className="accordion-body">
                          <p>
                            Donec sollicitudin molestie malesuada. Curabitur arcu erat, accumsan id
                            imperdiet et, porttitor at sem. Vestibulum ante ipsum primis in faucibus
                            orci luctus et ultrices posuere cubilia Curae; Donec velit neque, auctor
                            sit amet aliquam vel, ullamcorper sit amet ligula.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="project-features" data-aos="fade-up" data-aos-delay="300">
                  <h3>
                    <i className="bi bi-stars"></i> Key Features
                  </h3>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <ul className="feature-list">
                        <li>
                          <i className="bi bi-check2-circle"></i> Real-time Data Visualization
                        </li>
                        <li>
                          <i className="bi bi-check2-circle"></i> User Role Management
                        </li>
                        <li>
                          <i className="bi bi-check2-circle"></i> Secure Authentication
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <ul className="feature-list">
                        <li>
                          <i className="bi bi-check2-circle"></i> Customizable Dashboards
                        </li>
                        <li>
                          <i className="bi bi-check2-circle"></i> Data Export Options
                        </li>
                        <li>
                          <i className="bi bi-check2-circle"></i> Multi-device Support
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="cta-buttons" data-aos="fade-up" data-aos-delay="400">
                  <a href="#" className="btn-view-project">
                    View Live Project
                  </a>
                  <Link href="/store" className="btn-next-project">
                    Back to Store <i className="bi bi-arrow-right"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
