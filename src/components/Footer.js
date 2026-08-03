"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const isDarkPage = pathname === "/launch-lab";

  // Hide the footer entirely on the AI chat page
  if (pathname === "/ai") {
    return null;
  }

  return (
    <footer id="footer" className="footer position-relative dark-background">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <a href="/" className="logo d-flex align-items-center">
              <img src="/assets/img/logo.png" alt="Flyhii Solutions Logo" style={{ maxHeight: "50px", height: "auto", width: "auto", objectFit: "contain" }} />
            </a>
            <div className="footer-contact pt-3">
              <p>Flyhii Solutions Private Limited</p>
              <p>
                Plot No: 203, Near Hyd Stories, Siddhi Vinayak Nagar,
                <br />
                Madhapur, Hyderabad, Telangana 500081, India.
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

          <div className="col-lg-2 col-md-3 col-6 footer-links">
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

          <div className="col-lg-2 col-md-3 col-6 footer-links">
            <h4>Capabilities</h4>
            <ul>
              <li>
                <Link href="/solutions/etl-pipeline-agent">
                  ETL Pipeline Agent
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
                <Link href="/solutions/law-agent">
                  Law Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/recruitment-agent">
                  Recruitment Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/edi-agent">
                  EDI Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/aqua-agent">
                  Aqua Agent
                </Link>
              </li>
              <li>
                <Link href="/solutions/trade-agent">
                  Trade Agent
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 col-6 footer-links">
            <h4>Industries</h4>
            <ul>
              <li>
                <Link href="/solutions/banking">Banking</Link>
              </li>
              <li>
                <Link href="/solutions/healthcare">Healthcare</Link>
              </li>
              <li>
                <Link href="/solutions/real-estate">Real Estate</Link>
              </li>
              <li>
                <Link href="/solutions/fleet-management">Fleet Management</Link>
              </li>
              <li>
                <Link href="/solutions/rnd">Research & Development</Link>
              </li>
              <li>
                <Link href="/solutions/ocean-management">Ocean Management</Link>
              </li>
              <li>
                <Link href="/solutions/insurance">Insurance</Link>
              </li>
              <li>
                <Link href="/solutions/energy-intelligence">Energy Intelligence</Link>
              </li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-3 col-6 footer-links">
            <h4>Resources</h4>
            <ul>
              <li>
                <Link href="/privacy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms">Terms & Conditions</Link>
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
      </div>
    </footer>
  );
}
