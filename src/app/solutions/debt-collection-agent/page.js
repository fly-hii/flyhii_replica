"use client";

import Link from "next/link";

export default function DebtCollectionAgent() {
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
              <li className="breadcrumb-item active current">BFSI Debt Collection Agent</li>
            </ol>
          </nav>
        </div>

        <div className="title-wrapper text-center">
          <h1 className="fw-bold text-gradient-orange">BFSI Debt Collection Agent</h1>
          <p className="mt-2 lead text-light opacity-90">
            Empathetic, compliant, and multilingual automated debt collection for banks and NBFCs.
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
                  src="/assets/img/solutions/debt_collection_ui.png"
                  alt="BFSI Debt Collection Compliance Dashboard"
                  className="img-fluid rounded-4 shadow-lg border border-white-10"
                />
                <div className="glow-effect"></div>
              </div>
            </div>

            {/* Content on the Right */}
            <div className="col-lg-6" data-aos="fade-left">
              <div className="solution-content p-4 p-md-5 rounded-4 shadow-lg dark-card">
                <div className="badge-wrapper mb-3">
                  <span className="solution-badge">BFSI - Adya for Banks & NBFCs</span>
                </div>
                <h2 className="fw-bold text-white mb-3">
                  Collections done right — with built-in empathy and regulatory shields.
                </h2>
                <p className="lead text-light opacity-90 mb-4">
                  Automate and streamline your recovery operations securely. The BFSI Debt Collection Agent interacts with customers empathetically across multiple languages, evaluates payment sentiment, and proposes compliant, smart settlement plans while adhering strictly to global regulations.
                </p>
                <div className="benefits-list mb-4">
                  <h5 className="text-white fw-bold mb-3">Key Capabilities</h5>
                  <ul className="list-unstyled text-light opacity-80">
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Empathetic Call Intelligence:</strong> Uses real-time speech analytics to monitor user sentiment and adjust conversation tones.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Smart Payment Plans:</strong> Automatically calculates and proposes tailored, flexible installment schedules.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>4 Compliance Shields:</strong> Follows strict regulatory frameworks (FDCPA, FCRA, TCPA, GLBA) out-of-the-box.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Portfolio Insights:</strong> Visualizes recovery trends, collection performance metrics, and active payment plans.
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
