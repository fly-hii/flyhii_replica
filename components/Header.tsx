"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const [mobileNavActive, setMobileNavActive] = useState(false);
  const [solutionsActive, setSolutionsActive] = useState(false);
  const [moreActive, setMoreActive] = useState(false);
  const [currentHash, setCurrentHash] = useState("");

  useEffect(() => {
    setCurrentHash(window.location.hash);
    const onHashChange = () => setCurrentHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [pathname]);

  const toggleMobileNav = () => {
    setMobileNavActive(!mobileNavActive);
    if (typeof document !== "undefined") {
      document.body.classList.toggle("mobile-nav-active");
    }
  };

  const closeMobileNav = () => {
    setSolutionsActive(false);
    setMoreActive(false);
    if (mobileNavActive) {
      setMobileNavActive(false);
      if (typeof document !== "undefined") {
        document.body.classList.remove("mobile-nav-active");
      }
    }
  };

  const toggleSolutionsMobile = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.innerWidth < 1200) {
      e.preventDefault();
      setSolutionsActive(!solutionsActive);
    }
  };

  const toggleMoreMobile = (e: React.MouseEvent) => {
    if (typeof window !== "undefined" && window.innerWidth < 1200) {
      e.preventDefault();
      setMoreActive(!moreActive);
    }
  };

  const showCalendar = (e: React.MouseEvent) => {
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
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <Link href="/" className="logo d-flex align-items-center me-auto me-xl-0" onClick={closeMobileNav}>
          <img
            src="/assets/img/logo.png"
            alt="Flyhii Solutions Logo"
            style={{ maxHeight: "52px", height: "auto", width: "auto", objectFit: "contain" }}
          />
        </Link>

        <nav id="navmenu" className="navmenu">
          <ul>
            <li>
              <Link
                href="/#hero"
                onClick={() => {
                  closeMobileNav();
                  setCurrentHash("");
                }}
                style={pathname === "/" && currentHash !== "#contact" ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/about"
                onClick={closeMobileNav}
                style={pathname === "/about" ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                About
              </Link>
            </li>

            <li>
              <Link
                href="/services"
                onClick={closeMobileNav}
                style={pathname?.startsWith("/services") ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                Services
              </Link>
            </li>

            {/* Solutions Mega Dropdown */}
            <li className={`dropdown mega-dropdown ${solutionsActive ? "active" : ""}`}>
              <a
                href="#"
                onClick={toggleSolutionsMobile}
                style={pathname?.startsWith("/solutions") ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                <span>Solutions</span>
              </a>
              <div className={`mega-dropdown-menu solutions-mega-menu ${solutionsActive ? "show" : ""}`}>
                <div className="mega-menu-content">
                  {/* Capabilities Column */}
                  <div className="mega-column">
                    <h6>Capabilities</h6>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                      <Link href="/solutions/etl-pipeline-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-diagram-3"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">ETL Pipeline Agent</span>
                          <span className="item-desc">ETL Pipelines</span>
                        </div>
                      </Link>

                      <Link href="/solutions/enterprise-strategy-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-bar-chart-line"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Enterprise Strategy Agent</span>
                          <span className="item-desc">Decision intelligence for PE, VC &amp; strategy</span>
                        </div>
                      </Link>

                      <Link href="/solutions/recruitment-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-people"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Recruitment Agent</span>
                          <span className="item-desc">Source, screen, schedule at scale</span>
                        </div>
                      </Link>

                      <Link href="/solutions/call-center-voice-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-telephone-fill"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Call Center Voice Agent</span>
                          <span className="item-desc">Omnichannel voice + chat at scale</span>
                        </div>
                      </Link>

                      <Link href="/solutions/law-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-briefcase"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Law Agent</span>
                          <span className="item-desc">Automated legal research &amp; compliance</span>
                        </div>
                      </Link>

                      <Link href="/solutions/edi-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-file-earmark-code"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">EDI Agent</span>
                          <span className="item-desc">Seamless electronic data interchange</span>
                        </div>
                      </Link>

                      <Link href="/solutions/aqua-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-water"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Aqua Agent</span>
                          <span className="item-desc">Water &amp; resource management analytics</span>
                        </div>
                      </Link>

                      <Link href="/solutions/trade-agent" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper cap-icon">
                          <i className="bi bi-graph-up-arrow"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Trade Agent</span>
                          <span className="item-desc">Intelligent trading &amp; market analysis</span>
                        </div>
                      </Link>
                    </div>
                  </div>

                  {/* Industries Column */}
                  <div className="mega-column">
                    <h6>Industries</h6>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 20px" }}>
                      <Link href="/solutions/fleet-management" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-truck"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Fleet Management System</span>
                          <span className="item-desc">Route optimization &amp; logistics tracking</span>
                        </div>
                      </Link>

                      <Link href="/solutions/rnd" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-flask"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Research &amp; Development</span>
                          <span className="item-desc">Data modeling &amp; rapid prototyping</span>
                        </div>
                      </Link>

                      <Link href="/solutions/ocean-management" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-water"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Ocean Management</span>
                          <span className="item-desc">Port operations &amp; maritime analytics</span>
                        </div>
                      </Link>

                      <Link href="/solutions/real-estate" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-building"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Real Estate</span>
                          <span className="item-desc">Property valuation &amp; smart building</span>
                        </div>
                      </Link>

                      <Link href="/solutions/banking" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-bank"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Banking Management System</span>
                          <span className="item-desc">Secure transactions &amp; fraud detection</span>
                        </div>
                      </Link>

                      <Link href="/solutions/healthcare" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-heart-pulse"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Healthcare</span>
                          <span className="item-desc">Drug discovery, supply chain &amp; remote care</span>
                        </div>
                      </Link>

                      <Link href="/solutions/insurance" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-shield-check"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Insurance Management</span>
                          <span className="item-desc">Automated claims &amp; risk assessment</span>
                        </div>
                      </Link>

                      <Link href="/solutions/energy-intelligence" onClick={closeMobileNav} className="mega-menu-item">
                        <div className="item-icon-wrapper ind-icon">
                          <i className="bi bi-lightning-charge"></i>
                        </div>
                        <div className="item-text-wrapper">
                          <span className="item-title">Energy Intelligence</span>
                          <span className="item-desc">Grid &amp; demand forecasting</span>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>

            {/* More Mega Dropdown */}
            <li className={`dropdown mega-dropdown ${moreActive ? "active" : ""}`}>
              <a
                href="#"
                onClick={toggleMoreMobile}
                style={pathname?.startsWith("/more") ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                <span>More</span>
              </a>
              <div className={`mega-dropdown-menu more-mega-menu ${moreActive ? "show" : ""}`}>
                <div className="mega-menu-content">
                  {/* Technologies Column */}
                  <div className="mega-column">
                    <h6>Technologies</h6>
                    <div className="sub-links-list">
                      <Link href="/more/technologies/dot-net" onClick={closeMobileNav}>.NET</Link>
                      <Link href="/more/technologies/aws" onClick={closeMobileNav}>AWS</Link>
                      <Link href="/more/technologies/django" onClick={closeMobileNav}>Django</Link>
                      <Link href="/more/technologies/java" onClick={closeMobileNav}>Java</Link>
                      <Link href="/more/technologies/machine-learning" onClick={closeMobileNav}>Machine Learning</Link>
                      <Link href="/more/technologies/php" onClick={closeMobileNav}>PHP</Link>
                      <Link href="/more/technologies/react" onClick={closeMobileNav}>React</Link>
                      <Link href="/more/technologies/typescript" onClick={closeMobileNav}>TypeScript</Link>
                      <Link href="/more/technologies/ai" onClick={closeMobileNav}>AI</Link>
                      <Link href="/more/technologies/c-sharp" onClick={closeMobileNav}>C#</Link>
                      <Link href="/more/technologies/golang" onClick={closeMobileNav}>Golang</Link>
                      <Link href="/more/technologies/javascript" onClick={closeMobileNav}>JavaScript</Link>
                      <Link href="/more/technologies/azure" onClick={closeMobileNav}>Microsoft Azure</Link>
                      <Link href="/more/technologies/power-bi" onClick={closeMobileNav}>Power BI</Link>
                      <Link href="/more/technologies/ruby" onClick={closeMobileNav}>Ruby</Link>
                      <Link href="/more/technologies/vue-js" onClick={closeMobileNav}>Vue.js</Link>
                      <Link href="/more/technologies/angular" onClick={closeMobileNav}>Angular</Link>
                      <Link href="/more/technologies/c-plus-plus" onClick={closeMobileNav}>C++</Link>
                      <Link href="/more/technologies/google-cloud" onClick={closeMobileNav}>Google Cloud</Link>
                      <Link href="/more/technologies/kotlin" onClick={closeMobileNav}>Kotlin</Link>
                      <Link href="/more/technologies/node-js" onClick={closeMobileNav}>Node.js</Link>
                      <Link href="/more/technologies/python" onClick={closeMobileNav}>Python</Link>
                      <Link href="/more/technologies/salesforce" onClick={closeMobileNav}>Salesforce</Link>
                      <Link href="/more/technologies/xamarin" onClick={closeMobileNav}>Xamarin</Link>
                    </div>
                    <Link href="/more/technologies/all" onClick={closeMobileNav} className="all-link-highlight mt-2">
                      All Technologies &rarr;
                    </Link>
                  </div>

                  {/* Industries Column */}
                  <div className="mega-column">
                    <h6>Industries</h6>
                    <div className="sub-links-list">
                      <Link href="/more/industries/agriculture" onClick={closeMobileNav}>Agriculture</Link>
                      <Link href="/more/industries/banking" onClick={closeMobileNav}>Banking</Link>
                      <Link href="/more/industries/finance" onClick={closeMobileNav}>Finance</Link>
                      <Link href="/more/industries/insurance" onClick={closeMobileNav}>Insurance</Link>
                      <Link href="/more/industries/real-estate" onClick={closeMobileNav}>Real Estate</Link>
                      <Link href="/more/industries/telecom" onClick={closeMobileNav}>Hospitality</Link>
                      <Link href="/more/industries/automotive" onClick={closeMobileNav}>Automotive</Link>
                      <Link href="/more/industries/construction" onClick={closeMobileNav}>Construction</Link>
                      <Link href="/more/industries/startups" onClick={closeMobileNav}>Startups</Link>
                      <Link href="/more/industries/martech" onClick={closeMobileNav}>Martech</Link>
                      <Link href="/more/industries/retail" onClick={closeMobileNav}>Retail</Link>
                      <Link href="/more/industries/logistics" onClick={closeMobileNav}>Transportation</Link>
                      <Link href="/more/industries/aviation" onClick={closeMobileNav}>Aviation</Link>
                      <Link href="/more/industries/entertainment" onClick={closeMobileNav}>Entertainment</Link>
                      <Link href="/more/industries/healthcare" onClick={closeMobileNav}>Healthcare</Link>
                      <Link href="/more/industries/oil-and-gas" onClick={closeMobileNav}>Oil &amp; Gas</Link>
                      <Link href="/more/industries/supply-chain" onClick={closeMobileNav}>Supply Chain</Link>
                      <Link href="/more/industries/travel" onClick={closeMobileNav}>Travel</Link>
                    </div>
                    <Link href="/more/industries/all" onClick={closeMobileNav} className="all-link-highlight mt-2">
                      All Industries &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </li>

            <li>
              <Link
                href="/#contact"
                onClick={() => {
                  closeMobileNav();
                  setCurrentHash("#contact");
                }}
                style={currentHash === "#contact" ? { color: "#FE7A27", textDecoration: "none" } : {}}
              >
                Contact
              </Link>
            </li>
          </ul>
          <i
            className={`mobile-nav-toggle d-xl-none bi ${mobileNavActive ? "bi-x" : "bi-list"}`}
            onClick={toggleMobileNav}
          ></i>
        </nav>

        <a className="btn-getstarted" href="#" onClick={showCalendar}>
          Schedule a Demo
        </a>
      </div>
    </header>
  );
}
