"use client";

import Header from "@/components/Header";
import Link from "next/link";

export default function AboutPage() {
  return (
    <>
      <Header />

      <main style={{ paddingTop: "80px", fontFamily: "var(--font-poppins), sans-serif" }}>

        {/* HERO */}
        <section style={{
          background: "#FFFFFF",
          padding: "90px 0 80px",
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{ position: "absolute", top: "-80px", right: "-80px", width: "400px", height: "400px", borderRadius: "50%", background: "rgba(254,122,39,0.06)", zIndex: 0 }} />
          <div className="container" style={{ position: "relative", zIndex: 1 }}>
            <div style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.25)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "24px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FE7A27", display: "inline-block" }}></span>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Identity</span>
              </div>
              <h1 style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)", fontWeight: 900, color: "#0F172A", lineHeight: 1.15, marginBottom: "20px" }}>
                Practical Software, Cloud &amp; AI Engineering
              </h1>
              <p style={{ fontSize: "1.15rem", color: "#64748B", lineHeight: 1.75, marginBottom: "48px" }}>
                Flyhii Solutions Private Limited is a Hyderabad-based software engineering company. We design and build custom web applications, cloud platforms, and workflow automation for growing businesses.
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: "28px", flexWrap: "wrap", padding: "28px 32px", background: "rgba(255,255,255,0.85)", backdropFilter: "blur(12px)", borderRadius: "20px", border: "1px solid rgba(226,232,240,0.8)", boxShadow: "0 20px 40px -10px rgba(0,0,0,0.05)" }}>
                {[
                  ["18 Sep 2025", "INCORPORATED (MCA)"],
                  ["Hyderabad", "OPERATIONAL HQ"],
                  ["Vizianagaram", "REGISTERED OFFICE"],
                  ["AI & Cloud", "CORE ENGINEERING"],
                ].map(([val, lbl]) => (
                  <div key={lbl} style={{ textAlign: "center", minWidth: "110px" }}>
                    <div style={{ fontSize: "1.3rem", fontWeight: 900, color: "#FE7A27", lineHeight: 1.2, marginBottom: "6px", whiteSpace: "nowrap" }}>{val}</div>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", letterSpacing: "0.08em", whiteSpace: "nowrap" }}>{lbl}</div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: "0.85rem", color: "#64748B", marginTop: "16px" }}>
                Legal Entity: <strong>Flyhii Solutions Private Limited</strong> | CIN: <strong>U62013AP2025PTC121341</strong>
              </p>
            </div>
          </div>
        </section>

        {/* OUR EVOLUTION */}
        <section style={{ background: "#FFFFFF", padding: "100px 0" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "72px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(2,132,199,0.07)", border: "1px solid rgba(2,132,199,0.2)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "16px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#0284C7", display: "inline-block" }}></span>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Journey</span>
              </div>
              <h2 style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 900, color: "#0F172A", marginBottom: "12px" }}>Our Evolution</h2>
              <p style={{ color: "#64748B", fontSize: "1.05rem", maxWidth: "520px", margin: "0 auto" }}>
                From a small startup vision to a thriving multi-branch enterprise.
              </p>
            </div>



            <div style={{ position: "relative" }}>
              <style>{`
                .branch-img-hover {
                  transition: transform 0.4s ease;
                }
                .branch-img-hover:hover {
                  transform: scale(1.05);
                }
              `}</style>

              {/* Branch 4: text LEFT / image RIGHT */}
              <div className="row align-items-center g-5" style={{ marginBottom: "80px" }}>
                <div className="col-lg-6" data-aos="fade-right">
                  <div style={{ display: "inline-block", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.2)", borderRadius: "9999px", padding: "4px 16px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.08em" }}>2026 - Branch 4</span>
                  </div>
                  <h3 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}> Research & Innovation Center - Hyderabad </h3>
                  <p style={{ color: "#64748B", lineHeight: 1.75, fontSize: "1rem" }}>
                    Our Hyderabad R&D Center at Capital Park serves as the central hub for our innovation and development. Here, our expert teams specialize in advanced AI solutions and cloud engineering, working relentlessly to build scalable, enterprise-grade products that transform businesses globally.
                    <br /><br />
                    <strong>Address:</strong> 5th Floor, Capital Park, Ayyappa Society, VIP Hills, Silicon Valley, Madhapur, Hyderabad, Telangana 500081.
                  </p>
                </div>
                <div className="col-lg-6" data-aos="fade-left">
                  <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 25px 50px -10px rgba(0,0,0,0.12)", border: "1px solid #E2E8F0" }}>
                    <img className="branch-img-hover" src="/assets/img/services/Images Capital Park_850x467_01.jpg" alt="Flyhii R&D Center Hyderabad" style={{ width: "100%", height: "300px", objectFit: "cover", display: "block" }} />
                  </div>
                </div>
              </div>

              {/* Branch 3: IMAGE LEFT / text RIGHT */}
              <div className="row align-items-center g-5" style={{ marginBottom: "80px" }}>
                <div className="col-lg-6" data-aos="fade-right">
                  <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 25px 50px -10px rgba(0,0,0,0.12)", border: "1px solid #E2E8F0" }}>
                    <img className="branch-img-hover" src="/assets/img/services/kakinada.jpeg" alt="Flyhii Product Development Center Kakinada" style={{ width: "100%", height: "300px", objectFit: "cover", display: "block" }} />
                  </div>
                </div>
                <div className="col-lg-6" data-aos="fade-left">
                  <div style={{ display: "inline-block", background: "rgba(5,150,105,0.08)", border: "1px solid rgba(5,150,105,0.2)", borderRadius: "9999px", padding: "4px 16px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.08em" }}>2025 — Branch 3</span>
                  </div>
                  <h3 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}>Product Development Center - Kakinada</h3>
                  <p style={{ color: "#64748B", lineHeight: 1.75, fontSize: "1rem" }}>
                    This branch is our dedicated hub for product-based work. Here, our teams focus exclusively on designing, building, and scaling our innovative software products from the ground up.
                    <br /><br />
                    <strong>Address:</strong> 16-42-129, First floor, 5th street, Sambamurthy nagar, Kakinada 533001
                  </p>
                </div>
              </div>

              {/* Branch 2: text LEFT / image RIGHT */}
              <div className="row align-items-center g-5" style={{ marginBottom: "80px" }}>
                <div className="col-lg-6" data-aos="fade-right">
                  <div style={{ display: "inline-block", background: "rgba(2,132,199,0.08)", border: "1px solid rgba(2,132,199,0.2)", borderRadius: "9999px", padding: "4px 16px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.08em" }}>2024 — Branch 2</span>
                  </div>
                  <h3 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}>Service & Operations Center - Hyderabad</h3>
                  <p style={{ color: "#64748B", lineHeight: 1.75, fontSize: "1rem" }}>
                    This branch is dedicated to our service-based works, focusing on delivering high-quality, specialized client solutions and managing our core service operations effectively.
                    <br /><br />
                    <strong>Address:</strong> Siddhi Vinayak Nagar, Madhapur, Serilingapalle (M), Hyderabad, Telangana 500081
                  </p>
                </div>
                <div className="col-lg-6" data-aos="fade-left">
                  <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 25px 50px -10px rgba(0,0,0,0.12)", border: "1px solid #E2E8F0" }}>
                    <img className="branch-img-hover" src="/assets/img/services/unnamed.webp" alt="Flyhii Service Operations Hub" style={{ width: "100%", height: "300px", objectFit: "cover", display: "block" }} />
                  </div>
                </div>
              </div>

              {/* Branch 1: IMAGE LEFT / text RIGHT */}
              <div className="row align-items-center g-5">
                <div className="col-lg-6" data-aos="fade-right">
                  <div style={{ borderRadius: "24px", overflow: "hidden", boxShadow: "0 25px 50px -10px rgba(0,0,0,0.12)", border: "1px solid #E2E8F0" }}>
                    <img className="branch-img-hover" src="/assets/img/services/WhatsApp Image 2026-08-02 at 11.45.29.jpeg" alt="Flyhii Headquarters" style={{ width: "100%", height: "300px", objectFit: "cover", display: "block" }} />
                  </div>
                </div>
                <div className="col-lg-6" data-aos="fade-left">
                  <div style={{ display: "inline-block", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.2)", borderRadius: "9999px", padding: "4px 16px", marginBottom: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.08em" }}>2024 — Branch 1</span>
                  </div>
                  <h3 style={{ fontSize: "1.7rem", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}>Global Headquarters</h3>
                  <p style={{ color: "#64748B", lineHeight: 1.75, fontSize: "1rem" }}>
                    This is our main headquarters, where our core vision takes shape. It serves as the primary base for our corporate strategy, executive leadership, and major business operations.
                    <br /><br />
                    <strong>Address:</strong> Door No. 2-98, Nandigam, Therlam, Vizianagaram, Andhra Pradesh, 535124
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COMPANY INFO */}
        <section style={{ background: "#FFFFFF", padding: "100px 0" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "64px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.2)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "16px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#FE7A27", display: "inline-block" }}></span>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Commitment</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 900, color: "#0F172A", marginBottom: "14px" }}>
                Who We Are
              </h2>
              <p style={{ color: "#64748B", maxWidth: "520px", margin: "0 auto", fontSize: "1.05rem", lineHeight: 1.7 }}>
                Practical Software, Cloud &amp; AI Engineering from Hyderabad
              </p>
            </div>
            <div className="row align-items-center gy-5">
              <div className="col-lg-6" data-aos="fade-right">
                <p style={{ color: "#64748B", lineHeight: 1.8, fontSize: "1rem", marginBottom: "16px" }}>
                  Flyhii Solutions Private Limited is a software and AI engineering company operating out of Madhapur, Hyderabad, with its registered office in Vizianagaram, Andhra Pradesh.
                </p>
                <p style={{ color: "#64748B", lineHeight: 1.8, fontSize: "1rem", marginBottom: "28px" }}>
                  Our engineering team builds custom web applications, cloud infrastructure, workflow automation, and practical AI integrations for businesses that need reliable, maintainable software.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {["Custom Software", "Cloud Engineering", "Workflow Automation", "AI Integration", "Iterative Delivery", "Long-Term Support"].map((tag) => (
                    <span key={tag} style={{ padding: "8px 18px", background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "9999px", fontSize: "13px", fontWeight: 600, color: "#475569", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>{tag}</span>
                  ))}
                </div>
              </div>
              <div className="col-lg-6" data-aos="fade-left">
                <div className="d-flex flex-column gap-3">
                  {[
                    { icon: "bi-rocket-takeoff-fill", color: "#FE7A27", bg: "rgba(254,122,39,0.1)", title: "Mission", text: "To help businesses solve operational problems with reliable custom software, cloud platforms, and practical automation." },
                    { icon: "bi-eye-fill", color: "#0284C7", bg: "rgba(2,132,199,0.1)", title: "Vision", text: "To be a dependable long-term engineering partner for growing companies that value clear communication and maintainable systems." },
                    { icon: "bi-shield-check-fill", color: "#059669", bg: "rgba(5,150,105,0.1)", title: "Values", text: "Clarity, accountability, and craft. We scope honestly, build maintainable code, and support what we ship." },
                  ].map(({ icon, color, bg, title, text }) => (
                    <div key={title} style={{ background: "#FFFFFF", border: "1px solid #E2E8F0", borderRadius: "20px", padding: "24px 28px", display: "flex", gap: "18px", alignItems: "flex-start", boxShadow: "0 8px 24px -8px rgba(0,0,0,0.05)" }}>
                      <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: bg, color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.4rem", flexShrink: 0 }}>
                        <i className={"bi " + icon}></i>
                      </div>
                      <div>
                        <h5 style={{ fontWeight: 800, color: "#0F172A", marginBottom: "6px", fontSize: "1rem" }}>{title}</h5>
                        <p style={{ color: "#64748B", fontSize: "0.9rem", lineHeight: 1.65, margin: 0 }}>{text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>



        {/* PRODUCTS */}
        <section style={{ background: "#FFFFFF", padding: "100px 0" }}>
          <div className="container">
            <div style={{ textAlign: "center", marginBottom: "72px" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.2)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "16px" }}>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.1em" }}>Our Products</span>
              </div>
              <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 900, color: "#0F172A", marginBottom: "14px" }}>Our Ecosystem</h2>
              <p style={{ color: "#64748B", maxWidth: "520px", margin: "0 auto", fontSize: "1.05rem", lineHeight: 1.7 }}>
                Purpose-built AI products that plug into your business and deliver measurable ROI.
              </p>
            </div>

            <div className="row g-4">
              {[
                {
                  title: "Vijetha Learning",
                  desc: "An advanced e-learning platform with integrated online examination features. Designed for schools, colleges, and training institutes.",
                  img: "/assets/img/solutions/vijetha_learning.png",
                  tag: "E-LEARNING",
                  href: "https://www.vjthalearning.com/"
                },
                {
                  title: "AstroideaSoftway",
                  desc: "A professional consultancy company website, built to showcase services, attract clients, and drive business growth.",
                  img: "/assets/img/solutions/astroideasoftway.png",
                  tag: "CONSULTING",
                  href: "https://www.astroideasoftway.com/"
                },
                {
                  title: "Srinivas Car Travels",
                  desc: "A complete car booking and travel management application for seamless ride scheduling, payments, and trip management.",
                  img: "/assets/img/solutions/srinivas_car_travels.png",
                  tag: "TRAVEL",
                  href: "https://kakinadacartravels.in/"
                },
                {
                  title: "Aploye",
                  desc: "A job application platform similar to Naukri, enabling candidates to apply for jobs and employers to find the right talent.",
                  img: "/assets/img/solutions/aploye.png",
                  tag: "JOB BOARD",
                  href: "https://apploye.com/"
                },
                {
                  title: "Colabo",
                  desc: "A freelancing platform exclusively for photographers, connecting professionals with clients for creative projects.",
                  img: "/assets/img/solutions/colabo.png",
                  tag: "FREELANCE",
                  href: "https://colabo.in/"
                },
                {
                  title: "Ausii Varadhi",
                  desc: "Ausii Varadhi made my transition to Australia so smooth. The airport pickup was on time and the accommodation help was a lifesaver!",
                  img: "/assets/img/solutions/ausii_varadhi.png",
                  tag: "SERVICES",
                  href: "https://ausiivaradhi.au/"
                },
                {
                  title: "Plant Kart",
                  desc: "Top online plant nursery in Kolkata. You can purches all types of plant from us. We offer the best quality live plants. Buy wholesale bulk plant from us.",
                  img: "/assets/img/solutions/plant_kart.png",
                  tag: "E-COMMERCE",
                  href: "https://plantkart.in/"
                }
              ].map(({ title, desc, img, tag, href }, idx) => (
                <div key={title} className="col-md-6 col-lg-4">
                  <div style={{ background: "#FFFFFF", borderRadius: "16px", height: "100%", display: "flex", flexDirection: "column", boxShadow: "0 4px 20px rgba(0,0,0,0.05)", overflow: "hidden", border: "1px solid #E2E8F0" }}>
                    <div style={{ position: "relative", width: "100%", height: "220px", background: "#F1F5F9", overflow: "hidden" }}
                      onMouseEnter={(e) => {
                        const btn = e.currentTarget.querySelector('.live-demo-btn');
                        if (btn) {
                          btn.style.opacity = '1';
                          btn.style.transform = 'translate(-50%, 0)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        const btn = e.currentTarget.querySelector('.live-demo-btn');
                        if (btn) {
                          btn.style.opacity = '0';
                          btn.style.transform = 'translate(-50%, 20px)';
                        }
                      }}
                    >
                      <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                        onMouseEnter={e => e.currentTarget.style.transform = "scale(1.05)"}
                        onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                      />

                      <Link href={href} className="live-demo-btn" style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translate(-50%, 20px)", opacity: 0, transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)", background: "#FE7A27", color: "#FFFFFF", fontSize: "12px", fontWeight: 700, padding: "6px 16px", borderRadius: "9999px", textDecoration: "none", boxShadow: "0 8px 16px rgba(254,122,39,0.3)", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}>
                        <i className="bi bi-box-arrow-up-right"></i> Visit Website
                      </Link>
                    </div>
                    <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                      <h4 style={{ fontWeight: 800, color: "#0F172A", fontSize: "1.2rem", marginBottom: "12px", display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        {title}
                        <span style={{ background: "#1E40AF", color: "#FFFFFF", fontSize: "10px", fontWeight: 700, padding: "4px 10px", borderRadius: "9999px", textTransform: "uppercase", letterSpacing: "0.05em", display: "inline-block" }}>
                          {tag}
                        </span>
                      </h4>
                      <p style={{ color: "#475569", fontSize: "0.95rem", lineHeight: 1.6, margin: 0 }}>{desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA BANNER */}
        <section style={{ background: "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)", padding: "80px 0" }}>
          <div className="container" style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(1.8rem, 4vw, 2.75rem)", fontWeight: 900, color: "#FFFFFF", marginBottom: "16px" }}>Build What&apos;s Next With Flyhii</h2>
            <p style={{ color: "#94A3B8", fontSize: "1.1rem", maxWidth: "540px", margin: "0 auto 36px" }}>
              From custom web platforms to practical AI workflows, let&apos;s turn your operational challenges into reliable software.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/#contact" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "linear-gradient(135deg, #FE7A27, #FF9854)", color: "#FFFFFF", fontWeight: 700, fontSize: "1rem", padding: "16px 36px", borderRadius: "9999px", textDecoration: "none", boxShadow: "0 12px 30px rgba(254,122,39,0.5)" }}>
                <i className="bi bi-calendar-check-fill"></i> Schedule a Free Consultation
              </Link>
              <Link href="/launch-lab" style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(255,255,255,0.08)", color: "#FFFFFF", fontWeight: 600, fontSize: "1rem", padding: "16px 36px", borderRadius: "9999px", textDecoration: "none", border: "1px solid rgba(255,255,255,0.15)" }}>
                Explore Launch Lab <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </section>

      </main>
    </>
  );
}
