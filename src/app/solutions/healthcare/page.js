"use client";

import Link from "next/link";

export default function Healthcare() {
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
                <a href="#">Solutions</a>
              </li>
              <li className="breadcrumb-item active current">Healthcare Agent</li>
            </ol>
          </nav>
        </div>

        <div className="title-wrapper text-center">
          <h1 className="fw-bold text-gradient-orange">Healthcare Agent</h1>
          <p className="mt-2 lead text-light opacity-90">
            Intelligent AI solutions for drug discovery acceleration, supply chain tracking, and remote patient care.
          </p>
        </div>
      </div>

      {/* Main Section */}
      <section className="section py-5 solution-details-section">
        <div className="container" data-aos="fade-up">
          <div className="row align-items-center gy-5">
            {/* Image on the Left */}
            <div className="col-lg-6" data-aos="fade-right">
              <div className="solution-image-container position-relative">
                <img
                  src="/assets/img/solutions/healthcare_ai_ui.png"
                  alt="Aethel Healthcare Command Center Dashboard"
                  className="img-fluid rounded-4 shadow-lg border border-white-10"
                />
                <div className="glow-effect"></div>
              </div>
            </div>

            {/* Content on the Right */}
            <div className="col-lg-6" data-aos="fade-left">
              <div className="solution-content p-4 p-md-5 rounded-4 shadow-lg dark-card">
                <div className="badge-wrapper mb-3">
                  <span className="solution-badge">Healthcare - AI Research & Logistics</span>
                </div>
                <h2 className="fw-bold text-white mb-3">
                  Accelerating life sciences and patient monitoring with active AI.
                </h2>
                <p className="lead text-light opacity-90 mb-4">
                  Bring advanced automation and machine learning to medical domains. The Healthcare Agent enables research teams to analyze molecular binding affinity, optimizes pharmaceutical supply logistics with real-time mapping, and supports remote clinics with patient vitals monitoring dashboards.
                </p>
                <div className="benefits-list mb-4">
                  <h5 className="text-white fw-bold mb-3">Key Capabilities</h5>
                  <ul className="list-unstyled text-light opacity-80">
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Drug Discovery Acceleration:</strong> Models complex molecular bonding profiles to screen drug candidates 10x faster.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Pharmaceutical Supply Chain Maps:</strong> Monitors drug distribution lanes, active shipments, and critical vaccine stocks globally.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Remote Patient Care Dashboards:</strong> Displays live vitals, oxygen levels, and temperature trends, alerting hospital ward staff.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Clinical Workflow Automation:</strong> Auto-transcribes doctor-patient discussions to update electronic health records safely.
                    </li>
                  </ul>
                </div>
                <div className="ctas-wrapper d-flex gap-3 flex-wrap">
                  <a href="#" onClick={showCalendar} className="btn btn-orange-theme">
                    Book a Demo <i className="bi bi-calendar-check ms-2"></i>
                  </a>
                  <a href="/#contact" className="btn btn-outline-light rounded-pill px-4">
                    Join Waitlist
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
