import Link from "next/link";

export default function NotFound() {
  return (
    <section id="error-404" className="error-404 section min-vh-100 d-flex align-items-center">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row justify-content-center">
          <div className="col-lg-8 text-center">
            <div className="error-number" data-aos="zoom-in" data-aos-delay="200">
              404
            </div>

            <h1 className="error-title" data-aos="fade-up" data-aos-delay="300">
              Page Not Found
            </h1>

            <p className="error-description" data-aos="fade-up" data-aos-delay="400">
              The page you are looking for might have been removed, had its name changed, or is
              temporarily unavailable. Please double check the URL or use the home link to start
              over.
            </p>

            <div className="error-actions" data-aos="fade-up" data-aos-delay="500">
              <Link href="/" className="btn btn-primary d-inline-flex align-items-center gap-2">
                <i className="bi bi-house"></i>
                <span>Back to Home</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="row justify-content-center mt-5">
          <div className="col-lg-10">
            <div className="helpful-links" data-aos="fade-up" data-aos-delay="600">
              <h3>You might be looking for:</h3>
              <div className="links-grid">
                <Link href="/#about" className="link-item">
                  <i className="bi bi-info-circle"></i>
                  <span>About Us</span>
                </Link>
                <Link href="/#contact" className="link-item">
                  <i className="bi bi-telephone"></i>
                  <span>Contact</span>
                </Link>
                <Link href="/#services" className="link-item">
                  <i className="bi bi-grid-3x3-gap"></i>
                  <span>Services</span>
                </Link>
                <Link href="/careers" className="link-item">
                  <i className="bi bi-briefcase"></i>
                  <span>Careers</span>
                </Link>
                <Link href="/solutions" className="link-item">
                  <i className="bi bi-journal-text"></i>
                  <span>Solutions</span>
                </Link>
                <Link href="/privacy" className="link-item">
                  <i className="bi bi-shield-check"></i>
                  <span>Privacy Policy</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
