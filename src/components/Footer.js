"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isDarkPage = pathname === "/launch-lab";

  return (
    <footer id="footer" className="footer position-relative dark-background">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <Link href="/" className="logo d-flex align-items-center">
              <img src="/assets/img/logo.png" alt="Flyhii Solutions Logo" style={{ maxHeight: "50px", height: "auto", width: "auto", objectFit: "contain" }} />
            </Link>
            <div className="footer-contact pt-3">
              <p>Flyhii Solutions Private Limited</p>
              <p>
                Plot No: 203, Near Hyd Stories, Siddhi Vinayak Nagar,
                <br />
                Madhapur, Hyderabad, Telangana 500081, India
              </p>
              <p className="mt-3">
                <strong>Phone:</strong> <span>+91 6309620343</span>
              </p>
              <p>
                <strong>Email:</strong> <span>contact@flyhii.in</span>
              </p>
            </div>
            <div className="social-links d-flex mt-4">
              <a href="https://twitter.com/flyhii" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-twitter-x"></i>
              </a>
              <a href="https://facebook.com/flyhii" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="https://instagram.com/flyhiipvtltd" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="https://linkedin.com/company/flyhii" target="_blank" rel="noopener noreferrer">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            {/* Left empty as per original styling structure if any, or spacer */}
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link href="/#hero">Home</Link>
              </li>
              <li>
                <Link href="/#about">About Us</Link>
              </li>
              <li>
                <Link href="/#services">Services</Link>
              </li>
              <li>
                <Link href="/#contact">Contact</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Our Solutions</h4>
            <ul>
              <li>
                <Link href="/solutions/gtm-agent">
                  GTM Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/enterprise-strategy-agent">
                  Enterprise Strategy Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/call-center-voice-agent">
                  Call Center Voice Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/debt-collection-agent">
                  BFSI - Debt Collection
                </Link>
              </li>
              <li>
                <Link href="/launch-lab">
                  Startups - Launch Lab
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Resources</h4>
            <ul>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms & Conditions</Link>
              </li>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
              <li>
                <Link href="/#blog">Blog</Link>
              </li>
              <li>
                <Link href="/#support">Support</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container copyright text-center mt-4">
        <p>
          © <span>Copyright</span>{" "}
          <strong className="px-1 sitename">Flyhii Solutions Private Limited</strong>{" "}
          <span>All Rights Reserved</span>
        </p>
        <div className="credits">
          Designed & Developed by{" "}
          <a href="https://flyhii.in" target="_blank" rel="noopener noreferrer">
            Flyhii Solutions Private Limited
          </a>
          <br />
          Empowering businesses with AI, cloud, and full-stack innovation.
        </div>
      </div>
    </footer>
  );
}
