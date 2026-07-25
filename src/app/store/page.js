"use client";

import { useState } from "react";
import Link from "next/link";

export default function Store() {
  const [portfolioFilter, setPortfolioFilter] = useState("*");
  const [activeLeaderIndex, setActiveLeaderIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: "Jennifer Martinez",
      role: "Product Designer",
      avatar: "/assets/img/person/person-f-12.webp",
      rating: 5,
      content:
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum consectetur adipiscing elit.",
      company: "TechCorp",
    },
    {
      id: 2,
      name: "Alexander Chen",
      role: "Frontend Engineer",
      avatar: "/assets/img/person/person-m-11.webp",
      rating: 5,
      content:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
      company: "InnovateLab",
    },
    {
      id: 3,
      name: "Rachel Taylor",
      role: "Marketing Lead",
      avatar: "/assets/img/person/person-f-8.webp",
      rating: 5,
      content:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident.",
      company: "GrowthCo",
    },
  ];

  const portfolioItems = [
    {
      id: 1,
      type: "Web Design",
      category: "filter-web",
      title: "Digital Innovation Platform",
      image: "/assets/img/portfolio/portfolio-7.webp",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.",
      tech: ["React", "Node.js", "AWS"],
      rating: 4.8,
    },
    {
      id: 2,
      type: "Mobile App",
      category: "filter-mobile",
      title: "Smart Productivity App",
      image: "/assets/img/portfolio/portfolio-8.webp",
      desc: "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
      tech: ["Flutter", "Firebase", "AI"],
      rating: 4.9,
    },
    {
      id: 3,
      type: "Branding",
      category: "filter-branding",
      title: "Modern Brand Identity",
      image: "/assets/img/portfolio/portfolio-9.webp",
      desc: "Mauris blandit aliquet elit, eget tincidunt nibh pulvinar a. Curabitur arcu erat, accumsan id.",
      tech: ["Illustrator", "Figma", "Brand"],
      rating: 5.0,
    },
    {
      id: 4,
      type: "UI/UX",
      category: "filter-ui",
      title: "SaaS Dashboard Design",
      image: "/assets/img/portfolio/portfolio-10.webp",
      desc: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.",
      tech: ["Figma", "Prototyping", "UX"],
      rating: 4.7,
    },
    {
      id: 5,
      type: "E-commerce",
      category: "filter-web",
      title: "E-commerce Platform",
      image: "/assets/img/portfolio/portfolio-11.webp",
      desc: "Donec rutrum congue leo eget malesuada. Vivamus magna justo, lacinia eget consectetur sed.",
      tech: ["Shopify", "React", "API"],
      rating: 4.6,
    },
    {
      id: 6,
      type: "Fintech",
      category: "filter-mobile",
      title: "Fintech Mobile Solution",
      image: "/assets/img/portfolio/portfolio-12.webp",
      desc: "Cras ultricies ligula sed magna dictum porta. Proin eget tortor risus. Sed porttitor lectus nibh.",
      tech: ["Swift", "Kotlin", "Blockchain"],
      rating: 4.8,
    },
  ];

  const leaders = [
    {
      id: 1,
      name: "Jennifer Walsh",
      position: "Chief Executive Officer",
      image: "/assets/img/person/person-f-14.webp",
      bio: "Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id.",
      contact: { email: "#", linkedin: "#" },
    },
    {
      id: 2,
      name: "Robert Martinez",
      position: "Chief Technology Officer",
      image: "/assets/img/person/person-m-13.webp",
      bio: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis.",
      contact: { email: "#", github: "#" },
    },
    {
      id: 3,
      name: "Lisa Thompson",
      position: "Head of Operations",
      image: "/assets/img/person/person-f-5.webp",
      bio: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      contact: { email: "#", twitter: "#" },
    },
    {
      id: 4,
      name: "Alex Garcia",
      position: "VP of Marketing",
      image: "/assets/img/person/person-m-9.webp",
      bio: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.",
      contact: { email: "#", instagram: "#" },
    },
  ];

  const filteredPortfolio =
    portfolioFilter === "*"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === portfolioFilter);

  return (
    <>
      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Testimonials</h2>
          <p>Read what our global clients say about our AI and software delivery expertise.</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            {testimonials.map((t) => (
              <div key={t.id} className="col-lg-4 col-md-6">
                <div className="testimonial-card h-100" data-aos="zoom-in">
                  <div className="testimonial-header">
                    <div className="user-avatar">
                      <img src={t.avatar} alt={t.name} />
                    </div>
                    <div className="user-info">
                      <h3>{t.name}</h3>
                      <span className="user-role">{t.role}</span>
                      <div className="rating">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <i key={i} className="bi bi-star-fill"></i>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="testimonial-content">
                    <div className="quote-mark">
                      <i className="bi bi-quote"></i>
                    </div>
                    <p>{t.content}</p>
                  </div>
                  <div className="testimonial-footer">
                    <div className="company-badge">
                      <i className="bi bi-building"></i>
                      <span>{t.company}</span>
                    </div>
                    <div className="verified-badge">
                      <i className="bi bi-patch-check-fill"></i>
                      <span>Verified</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="portfolio section">
        <div className="container section-title" data-aos="fade-up">
          <h2>Portfolio</h2>
          <p>Explore some of our recent digital innovation and web engineering highlights.</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="isotope-layout">
            <ul className="portfolio-filters isotope-filters" data-aos="fade-up">
              <li
                onClick={() => setPortfolioFilter("*")}
                className={portfolioFilter === "*" ? "filter-active" : ""}
              >
                All Projects
              </li>
              <li
                onClick={() => setPortfolioFilter("filter-web")}
                className={portfolioFilter === "filter-web" ? "filter-active" : ""}
              >
                Web Design
              </li>
              <li
                onClick={() => setPortfolioFilter("filter-mobile")}
                className={portfolioFilter === "filter-mobile" ? "filter-active" : ""}
              >
                Mobile Apps
              </li>
              <li
                onClick={() => setPortfolioFilter("filter-branding")}
                className={portfolioFilter === "filter-branding" ? "filter-active" : ""}
              >
                Branding
              </li>
              <li
                onClick={() => setPortfolioFilter("filter-ui")}
                className={portfolioFilter === "filter-ui" ? "filter-active" : ""}
              >
                UI/UX
              </li>
            </ul>

            {/* Portfolio Items Container */}
            <div className="row gy-4 isotope-container" data-aos="fade-up" data-aos-delay="200">
              {filteredPortfolio.map((item) => (
                <div key={item.id} className="col-xl-4 col-lg-6 portfolio-item">
                  <div className="portfolio-wrapper">
                    <div className="portfolio-image">
                      <img src={item.image} alt={item.title} className="img-fluid" loading="lazy" />
                      <div className="portfolio-hover">
                        <div className="portfolio-actions">
                          <a
                            href={item.image}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="action-btn preview-btn"
                            title="Preview Project"
                          >
                            <i className="bi bi-eye"></i>
                          </a>
                          <Link href="/portfolio-details" className="action-btn details-btn" title="View Details">
                            <i className="bi bi-arrow-up-right"></i>
                          </Link>
                        </div>
                      </div>
                    </div>
                    <div className="portfolio-content">
                      <div className="portfolio-meta">
                        <span className="project-type">{item.type}</span>
                        <div className="project-rating">
                          <i className="bi bi-star-fill"></i>
                          <span>{item.rating}</span>
                        </div>
                      </div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                      <div className="portfolio-tech">
                        {item.tech.map((t, idx) => (
                          <span key={idx} className="tech-badge">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="portfolio-cta text-center mt-5" data-aos="fade-up">
            <h4>Ready to start your next project?</h4>
            <p>Let's work together to bring your digital vision to life</p>
            <div className="cta-buttons">
              <Link href="/#contact" className="btn btn-primary me-2">
                Start a Project
              </Link>
              <button onClick={() => setPortfolioFilter("*")} className="btn btn-outline">
                View All Work
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team Carousel Section */}
      <section className="section py-5 light-background">
        <div className="container">
          <div className="row mt-5">
            <div className="col-12">
              <div className="team-carousel-wrapper" data-aos="fade-up">
                <h4 className="carousel-title text-center mb-4">Leadership Team</h4>

                <div className="row gy-4">
                  {leaders.map((leader, index) => (
                    <div key={leader.id} className="col-lg-3 col-md-6">
                      <div className="leader-card">
                        <div className="leader-image">
                          <img src={leader.image} alt={leader.name} />
                        </div>
                        <div className="leader-info">
                          <h5>{leader.name}</h5>
                          <span className="position">{leader.position}</span>
                          <p>{leader.bio}</p>
                          <div className="leader-contact">
                            {Object.entries(leader.contact).map(([type, url]) => (
                              <a key={type} href={url} className="contact-btn">
                                <i
                                  className={`bi bi-${
                                    type === "email"
                                      ? "envelope"
                                      : type === "linkedin"
                                      ? "linkedin"
                                      : type === "github"
                                      ? "github"
                                      : type === "twitter"
                                      ? "twitter-x"
                                      : "instagram"
                                  }`}
                                ></i>
                              </a>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
