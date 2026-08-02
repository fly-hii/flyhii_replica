"use client";

import React from "react";
import Link from "next/link";
import "./SolutionTemplate.css";

export default function SolutionTemplate({ pageData }) {
  const {
    brand,
    vertical,
    primaryBuyers,
    capabilities,
    hero,
    socialProof,
    whyUs,
    transition,
    caseStudy,
    testimonial,
    platformSection,
    complianceSection,
    resources,
    finalCta,
  } = pageData;

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  const parseEmphasizedText = (text) => {
    if (!text) return null;
    const parts = text.split('*');
    return parts.map((part, index) => 
      index % 2 === 1 ? <em key={index} className="fst-normal text-brand-orange px-1">{part}</em> : part
    );
  };

  const getLogosForVertical = (vert) => {
    const verticalStr = (vert || '').toLowerCase();
    if (verticalStr.includes('health') || verticalStr.includes('medical')) {
      return [
        { icon: 'bi-heart-pulse', name: 'MediCore' },
        { icon: 'bi-shield-plus', name: 'HealthSync' },
        { icon: 'bi-hospital', name: 'CareNet' },
        { icon: 'bi-capsule', name: 'BioData' }
      ];
    }
    if (verticalStr.includes('finance') || verticalStr.includes('bank') || verticalStr.includes('fintech')) {
      return [
        { icon: 'bi-bank', name: 'FinTrust' },
        { icon: 'bi-wallet2', name: 'PayStream' },
        { icon: 'bi-graph-up-arrow', name: 'CapitalEdge' },
        { icon: 'bi-shield-lock', name: 'SecureVault' }
      ];
    }
    if (verticalStr.includes('fleet') || verticalStr.includes('logistic')) {
      return [
        { icon: 'bi-truck', name: 'LogiTrack' },
        { icon: 'bi-geo-alt', name: 'RoutePro' },
        { icon: 'bi-box-seam', name: 'ShipFlow' },
        { icon: 'bi-speedometer2', name: 'FleetOps' }
      ];
    }
    if (verticalStr.includes('retail') || verticalStr.includes('e-commerce')) {
      return [
        { icon: 'bi-shop', name: 'RetailSync' },
        { icon: 'bi-cart-check', name: 'CartFlow' },
        { icon: 'bi-bag', name: 'ShopScale' },
        { icon: 'bi-tags', name: 'PriceEdge' }
      ];
    }
    // Default / Tech / Data
    return [
      { icon: 'bi-database-check', name: 'DataFlow' },
      { icon: 'bi-diagram-3', name: 'SyncNode' },
      { icon: 'bi-braces', name: 'CodeStream' },
      { icon: 'bi-cloud-arrow-up', name: 'CloudScale' }
    ];
  };

  const dynamicLogos = getLogosForVertical(vertical);

  return (
    <div className="solution-page-container pt-5 mt-2">
      {/* 1. HERO */}
      <section className="solution-section-light py-5 text-center mt-4">
        <div className="container">
          <div className="solution-eyebrow mb-4">
            <span className="dot"></span> {vertical.toUpperCase()}
          </div>
          <h1 className="solution-hero-h1 mb-4 text-dark px-2">
            {parseEmphasizedText(hero.headline)}
          </h1>
          <p className="lead mb-4 mx-auto text-muted px-3" style={{ maxWidth: '800px', lineHeight: '1.7' }}>
            {hero.subhead}
          </p>
          <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap px-3">
            <a href="#" onClick={showCalendar} className="btn btn-outline-dark rounded-pill px-4 py-2 fw-bold" style={{borderWidth: '2px'}}>
              {hero.ctaSoft}
            </a>
            <a href="#" className="btn-orange-theme shadow-none">
              {hero.ctaDirect}
            </a>
          </div>
          <div className="d-flex justify-content-center gap-3 flex-wrap px-3">
            {hero.trustBadges.map((badge, i) => (
              <div key={i} className="trust-badge-pill">
                <i className="bi bi-check-circle-fill"></i> {badge}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. SOCIAL PROOF */}
      <section className="solution-section-light py-4 border-top border-bottom border-light">
        <div className="container text-center">
          <div className="solution-eyebrow mb-3">
            <span className="dot"></span> TRUSTED BY {primaryBuyers.toUpperCase()}
          </div>
          <p className="text-muted mb-4 font-monospace small">{socialProof.subhead}</p>
          <div className="d-flex justify-content-center gap-5 flex-wrap align-items-center opacity-50">
            {dynamicLogos.map((logo, i) => (
              <div key={i} className="d-flex align-items-center gap-2 text-dark fs-4 fw-bold" style={{fontFamily: 'var(--font-poppins)'}}>
                <i className={`bi ${logo.icon} fs-3 text-brand-orange`}></i>
                {logo.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. WHY BRAND VERTICAL */}
      <section className="solution-section-light py-5">
        <div className="container">
          <div className="text-center mb-4">
            <div className="solution-eyebrow mb-3">
              <span className="dot"></span> THE {brand.toUpperCase()} DIFFERENCE
            </div>
            <h2 className="mb-3 text-dark fw-bold px-2">{parseEmphasizedText(whyUs.headline)}</h2>
            <p className="lead mx-auto text-muted px-3" style={{ maxWidth: '800px', lineHeight: '1.7' }}>{whyUs.paragraph}</p>
          </div>
          
          <div className="row g-4 mb-4 align-items-stretch">
            <div className="col-md-6">
              <div className="solution-card-light">
                <div className="status-pill-light pill-live">LIVE</div>
                <h4 className="solution-card-title">{whyUs.cardA.heading}</h4>
                <p className="solution-card-desc">{whyUs.cardA.description}</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="solution-card-light">
                <div className="status-pill-light pill-secure">SECURE</div>
                <h4 className="solution-card-title">{whyUs.cardB.heading}</h4>
                <p className="solution-card-desc">{whyUs.cardB.description}</p>
              </div>
            </div>
          </div>
          <div className="text-center mt-4">
            <h3 className="fw-bold display-4 mb-2 text-brand-orange">{whyUs.statNumber}</h3>
            <p className="text-muted text-uppercase fw-bold" style={{letterSpacing: '1px'}}>{whyUs.statLabel}</p>
          </div>
        </div>
      </section>

      {/* 4. CAPABILITY DEEP-DIVES */}
      <section className="solution-section-light py-5 border-top border-light">
        <div className="container">
          <div className="text-center mb-5">
            <h3 className="fw-bold mb-4 text-dark">{capabilities.length} capabilities covering the full lifecycle.</h3>
            <div className="d-flex justify-content-center flex-wrap gap-3 max-w-75 mx-auto">
              {capabilities.map((cap, i) => (
                <div key={i} className="cap-summary-item">{cap.introSentence}</div>
              ))}
            </div>
          </div>

          {capabilities.map((cap, index) => (
            <div key={index} className={`row align-items-center py-4 ${index % 2 !== 0 ? 'flex-row-reverse' : ''} ${index !== capabilities.length -1 ? 'border-bottom border-light' : ''}`}>
              <div className="col-lg-5 mb-4 mb-lg-0">
                <div className="solution-eyebrow mb-3 border-brand-orange">
                  <span className="dot"></span> {index + 1}. {cap.name.toUpperCase()}
                </div>
                <h3 className="mb-3 text-dark fw-bold lh-base">{cap.headline}</h3>
                <p className="text-muted mb-4 lh-lg">{cap.description}</p>
                <a href="#" className="text-decoration-none fw-bold text-brand-orange">
                  See {cap.name} in detail &rarr;
                </a>
              </div>
              <div className="col-lg-6 offset-lg-1">
                <div className="row g-3 align-items-stretch">
                  {cap.features.map((feat, i) => (
                    <div key={i} className="col-12 col-sm-6">
                      <div className="feature-tag text-center">
                        {feat}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. TRANSITION STATEMENT */}
      <section className="solution-section-light py-5 text-center border-top border-light">
        <div className="container">
          <h2 className="display-6 fw-bold mb-3 text-dark px-2">{transition.headline}</h2>
          <p className="lead text-muted mx-auto px-3" style={{ maxWidth: '800px', lineHeight: '1.7' }}>{transition.subhead}</p>
        </div>
      </section>

      {/* 6. CASE STUDY */}
      <section className="solution-section-light py-5 border-top border-light">
        <div className="container">
          <div className="solution-eyebrow mb-3">
            <span className="dot"></span> SUCCESS STORY
          </div>
          <h2 className="text-dark fw-bold mb-4">{caseStudy.headline}</h2>
          <div className="d-flex gap-2 mb-4 flex-wrap">
            {caseStudy.tags.map((tag, i) => (
              <span key={i} className="badge rounded-pill fw-normal text-dark bg-white border border-light px-3 py-2 shadow-sm">{tag}</span>
            ))}
          </div>
          
          <div className="case-study-stats-container mb-4">
            <div className="row g-4 text-center">
              {caseStudy.stats.map((stat, i) => (
                <div key={i} className="col-6 col-md-3">
                  <h3 className="fw-bold mb-2 text-brand-orange">{stat.value}</h3>
                  <p className="small text-muted text-uppercase fw-bold mb-0" style={{letterSpacing: '0.5px'}}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-md-4">
              <div className="case-study-block border-brand-orange">
                <h5 className="fw-bold text-dark mb-3">Problem</h5>
                <p className="text-muted mb-0 lh-lg">{caseStudy.problem}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="case-study-block border-brand-orange" style={{borderColor: '#111111 !important'}}>
                <h5 className="fw-bold text-dark mb-3">Intervention</h5>
                <p className="text-muted mb-0 lh-lg">{caseStudy.intervention}</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="case-study-block border-brand-orange" style={{borderColor: '#10b981 !important'}}>
                <h5 className="fw-bold text-dark mb-3">Outcome</h5>
                <p className="text-muted mb-0 lh-lg">{caseStudy.outcome}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIAL */}
      <section className="solution-section-light py-5">
        <div className="container">
          <div className="solution-card-light text-center mx-auto" style={{ maxWidth: '900px', padding: '3rem 2rem' }}>
            <h3 className="fst-italic mb-4 lh-base text-dark fw-bold px-3">
              "{parseEmphasizedText(testimonial.quote)}"
            </h3>
            <p className="text-muted fw-bold text-uppercase mb-0 mt-3" style={{letterSpacing: '1px'}}>
              &mdash; {testimonial.attribution}
            </p>
          </div>
        </div>
      </section>

      {/* 8. PLATFORM/IP */}
      <section className="solution-section-light py-5 border-top border-light">
        <div className="container">
          <div className="solution-eyebrow mb-3 text-center d-block mx-auto" style={{width: 'max-content'}}>
            <span className="dot"></span> THE {brand.toUpperCase()} PLATFORM
          </div>
          <h2 className="text-center mb-4 text-dark fw-bold px-2">{platformSection.headline}</h2>
          <p className="text-center text-muted mx-auto mb-4 px-3" style={{ maxWidth: '800px', lineHeight: '1.7' }}>{platformSection.paragraph}</p>
          
          <div className="row g-4 justify-content-center mb-4 align-items-stretch">
            {platformSection.features.map((feat, i) => (
              <div key={i} className="col-md-6 col-lg-3">
                <div className="solution-card-light text-center p-4">
                  <h5 className="fw-bold text-dark mb-3">{i+1}. {feat.name}</h5>
                  <p className="small text-muted mb-0 lh-base">{feat.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <a href="#" className="text-brand-orange text-decoration-none fw-bold">Explore the platform architecture &rarr;</a>
          </div>
        </div>
      </section>

      {/* 9. COMPLIANCE */}
      <section className="solution-section-light py-5 text-center">
        <div className="container">
          <div className="solution-eyebrow mb-3 mx-auto">
            <span className="dot"></span> {complianceSection.eyebrow}
          </div>
          <h2 className="mb-4 text-dark fw-bold px-2">{complianceSection.headline}</h2>
          <p className="text-muted mx-auto mb-4 px-3" style={{ maxWidth: '700px', lineHeight: '1.7' }}>{complianceSection.paragraph}</p>
          
          <div className="d-flex justify-content-center flex-wrap gap-4">
            {complianceSection.certs.map((cert, i) => (
              <div key={i} className="cert-badge-light">
                <span className="cert-name">{cert.name}</span>
                <span className={`badge ${cert.status === 'Ready' ? 'bg-success' : 'bg-secondary'}`}>{cert.status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. RESOURCES */}
      <section className="solution-section-light py-5 border-top border-light">
        <div className="container">
          <div className="d-flex justify-content-between align-items-end mb-4 flex-wrap gap-3">
            <div>
              <div className="solution-eyebrow mb-3">
                <span className="dot"></span> LEARN MORE
              </div>
              <h2 className="text-dark fw-bold mb-0">Strategic insights</h2>
            </div>
            <a href="#" className="text-brand-orange text-decoration-none fw-bold">View all resources &rarr;</a>
          </div>

          <div className="row g-4 align-items-stretch">
            {resources.map((res, i) => (
              <div key={i} className="col-md-4">
                <div className="solution-card-light align-items-start text-start p-4">
                  <span className="badge bg-light text-dark border mb-4 px-3 py-2 shadow-sm">{res.type}</span>
                  <h5 className="text-dark fw-bold mb-3">{res.title}</h5>
                  <p className="text-muted small flex-grow-1 mb-4 lh-lg">{res.description}</p>
                  <a href="#" className="text-brand-orange fw-bold text-decoration-none mt-auto">
                    {res.cta} &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA */}
      <section className="solution-section-light py-5 text-center border-top border-light">
        <div className="container mb-3">
          <div className="solution-eyebrow mb-4 mx-auto">
            <span className="dot"></span> READY TO DEPLOY
          </div>
          <h2 className="display-5 fw-bold mb-4 text-dark px-2">{parseEmphasizedText(finalCta.headline)}</h2>
          <p className="lead text-muted mx-auto mb-4 px-3" style={{ maxWidth: '700px', lineHeight: '1.7' }}>{finalCta.paragraph}</p>
          <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
            <a href="#" onClick={showCalendar} className="btn btn-outline-dark rounded-pill px-4 py-2 fw-bold" style={{borderWidth: '2px'}}>
              {finalCta.ctaSoft}
            </a>
            <a href="#" className="btn-orange-theme shadow-none">
              {finalCta.ctaDirect}
            </a>
          </div>
          <p className="small text-muted font-monospace mt-4">{finalCta.fineprint}</p>
        </div>
      </section>
    </div>
  );
}
