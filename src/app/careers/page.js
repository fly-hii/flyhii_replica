"use client";

import { useState } from "react";

export default function Careers() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModal, setActiveModal] = useState(null); // null, 1 (Software Engineer), 2 (DevOps)

  const jobs = [
    {
      id: 1,
      title: "AI Solutions Engineer (GenAI & LLMs)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 5 Years",
      desc: "Build and deploy intelligent AI agents and enterprise solutions using LLMs, RAG architectures, and modern web frameworks.",
      overview: "Design, develop, and integrate AI models, LLMs, and custom agents for enterprise solutions. Collaborate with full-stack teams.",
      responsibilities: ["Develop specialized AI agents", "Build scalable RAG pipelines", "Fine-tune LLMs", "Integrate Vector DBs"],
      skills: ["LangChain, LlamaIndex, OpenAI", "Python, JavaScript", "Vector DBs, AWS/Azure AI"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=AI Solutions Engineer"
    },
    {
      id: 2,
      title: "Full Stack Engineer (Next.js & Cloud)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "1 – 4 Years",
      desc: "Craft scalable user interfaces and robust backends for our AI-powered products and platforms.",
      overview: "Implement responsive web apps that interface with our AI agents. Ensure efficient data flow.",
      responsibilities: ["Build frontends with Next.js", "Develop APIs with Node/Python", "Integrate complex AI services"],
      skills: ["React.js, Next.js", "Node.js, Python", "PostgreSQL, MongoDB"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Full Stack Engineer"
    },
    {
      id: 3,
      title: "Cloud Architect (AWS/Azure)",
      location: "Hybrid / Remote",
      type: "Full-Time",
      experience: "5+ Years",
      desc: "Design and implement scalable, secure cloud infrastructure for our advanced AI enterprise solutions.",
      overview: "Lead the architectural design of cloud-native systems, ensuring high availability and robust security for AI pipelines.",
      responsibilities: ["Design cloud architectures", "Optimize infrastructure costs", "Ensure enterprise-grade security"],
      skills: ["AWS, Azure, GCP", "Terraform, Kubernetes", "Microservices Architecture"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Cloud Architect"
    },
    {
      id: 4,
      title: "Frontend Developer (React/Next.js)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "1 – 3 Years",
      desc: "Develop intuitive, high-performance interfaces for Flyhii's suite of AI products.",
      overview: "Work closely with UI/UX designers to translate designs into flawless frontend code.",
      responsibilities: ["Develop responsive UI components", "Optimize web performance", "Integrate REST/GraphQL APIs"],
      skills: ["React.js, Next.js, Redux", "Tailwind CSS, SCSS", "JavaScript/TypeScript"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Frontend Developer"
    },
    {
      id: 5,
      title: "Backend Engineer (Python/FastAPI)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 4 Years",
      desc: "Architect and build high-performance backend systems and APIs to power our AI agents.",
      overview: "Focus on creating scalable backend microservices, optimizing database queries, and handling concurrent requests.",
      responsibilities: ["Build scalable APIs with FastAPI/Django", "Optimize database interactions", "Implement robust authentication"],
      skills: ["Python, FastAPI, Django", "PostgreSQL, Redis", "Docker, RESTful APIs"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Backend Engineer"
    },
    {
      id: 6,
      title: "Data Engineer (ETL/Pipelines)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 5 Years",
      desc: "Design and maintain robust data pipelines to feed high-quality data into our AI models.",
      overview: "Develop highly scalable ETL processes to aggregate, transform, and load enterprise data.",
      responsibilities: ["Build complex ETL pipelines", "Ensure data quality and integrity", "Optimize data warehouse performance"],
      skills: ["Python, SQL", "Apache Spark, Airflow", "Snowflake, BigQuery"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Data Engineer"
    },
    {
      id: 7,
      title: "DevOps Engineer (CI/CD)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 4 Years",
      desc: "Automate software delivery pipelines and manage cloud infrastructure for high reliability.",
      overview: "Implement robust CI/CD, monitor system health, and ensure seamless deployment of our AI solutions.",
      responsibilities: ["Manage CI/CD pipelines", "Automate infrastructure provisioning", "Implement monitoring solutions"],
      skills: ["Jenkins, GitHub Actions", "Docker, Kubernetes", "Terraform, Ansible"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=DevOps Engineer"
    },
    {
      id: 8,
      title: "UI/UX Designer",
      location: "Remote",
      type: "Full-Time",
      experience: "2 – 4 Years",
      desc: "Create engaging, user-centric designs for our next-generation AI platforms.",
      overview: "Design intuitive interfaces that simplify complex AI interactions for enterprise users.",
      responsibilities: ["Create wireframes and prototypes", "Conduct user research", "Collaborate with developers"],
      skills: ["Figma, Adobe XD", "User Research, Prototyping", "Design Systems"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=UI/UX Designer"
    },
    {
      id: 9,
      title: "Product Manager (AI)",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "3 – 6 Years",
      desc: "Lead the product vision and roadmap for Flyhii's suite of AI agents and enterprise tools.",
      overview: "Bridge the gap between business needs and technical execution to deliver impactful AI products.",
      responsibilities: ["Define product strategy", "Manage product backlog", "Analyze market trends"],
      skills: ["Agile/Scrum", "Product Roadmapping", "Understanding of AI/ML trends"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Product Manager"
    },
    {
      id: 10,
      title: "Machine Learning Engineer",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 5 Years",
      desc: "Develop and deploy scalable machine learning models for real-world enterprise applications.",
      overview: "Train, test, and deploy predictive models, NLP algorithms, and computer vision systems.",
      responsibilities: ["Develop ML models", "Deploy models to production", "Monitor and retrain models"],
      skills: ["Python, R", "TensorFlow, PyTorch", "Scikit-Learn, Pandas"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Machine Learning Engineer"
    },
    {
      id: 11,
      title: "QA Automation Engineer",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "1 – 3 Years",
      desc: "Ensure the highest quality of our AI products through comprehensive automated testing.",
      overview: "Design and implement automated test scripts to validate complex software workflows.",
      responsibilities: ["Develop test automation frameworks", "Execute regression testing", "Identify and report defects"],
      skills: ["Selenium, Cypress", "Python, Java", "API Testing (Postman)"],
      compensation: ["Competitive salary.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=QA Automation Engineer"
    },
    {
      id: 12,
      title: "Tech Sales Executive",
      location: "Hyderabad",
      type: "Full-Time",
      experience: "2 – 5 Years",
      desc: "Drive the growth of our AI solutions by engaging with enterprise clients and identifying needs.",
      overview: "Pitch advanced AI agents to B2B clients, managing the full sales cycle from lead to closure.",
      responsibilities: ["Generate B2B leads", "Conduct product demos", "Negotiate and close contracts"],
      skills: ["B2B Tech Sales", "CRM Software (HubSpot/Salesforce)", "Excellent Communication"],
      compensation: ["Competitive salary + Commission.", "Performance-based incentives."],
      applyUrl: "mailto:hiring@flyhii.in?subject=Tech Sales Executive"
    }
  ];

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      <section id="careers" className="section" style={{ minHeight: "50vh", paddingTop: "120px" }}>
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
                background: "#ffffff",
                color: "#111111",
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
                  className="btn-close"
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
