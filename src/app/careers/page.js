"use client";

import { useState } from "react";

export default function Careers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModal, setActiveModal] = useState(null); // null, 1 (Software Engineer), 2 (DevOps)

  const jobs = [
    {
      id: 1,
      title: "Software Engineer (Full Stack Developer)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "1 – 3 Years",
      desc: "We seek a skilled Full Stack Developer experienced in Java, Python, MERN, or MEAN stack to design, develop, and deploy scalable applications.",
      overview: "Design, develop, test, and deploy full-stack web applications. Collaborate across UI/UX, QA, DevOps, and product teams to deliver secure, high-performing solutions.",
      responsibilities: [
        "End-to-end development of web applications",
        "Build and maintain RESTful APIs/GraphQL services",
        "Optimize for performance, scalability, security",
        "Participate in sprints and agile processes",
        "Integrate third-party APIs & services",
        "Troubleshoot, debug, and enhance products",
      ],
      skills: [
        "Any Stack: Java (Spring Boot, Hibernate), Python (Django, FastAPI), MERN, or MEAN",
        "Strong OOPs, MVC/MVVM architecture",
        "HTML5, CSS3, JS (ES6+), TypeScript",
        "Cloud (AWS, Azure, GCP) & deployment",
        "CI/CD, Docker, Git",
      ],
      compensation: [
        "Competitive salary based on experience and technical expertise.",
        "Performance-based incentives and growth opportunities.",
      ],
      applyUrl: "https://www.aploye.com/jobs/full-stack-developer",
    },
    {
      id: 2,
      title: "DevOps Engineer",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "1 – 3 Years",
      desc: "We’re looking for a DevOps Engineer skilled in CI/CD, cloud infrastructure, and automation. Help us build scalable, reliable, and secure delivery pipelines.",
      overview: "Implement, automate, and streamline software delivery pipelines. Collaborate with development and operations teams to ensure efficient, reliable, and scalable deployments.",
      responsibilities: [
        "Design and manage CI/CD pipelines using Jenkins or GitHub Actions",
        "Automate infrastructure provisioning using Terraform or Ansible",
        "Manage and optimize Docker/Kubernetes clusters",
        "Ensure system scalability, security, and availability",
        "Collaborate with development teams for smooth deployments",
        "Implement robust monitoring and alerting solutions",
      ],
      skills: [
        "Version Control: Git, GitHub",
        "CI/CD Tools: Jenkins, GitHub Actions",
        "Containerization & Orchestration: Docker, Kubernetes",
        "Infrastructure as Code: Terraform, Ansible",
        "Cloud Platforms: AWS, Azure, GCP",
        "Monitoring & Logging: Prometheus, Grafana, ELK, CloudWatch",
      ],
      compensation: [
        "Competitive salary based on experience and technical expertise.",
        "Performance-based incentives and growth opportunities.",
      ],
      applyUrl: "mailto:hiring@flyhii.in?subject=DevOps Engineer Application",
    },
  ];

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <section id="careers" className="section" style={{ minHeight: "60vh" }}>
        <div className="container">
          <div className="section-title" data-aos="fade-up">
            <h2>Careers</h2>
            <p>
              Grow your future with us! Explore open roles and become part of our mission-driven
              team. More roles coming soon.
            </p>
          </div>

          {/* Search Bar */}
          <div className="search-jobs mb-4">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Job Cards Container */}
          <div className="job-list-row" id="jobsRow">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <div key={job.id} className="job-card" data-title={job.title}>
                  <div className="job-card-header">
                    <div>
                      <div className="job-title">{job.title}</div>
                      <div className="job-meta">
                        <span>
                          <i className="bi bi-geo-alt"></i> {job.location}
                        </span>
                        <span>
                          <i className="bi bi-clock"></i> {job.type}
                        </span>
                        <span>
                          <i className="bi bi-briefcase"></i> {job.experience}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="job-desc">{job.desc}</div>
                  <button
                    className="btn btn-orange"
                    type="button"
                    onClick={() => setActiveModal(job)}
                  >
                    View Details & Apply
                  </button>
                </div>
              ))
            ) : (
              <div className="text-center py-5 w-100">
                <p className="text-muted">No jobs matching your search criteria.</p>
              </div>
            )}
          </div>

          {/* Coming Soon Badge */}
          <div className="text-center mt-5">
            <span
              className="badge rounded-pill"
              style={{
                background: "linear-gradient(135deg,#FE7A27,#4338ca)",
                color: "#fff",
                padding: "12px 30px",
                fontSize: "1.1rem",
                boxShadow: "0 4px 16px rgba(254,122,39,0.14)",
              }}
            >
              More Opportunities Coming Soon!
            </span>
          </div>
        </div>
      </section>

      {/* JOB DETAIL MODAL */}
      {activeModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.75)" }}
          onClick={() => setActiveModal(null)}
        >
          <div
            className="modal-dialog modal-lg modal-dialog-centered"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="modal-content"
              style={{
                background: "#191a2f",
                color: "#fff",
                border: "1px solid #FE7A27",
              }}
            >
              <div
                className="modal-header"
                style={{ borderBottom: "1px solid rgba(254,122,39,0.2)" }}
              >
                <h5 className="modal-title">{activeModal.title}</h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setActiveModal(null)}
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                <h6>Job Overview</h6>
                <p>{activeModal.overview}</p>

                <h6>Key Responsibilities</h6>
                <ul>
                  {activeModal.responsibilities.map((resp, index) => (
                    <li key={index}>{resp}</li>
                  ))}
                </ul>

                <h6>Required Technical Skills</h6>
                <ul>
                  {activeModal.skills.map((skill, index) => (
                    <li key={index}>
                      {skill.includes(":") ? (
                        <>
                          <b>{skill.split(":")[0]}:</b>
                          {skill.split(":")[1]}
                        </>
                      ) : (
                        skill
                      )}
                    </li>
                  ))}
                </ul>

                <h6>Compensation</h6>
                <ul>
                  {activeModal.compensation.map((comp, index) => (
                    <li key={index}>{comp}</li>
                  ))}
                </ul>
              </div>
              <div
                className="modal-footer"
                style={{ borderTop: "1px solid rgba(254,122,39,0.2)" }}
              >
                <button
                  type="button"
                  className="btn btn-secondary me-2"
                  onClick={() => setActiveModal(null)}
                >
                  Close
                </button>
                <a
                  className="btn btn-orange"
                  href={activeModal.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
