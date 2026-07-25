"use client";

import Link from "next/link";

export default function CallCenterVoiceAgent() {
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
              <li className="breadcrumb-item active current">Call Center Voice Agent</li>
            </ol>
          </nav>
        </div>

        <div className="title-wrapper text-center">
          <h1 className="fw-bold text-gradient-orange">Call Center Voice Agent</h1>
          <p className="mt-2 lead text-light opacity-90">
            Omnichannel voice and chat agent built to resolve client queries at scale.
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
                  src="/assets/img/solutions/call_center_voice_ui.png"
                  alt="Voice AI Active Session Dashboard"
                  className="img-fluid rounded-4 shadow-lg border border-white-10"
                />
                <div className="glow-effect"></div>
              </div>
            </div>

            {/* Content on the Right */}
            <div className="col-lg-6" data-aos="fade-left">
              <div className="solution-content p-4 p-md-5 rounded-4 shadow-lg dark-card">
                <div className="badge-wrapper mb-3">
                  <span className="solution-badge">Call Center Voice - Customer Care</span>
                </div>
                <h2 className="fw-bold text-white mb-3">
                  Human-like conversations in 200+ languages with ultra-low latency.
                </h2>
                <p className="lead text-light opacity-90 mb-4">
                  Transform your customer experience with an autonomous call agent capable of understanding tone, sentiment, and intent. The Call Center Voice Agent provides live speech-to-text transcriptions, processes calls via intelligent routing maps, and resolves requests without long queues.
                </p>
                <div className="benefits-list mb-4">
                  <h5 className="text-white fw-bold mb-3">Key Capabilities</h5>
                  <ul className="list-unstyled text-light opacity-80">
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Live Speech-to-Text:</strong> Decodes and processes customer queries dynamically, enabling conversational, human-like voice response flow.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>Omnichannel Routing Flow:</strong> Directs inputs through NLP engines, auto-resolving common queries and generating support tickets.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>200+ Languages Support:</strong> Connects globally, adjusting dialects and speaking style based on user preference.
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-check-circle-fill me-2 text-orange"></i>
                      <strong>CRM & Knowledge Base Lookup:</strong> Pulls customer history and support documents on-the-fly to personalize answers.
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
