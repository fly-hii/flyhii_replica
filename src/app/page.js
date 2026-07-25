"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";

const rotatingTalents = [
  "Full-Stack Engineers",
  "Cloud Engineers",
  "Data Engineers",
  "AI Specialists",
  "Tech Talent"
];

const aboutMainImages = [
  "/assets/img/about/about-9.webp",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=80"
];

const aboutHoverImages = [
  "/assets/img/about/about-square-8.webp",
  "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=80"
];
const initialColabLogos = [
  { id: 1, src: "/assets/img/colab-companies/Colabo.png", alt: "Colabo" },
  { id: 2, src: "/assets/img/colab-companies/ats circle.png", alt: "ATS Circle" },
  { id: 3, src: "/assets/img/colab-companies/zoho-Photoroom.png", alt: "Zoho" },
  { id: 4, src: "/assets/img/colab-companies/aploye.png", alt: "Aploye" },
  { id: 5, src: "/assets/img/colab-companies/astoidea.png", alt: "Astroidea" },
  { id: 6, src: "/assets/img/colab-companies/infolumi-removebg-preview.png", alt: "Infolumi" },
  { id: 7, src: "/assets/img/colab-companies/srinivas-car-removebg-preview.png", alt: "Srinivas Car" },
  { id: 8, src: "/assets/img/colab-companies/triaright-removebg-preview.png", alt: "Triaright" },
  { id: 9, src: "/assets/img/colab-companies/twillo-removebg-preview.png", alt: "Twilio" },
  { id: 10, src: "/assets/img/colab-companies/gethub.png", alt: "GitHub" },
  { id: 11, src: "/assets/img/colab-companies/wati-removebg-preview.png", alt: "Wati" },
  { id: 12, src: "/assets/img/colab-companies/vijetha.png", alt: "Vijetha" },
  { id: 13, src: "/assets/img/colab-companies/brandcarft.png", alt: "Brandcraft" },
  { id: 14, src: "/assets/img/colab-companies/aisensy.png", alt: "AiSensy" },
  { id: 15, src: "/assets/img/colab-companies/aws.png", alt: "AWS" },
  { id: 16, src: "/assets/img/colab-companies/azure-removebg-preview.png", alt: "Azure" },
  { id: 17, src: "/assets/img/colab-companies/customerconnect.png", alt: "Customer Connect" },
  { id: 18, src: "/assets/img/colab-companies/yhii.jpg", alt: "Yhii" },
  { id: 19, src: "/assets/img/colab-companies/agent ai.png", alt: "Agent AI" },
  { id: 20, src: "/assets/img/colab-companies/SpreadB.png", alt: "SpreadB" },
  { id: 21, src: "/assets/img/colab-companies/agentaidev2.png", alt: "AgentAI Learn" },
  { id: 22, src: "/assets/img/colab-companies/cloudselectai.png", alt: "CloudSelect.AI" },
  { id: 23, src: "/assets/img/colab-companies/commerce.png", alt: "AgentAI Commerce" },
  { id: 24, src: "/assets/img/colab-companies/dask.png", alt: "DaskTraker" },
  { id: 25, src: "/assets/img/colab-companies/life.png", alt: "AgentAI Life" },
  { id: 26, src: "/assets/img/colab-companies/pgconnect.jpg", alt: "PG Connect" },
  { id: 27, src: "/assets/img/colab-companies/plankart.jpg", alt: "Plankart" },
  { id: 28, src: "/assets/img/colab-companies/stocks.png", alt: "AgentAI Stocks" }
];

const teamMembersData = [
  {
    role: "Software developers",
    roleLines: ["Software", "developers"],
    image: "/assets/img/team/member-1.png",
  },
  {
    role: "QA engineers",
    roleLines: ["QA", "engineers"],
    image: "/assets/img/team/member-2.png",
  },
  {
    role: "UX designers",
    roleLines: ["UX", "designers"],
    image: "/assets/img/team/member-3.png",
  },
  {
    role: "Data scientists",
    roleLines: ["Data", "scientists"],
    image: "/assets/img/team/member-4.png",
  },
  {
    role: "Project managers",
    roleLines: ["Project", "managers"],
    image: "/assets/img/team/member-5.png",
  },
];

const PRODUCTS_DATA = [
  { id: 1, name: "Vijetha Learning", category: "EdTech", desc: "An advanced e-learning platform with integrated online examination features. Designed for schools, colleges, and training institutes.", img: "/assets/img/colab-companies/vijetha.png" },
  { id: 2, name: "AstroideaSoftway", category: "Business", desc: "A professional consultancy company website, built to showcase services, attract clients, and drive business growth.", img: "/assets/img/colab-companies/astoidea.png" },
  { id: 3, name: "SpreadB", category: "Business", desc: "A freelancing platform connecting influencers and brand owners to drive localized marketing campaigns.", img: "/assets/img/colab-companies/SpreadB.png" },
  { id: 4, name: "Srinivas Car Travels", category: "Travel", desc: "A complete car booking and travel management application for seamless ride scheduling, payments, and trip management.", img: "/assets/img/colab-companies/srinivas-car-removebg-preview.png" },
  { id: 5, name: "Aploye", category: "Business", desc: "A job application platform similar to Naukri, enabling candidates to apply for jobs and employers to find the right talent.", img: "/assets/img/colab-companies/aploye.png" },
  { id: 6, name: "Colabo", category: "Creative", desc: "A freelancing platform exclusively for photographers, connecting professionals with clients for creative projects.", img: "/assets/img/colab-companies/Colabo.png" },
  { id: 7, name: "GetHub", category: "EdTech", desc: "An e-learning and online examination platform, crafted to deliver seamless knowledge sharing and testing experiences.", img: "/assets/img/colab-companies/gethub.png" },
  { id: 8, name: "ATS Circle", category: "Business", desc: "A complete automation application for recruiters and companies — manage recruitment, business processes, and sales in one place.", img: "/assets/img/colab-companies/ats circle.png" },
  { id: 9, name: "Customer Connect", category: "Business", desc: "Engage and connect with your customers anytime. Customer Connect offers powerful campaign tools for WhatsApp and Email.", img: "/assets/img/colab-companies/customerconnect.png" },
  { id: 10, name: "Playhii", category: "Creative", desc: "Experience movies and shows together, wherever you are. With live chat, video, and audio integration.", img: "/assets/img/colab-companies/yhii.jpg" },
  { id: 11, name: "Kiran Wesley Photography", category: "Creative", desc: "A modern and elegant photography company website that highlights portfolios, services, and booking features.", img: "/assets/img/colab-companies/kiran-photography.png" },
  { id: 12, name: "CloudSelect.AI", category: "AI", desc: "A smart platform that helps businesses select cloud services and set up environments on AWS in the backend.", img: "/assets/img/colab-companies/cloudselectai.png" },
  { id: 13, name: "DaskTraker.ai", category: "Business", desc: "An employee productivity monitoring tool. Track how much time employees spend on applications during work hours.", img: "/assets/img/colab-companies/dask.png" },
  { id: 14, name: "Pgconnect", category: "Utility", desc: "A management application for PG hostels, making it easy for hostel owners to manage payments and bills.", img: "/assets/img/colab-companies/pgconnect.jpg" },
  { id: 15, name: "AgentAI Dev", category: "AI", desc: "A developer co-pilot for coding, debugging, and repository analysis — accelerating the software development lifecycle.", img: "/assets/img/colab-companies/agent ai.png" },
];

function AnimatedCounter({ end, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const nodeRef = useRef(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTimestamp = null;
          const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // ease-out cubic for a more gradual, smooth deceleration
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeProgress * end));
            if (progress < 1) {
              window.requestAnimationFrame(step);
            }
          };
          window.requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  return <span ref={nodeRef}>{count}</span>;
}

const WHY_US_DATA = [
  {
    heading: "AI-Driven Excellence",
    desc: "We deliver intelligent, secure, and scalable solutions powered by advanced AI and full-stack expertise. Our platforms optimize operations and drive digital transformation for modern enterprises.",
    avatar: "/assets/img/avatars/dp_mark.png",
    name: "Mark",
    statNum: "3+",
    statLabel: "Years of AI Innovation",
    bgClass: "bg-dark-card"
  },
  {
    heading: "Proven Results",
    desc: "15+ products delivered, 10+ industries served, and measurable impact for clients in education, consultancy, travel, e-commerce, recruitment, and entertainment.",
    avatar: "/assets/img/avatars/dp_elena.png",
    name: "Elena",
    statNum: "15+",
    statLabel: "Products Delivered",
    bgClass: "bg-blue-card"
  },
  {
    heading: "Expert Team",
    desc: "Our team combines deep expertise in AI, cloud, and enterprise solutions with a customer-first approach, ensuring secure, scalable, and future-ready results for every project.",
    avatar: "/assets/img/avatars/dp_david.png",
    name: "David",
    statNum: "10+",
    statLabel: "Industries Served",
    bgClass: "bg-light-card"
  },
  {
    heading: "Client-Centric Approach",
    desc: "We prioritize your business goals by delivering tailored, end-to-end applications. Enjoy dedicated support, transparent communication, and solutions built specifically for your unique needs.",
    avatar: "/assets/img/avatars/dp_sarah.png",
    name: "Sarah",
    statNum: "24/7",
    statLabel: "Dedicated Support",
    bgClass: "bg-purple-card"
  },
  {
    heading: "Continuous Innovation",
    desc: "We stay ahead of the technology curve through constant research and development, ensuring your platforms are always powered by the latest, most secure, and efficient industry standards.",
    avatar: "/assets/img/avatars/dp_alex.png",
    name: "Alex",
    statNum: "R&D",
    statLabel: "Focused Growth",
    bgClass: "bg-teal-card"
  },
  {
    heading: "Scalable Architectures",
    desc: "From rapid startups to robust enterprise ecosystems, we design cloud-native architectures that seamlessly scale with your user base, preventing bottlenecks before they occur.",
    avatar: "/assets/img/avatars/dp_michael.png",
    name: "Michael",
    statNum: "99.9%",
    statLabel: "Uptime SLA",
    bgClass: "bg-orange-card"
  },
  {
    heading: "Agile Delivery",
    desc: "Experience rapid time-to-market with our streamlined agile methodologies. We ensure continuous delivery, iterative feedback, and flexible adaptation to changing business requirements.",
    avatar: "/assets/img/avatars/dp_emily.png",
    name: "Emily",
    statNum: "2x",
    statLabel: "Faster Deployments",
    bgClass: "bg-pink-card"
  }
];

export default function Home() {
  const [talentIndex, setTalentIndex] = useState(0);
  const [fadeState, setFadeState] = useState("cycler-fade-in");
  const [aboutImageIndex, setAboutImageIndex] = useState(0);

  // Products Section State
  const [productFilter, setProductFilter] = useState("All");
  const [productPage, setProductPage] = useState(0);
  const [likedProducts, setLikedProducts] = useState({});

  // Why Us Section State
  const [activeWhyUsCard, setActiveWhyUsCard] = useState(1); // 1 = Center card by default

  // Dynamic shuffling state for Colab Logos
  const [colabLogos, setColabLogos] = useState(initialColabLogos);
  const [fadingIndices, setFadingIndices] = useState([]);

  useEffect(() => {
    // Run shuffle every 3 seconds
    const shuffleInterval = setInterval(() => {
      setColabLogos(prevLogos => {
        const numLogos = prevLogos.length;
        const numToShuffle = 7;

        // Pick 7 unique random indices
        const chosenIndices = [];
        while (chosenIndices.length < numToShuffle) {
          const r = Math.floor(Math.random() * numLogos);
          if (chosenIndices.indexOf(r) === -1) chosenIndices.push(r);
        }

        // Step 1: Trigger fade out for the chosen indices
        setFadingIndices(chosenIndices);

        // Step 2: Wait for CSS transition (0.6s) then swap and fade in
        setTimeout(() => {
          setColabLogos(currentLogos => {
            const newLogos = [...currentLogos];
            // Shuffle the chosen items amongst themselves
            const itemsToShuffle = chosenIndices.map(i => newLogos[i]);
            // Simple array shuffle for the extracted items
            for (let i = itemsToShuffle.length - 1; i > 0; i--) {
              const j = Math.floor(Math.random() * (i + 1));
              [itemsToShuffle[i], itemsToShuffle[j]] = [itemsToShuffle[j], itemsToShuffle[i]];
            }
            // Put them back into the array in the new order
            chosenIndices.forEach((idx, i) => {
              newLogos[idx] = itemsToShuffle[i];
            });
            return newLogos;
          });
          setFadingIndices([]);
        }, 600);

        return prevLogos;
      });
    }, 3000);

    return () => clearInterval(shuffleInterval);
  }, []);
  useEffect(() => {
    const interval = setInterval(() => {
      setFadeState("cycler-fade-out");
      setTimeout(() => {
        setTalentIndex((prev) => (prev + 1) % rotatingTalents.length);
        setFadeState("cycler-fade-in");
      }, 300);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const aboutInterval = setInterval(() => {
      setAboutImageIndex((prev) => (prev + 1) % aboutMainImages.length);
    }, 3500);
    return () => clearInterval(aboutInterval);
  }, []);

  const [fanOutProgress, setFanOutProgress] = useState(0);
  const carouselRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!carouselRef.current) return;
      const rect = carouselRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate how far the carousel is into the viewport.
      // 1. Entering from bottom: Starts fanning out at 90% down, fully fanned at 40% down.
      const enterStart = windowHeight * 0.9;
      const enterEnd = windowHeight * 0.4;

      // 2. Leaving from top: Starts collapsing at 10% down, fully collapsed at -40% (above screen).
      const leaveStart = windowHeight * 0.1;
      const leaveEnd = -windowHeight * 0.4;

      let progress = 1;

      if (rect.top > enterEnd) {
        // Bottom entering phase
        progress = (enterStart - rect.top) / (enterStart - enterEnd);
      } else if (rect.top < leaveStart) {
        // Top leaving phase
        progress = (rect.top - leaveEnd) / (leaveStart - leaveEnd);
      }

      progress = Math.max(0, Math.min(progress, 1)); // clamp between 0 and 1

      // Smooth easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      setFanOutProgress(easeProgress);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Call once on mount
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      {/* Hero Section */}
      <section id="hero" className="hero section relative overflow-hidden">
        {/* Desktop Right Side full-height Image */}
        <div className="absolute top-0 right-0 bottom-0 w-full lg:w-[50%] h-full z-0 hidden lg:block overflow-hidden">
          <img
            src="/assets/img/hero_team_photo.png"
            alt="Flyhii Solutions Collaboration Team"
            className="hero-split-image"
          />
        </div>

        <div className="container relative z-10">
          <div className="hero-split-container">
            {/* Left Column: Left-aligned content matching BairesDev hero layout */}
            <div className="w-full max-w-xl lg:max-w-2xl flex flex-col items-start justify-center text-left my-auto">
              {/* Premium Capsule Badge with Static Border */}
              <div className="flyhii-hero-badge-wrap">
                <div className="flyhii-hero-badge">
                  <span className="ai-pill">AI</span>
                  <i className="bi bi-sparkles sparkle-icon" style={{ color: "#FE7A27" }}></i>
                  <span className="badge-text-gradient">Introducing Flyhii AI</span>
                </div>
              </div>

              {/* Headline */}
              <h1 className="hero-title font-bold text-[#111111]" style={{ fontFamily: "var(--font-poppins)", letterSpacing: "-0.5px" }}>
                <span className="block lg:whitespace-nowrap">Accelerate Your Roadmap</span>
                <span className="block lg:whitespace-nowrap">With Our Vetted Nearshore</span>
                <span className={`block text-solid-orange lg:whitespace-nowrap ${fadeState}`}>
                  {rotatingTalents[talentIndex]}
                </span>
              </h1>

              {/* Subtext */}
              <p className="mt-3 text-base md:text-[18px] text-[#545f66] font-medium max-w-xl" style={{ lineHeight: "1.6" }}>
                Access timezone-aligned, AI-augmented software engineers and enterprise solutions across 100+ technologies.
              </p>

              {/* CTA Button & Dream Product Capsule — ALL IN ONE SINGLE LINE */}
              <div style={{ marginTop: "32px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "nowrap" }}>
                <a href="#" onClick={showCalendar} className="btn-orange-theme shadow-none" style={{ whiteSpace: "nowrap", flexShrink: 0 }}>
                  Schedule a Call
                </a>

                {/* Secondary Capsule */}
                <div className="cta-dream-capsule" style={{ whiteSpace: "nowrap", flexShrink: 0, marginBottom: 0 }}>
                  <span className="sparkle-emoji" style={{ marginRight: "6px" }}>✨</span>
                  <span className="dream-text">Start building your dream product now!</span>
                </div>

                {/* Social Icons — right beside the capsules */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <a
                    href="https://www.linkedin.com/company/104833704/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-icon-bubble"
                    title="Follow us on LinkedIn"
                  >
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a
                    href="https://www.instagram.com/flyhiipvtltd?igsh=aXQ3OHM4cWI2eXky"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hero-social-icon-bubble"
                    title="Follow us on Instagram"
                  >
                    <i className="bi bi-instagram"></i>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Spacer on desktop, flow image on mobile */}
            <div className="w-full lg:hidden mt-8">
              <div className="hero-image-wrapper">
                <img
                  src="/assets/img/hero_team_photo.png"
                  alt="Flyhii Solutions Collaboration Team"
                  className="hero-split-image"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Curve Shape Divider */}
        <div className="hero-bottom-curve">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            style={{ fill: "var(--background-color, #ffffff)" }}
          >
            <path d="M0,120 C300,30 900,30 1200,120 L1200,120 L0,120 Z"></path>
          </svg>
        </div>
      </section>

      {/* Collaboration Companies Section */}
      <section className="colab-companies-section pt-6 pb-14 bg-[#ffffff]">
        <div className="container" data-aos="fade-up">
          <div className="text-center mb-16">
            <h3 className="colab-title text-[22px] sm:text-[26px] md:text-[32px] font-bold text-[#1D1D1F] max-w-3xl mx-auto" style={{ fontFamily: "var(--font-poppins)", letterSpacing: "-0.5px", lineHeight: "1.3" }}>
              500+ companies rely on our <span className="colab-underline">top 1%</span> <br className="hidden md:inline" />
              <span className="colab-underline">talent</span> to scale their dev teams<span className="colab-dot">.</span>
            </h3>
          </div>
          <div className="colab-grid">
            {colabLogos.map((logo, index) => {
              const isFading = fadingIndices.includes(index);
              return (
                <div key={logo.id} className="colab-logo-item">
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    className={isFading ? "logo-fade-out" : "logo-fade-in"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-5 align-items-center">
            <div className="col-lg-5" data-aos="fade-right" data-aos-delay="200">
              <div className="content">
                <h6 className="subtitle">Discover Our Story</h6>
                <h2>Redefining Possibilities <br className="d-none d-lg-block" />with AI & Innovation</h2>
                <p>
                  At Flyhii Solutions Private Limited, we believe in turning imagination into
                  innovation. With expertise in AI research, enterprise applications, and full-stack
                  development, we craft intelligent solutions that empower businesses to grow, adapt,
                  and succeed in a rapidly changing world.
                </p>

                <ul className="features-list">
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Driving transformation with AI-powered automation and digital ecosystems</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Delivering secure, scalable, and future-ready products across industries.</span>
                  </li>
                  <li>
                    <i className="bi bi-check-circle-fill"></i>
                    <span>Partnering with enterprises to unlock efficiency, productivity, and growth.</span>
                  </li>
                </ul>

                <Link href="/#services" className="btn btn-primary">
                  Discover More
                </Link>
              </div>
            </div>

            <div className="col-lg-6 offset-lg-1" data-aos="fade-left" data-aos-delay="300">
              <div className="image-composition group">
                <div className="image-main" style={{ overflow: 'hidden', position: 'relative', borderRadius: '15px' }}>
                  <div style={{
                    display: 'flex',
                    transition: 'transform 1s cubic-bezier(0.77, 0, 0.175, 1)',
                    transform: `translateX(-${aboutImageIndex * 100}%)`,
                    height: '100%',
                    width: '100%'
                  }}>
                    {aboutMainImages.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`Modern office with a team working ${i}`}
                        className="img-fluid"
                        style={{ minWidth: '100%', objectFit: 'cover' }}
                        loading="lazy"
                      />
                    ))}
                  </div>
                </div>
                <div className="image-secondary" style={{ borderRadius: '15px', backgroundColor: '#fff', aspectRatio: '4/3' }}>
                  {aboutHoverImages.map((src, i) => (
                    <img
                      key={i}
                      src={src}
                      alt={`Collaborative discussion ${i}`}
                      className="img-fluid"
                      style={{
                        position: 'absolute',
                        top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover',
                        opacity: aboutImageIndex === i ? 1 : 0,
                        transform: aboutImageIndex === i ? 'translateY(0) scale(1)' : 'translateY(20px) scale(1.03)',
                        transition: 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out',
                        borderRadius: '15px'
                      }}
                      loading="lazy"
                    />
                  ))}
                </div>
                <div className="stats-card">
                  <div className="stats-item">
                    <h3><AnimatedCounter end={3} duration={3500} />+</h3>
                    <p>Years of Expertise</p>
                  </div>
                  <div className="stats-item">
                    <h3><AnimatedCounter end={105} duration={4500} />+</h3>
                    <p>Happy Clients</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section id="team" className="team-section section" style={{ padding: "80px 0", backgroundColor: "#fff" }}>
        <div className="container" data-aos="fade-up">
          <div className="unified-section-header">
            <h2 className="unified-section-title">Meet Our Team</h2>
            <p className="unified-section-tagline">Meet the brilliant minds turning complex challenges into intelligent solutions.</p>
          </div>

          <style>{`
            .team-flip-card {
              background-color: transparent;
              width: 100%;
              aspect-ratio: 3 / 4;
              perspective: 1000px;
            }
            .team-flip-inner {
              position: relative;
              width: 100%;
              height: 100%;
              text-align: left;
              transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
              transform-style: preserve-3d;
              border-radius: 48px;
              box-shadow: 0 10px 30px rgba(0,0,0,0.05);
            }
            .team-flip-card:hover .team-flip-inner {
              transform: rotateY(180deg);
            }
            .team-flip-front, .team-flip-back {
              position: absolute;
              width: 100%;
              height: 100%;
              backface-visibility: hidden;
              border-radius: 48px;
              overflow: hidden;
            }
            .team-flip-front {
              background-color: #f1f1f1;
            }
            .team-flip-front img {
              width: 100%;
              height: 100%;
              object-fit: cover;
              filter: grayscale(100%);
              transition: filter 0.3s ease, transform 0.3s ease;
            }
            
            /* When ANY card is hovered, make ALL images colored */
            .team-grid:has(.team-flip-card:hover) .team-flip-front img {
              filter: grayscale(0%);
            }
            
            /* Keep the hovered card's image grayscale while it flips */
            .team-grid:has(.team-flip-card:hover) .team-flip-card:hover .team-flip-front img {
              filter: grayscale(100%);
            }
            
            .team-flip-back {
              background-color: #E6E6E6;
              transform: rotateY(180deg);
              padding: 40px 28px;
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            }
            .team-flip-back .name {
              font-family: var(--font-quicksand), sans-serif;
              font-size: 1.6rem;
              font-weight: 700;
              color: #111;
              margin: 0;
              line-height: 1.3;
            }
            .team-flip-back .role {
              font-family: var(--font-quicksand), sans-serif;
              font-size: 0.95rem;
              font-weight: 500;
              color: #333;
              margin: 0;
              line-height: 1.4;
            }
          `}</style>
          <div className="row justify-content-center g-3 team-grid">
            {[
              { name: "Dr. Vamsi Krishna Raja", role: "Director of Research & Innovation", img: "/assets/img/team/vamsi-new-tall.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.26)" } },
              { name: "Mohan Ganta", role: "CEO & Founder", img: "/assets/img/team/mohan.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.26)" } },
              { name: "Neharika Vatadi", role: "Chief Operating Officer", img: "/assets/img/team/neharika.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.15)" } },
              { name: "Bhavya Pilliboina", role: "HR Manager", img: "/assets/img/team/bhavya.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.57) translateY(2%)" } },
              { name: "Pavan Tirumalasetti", role: "Project Manager", img: "/assets/img/team/PavanT.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.15)" } },
              { name: "Yaswanth Bonthu", role: "Infra Lead", img: "/assets/img/team/Yawanth.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.0)" } },
              { name: "Ganesh Datti", role: "DevOps Engineer", img: "/assets/img/team/Ganesh.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.2)" } },
              { name: "Veera Chakradhar Pampanaboyina", role: "Associate Software Engineer", img: "/assets/img/team/Veera.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.08)" } },
              { name: "Sai Sathish Dunna", role: "Associate Software Engineer", img: "/assets/img/team/sathish.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.18)" } },
              { name: "Sai Munjeti", role: "Associate Software Engineer", img: "/assets/img/team/sai.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.0)" } },
              { name: "Aravind Bontha", role: "Associate Software Engineer", img: "/assets/img/team/Aravind.png", imgStyle: { objectPosition: "center bottom", transform: "scale(1.2)" } },
              { name: "Nandini Mannam", role: "Quality Assurance", img: "/assets/img/team/Nandhini Mannam.png", imgStyle: { objectPosition: "center bottom", transform: "scale(0.98) translateY(6%)" } },
            ].map((member, idx) => {
              // First two in a row of 4 come from left (fade-right)
              // Last two in a row of 4 come from right (fade-left)
              const animation = (idx % 4 < 2) ? "fade-right" : "fade-left";
              const delay = 100 * (idx % 4); // staggered entry

              return (
                <div
                  key={idx}
                  className="col-lg-3 col-md-4 col-sm-6"
                  data-aos={animation}
                  data-aos-duration="1200"
                  data-aos-delay={delay}
                >
                  <div className="team-flip-card">
                    <div className="team-flip-inner">
                      <div className="team-flip-front">
                        <img src={member.img} alt={member.name} style={member.imgStyle || {}} />
                      </div>
                      <div className="team-flip-back">
                        <h3 className="name">{member.name}</h3>
                        <h4 className="role">{member.role}</h4>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services section">
        <div className="container unified-section-header" data-aos="fade-up">
          <h2 className="unified-section-title">Our Services</h2>
          <p className="unified-section-tagline">Solutions That Transform - Innovation That Accelerates.</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@800&display=swap');
            
            .service-card-new {
              background: #ffffff;
              border-radius: 20px;
              padding: 25px 25px; /* Extremely slim padding */
              box-shadow: 0 10px 30px rgba(0,0,0,0.05);
              height: 100%;
              display: flex;
              flex-direction: column;
              transition: transform 0.3s ease, box-shadow 0.3s ease;
              position: relative;
              overflow: hidden;
            }
            .service-card-new:hover {
              transform: translateY(-5px);
              box-shadow: 0 15px 40px rgba(0,0,0,0.1);
            }
            
            /* Shared Typography */
            .service-card-title {
              font-size: 1.1rem;
              font-weight: 700;
              color: #111;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              margin-bottom: 20px; /* Replaced 'auto' with a fixed spacing to pull description up */
              font-family: var(--font-quicksand), sans-serif;
              position: relative;
              z-index: 2;
              width: 100%;
            }
            
            .service-card-number {
              position: absolute;
              /* 1/4 of 8rem (128px) is 32px. With 25px padding, -25 - 32 = -57px */
              bottom: -15px; 
              font-size: 8.5rem; /* Reduced to completely stop overlap */
              font-weight: 800;
              line-height: 0.8;
              background: linear-gradient(135deg, #FF7F50, #fc9069ff);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              opacity: ; /* Reduced brightness as requested */
              font-family: 'Montserrat', sans-serif;
              z-index: 1;
              pointer-events: none;
              letter-spacing: -4px;
            }
            
            .service-card-body {
              display: flex;
              align-items: flex-end;
              position: relative;
              margin-top: 0; 
              z-index: 2;
            }
            
            .service-card-content {
              width: 50%; /* Halved the space: 50% for text, 50% for number. Prevents any overlap! */
              display: flex;
              flex-direction: column;
              text-align: left;
            }
            
            .service-card-desc {
              font-size: 0.9rem;
              color: #555;
              line-height: 1.5;
              margin: 0; /* Removed bottom margin since button is gone */
            }
            
            /* ALIGN LEFT (Top Row) */
            .service-card-new.align-left .service-card-title {
              text-align: left;
            }
            .service-card-new.align-left .service-card-number {
              left: 10px; /* Kept inside to avoid horizontal clipping */
            }
            .service-card-new.align-left .service-card-body {
              justify-content: flex-end;
            }
            
            /* ALIGN RIGHT (Bottom Row) */
            .service-card-new.align-right .service-card-title {
              text-align: right;
            }
            .service-card-new.align-right .service-card-number {
              right: 10px;
              left: auto;
            }
            .service-card-new.align-right .service-card-body {
              justify-content: flex-start;
            }
            
            /* Badge */
            .service-badge-new {
              position: absolute;
              top: 20px;
              right: 20px;
              background: linear-gradient(135deg, #FF7F50, #FF4500);
              color: white;
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 0.75rem;
              font-weight: 600;
              letter-spacing: 0.3px;
              text-transform: uppercase;
              z-index: 3;
            }
          `}</style>

          <div className="row gy-4">
            {[
              { num: "01", title: "AI Development", desc: "AI-powered product design, research-driven innovation, and AI Agent ecosystems for multiple industries.", popular: true },
              { num: "02", title: "Product Development", desc: "End-to-end application engineering with full-stack development across AI, Python, Java, and MERN stacks." },
              { num: "03", title: "Enterprise Services", desc: "Comprehensive maintenance, monitoring, and migration services for enterprise applications and systems." },
              { num: "04", title: "Cloud Services", desc: "Advanced cloud solutions with AI-powered analytics, automation, and unified monitoring across platforms." },
              { num: "05", title: "AI Automation", desc: "Customized AI applications for business automation including receipts, invoices, renewals, and workflows." },
              { num: "06", title: "Research & Innovation", desc: "AI-driven research and development services to foster innovation and enhance product offerings." },
            ].map((srv, idx) => {
              const isRightAlign = idx >= 3;
              const cardClass = `service-card-new ${isRightAlign ? 'align-right' : 'align-left'}`;
              return (
                <div key={idx} className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={100 * (idx + 1)}>
                  <div className={cardClass}>
                    {srv.popular && <div className="service-badge-new">Most Popular</div>}
                    <h4 className="service-card-title">{srv.title}</h4>
                    <div
                      className="service-card-number"
                      data-aos="fade-up"
                      data-aos-delay={(100 * (idx + 1)) + 200}
                      data-aos-duration="1500"
                      data-aos-easing="ease-out-cubic"
                    >
                      {srv.num}
                    </div>
                    <div className="service-card-body">
                      <div className="service-card-content">
                        <p className="service-card-desc">{srv.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>


        </div>
      </section>

      {/* Commitments Section */}
      <section className="commitments-section text-center" style={{ padding: "40px 0 0px 0" }}>
        <div className="container unified-section-header" style={{ marginBottom: 0 }} data-aos="fade-up">
          <h2 className="unified-section-title">Our Commitments</h2>
          <p className="unified-section-tagline">We create smart, scalable digital solutions that help your business grow.</p>
        </div>
      </section>

      {/* Products & Clients Section */}
      <section id="products" className="products-section" style={{ paddingTop: "40px" }}>
        <div className="container" data-aos="fade-up">
          <div className="products-header">
            <h2 className="products-title">Our Products and Clients</h2>
            <div className="product-filters">
              {["All", "AI", "Business", "Creative", "EdTech"].map(filter => (
                <button
                  key={filter}
                  className={`filter-btn ${productFilter === filter ? 'active' : ''}`}
                  onClick={() => { setProductFilter(filter); setProductPage(0); }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="product-reference-grid">
            {PRODUCTS_DATA
              .filter(p => productFilter === "All" || p.category === productFilter)
              .slice(productPage * 8, (productPage * 8) + 8)
              .map((product, idx) => (
                <div
                  className="product-reference-card"
                  key={`${product.id}-${idx}`}
                  data-aos="zoom-in-up"
                  data-aos-delay={100 * (idx % 4)}
                  data-aos-duration="800"
                  data-aos-easing="ease-out-back"
                >
                  <div className="product-img-wrapper">
                    <img src={product.img} alt={product.name} />
                    <button
                      className={`heart-btn ${likedProducts[product.id] ? 'active' : ''}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setLikedProducts(prev => ({ ...prev, [product.id]: !prev[product.id] }));
                      }}
                    >
                      <i className={`bi ${likedProducts[product.id] ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                    </button>
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-desc">{product.desc}</p>
                  </div>
                </div>
              ))}
          </div>

          {/* Pagination */}
          {(() => {
            const totalItems = PRODUCTS_DATA.filter(p => productFilter === "All" || p.category === productFilter).length;
            const totalPages = Math.ceil(totalItems / 8);

            if (totalPages <= 1) return null;

            return (
              <div className="product-pagination">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    className={`pagination-dot ${productPage === i ? 'active' : ''}`}
                    onClick={() => setProductPage(i)}
                    aria-label={`Go to page ${i + 1}`}
                  />
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Why Us Section */}
      <section id="why-us" className="why-us section">
        <div className="container text-center unified-section-header" data-aos="fade-up" style={{ marginBottom: "40px" }}>
          <h2 className="unified-section-title">Why Us</h2>
          <p className="unified-section-tagline mx-auto">Trusted for AI - Built for Enterprise - Made to Scale.</p>
        </div>

        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div
            className={`why-us-carousel-container ${fanOutProgress < 1 ? "fanning-out" : ""}`}
            ref={carouselRef}
            style={{ "--fan-out": fanOutProgress }}
          >
            {WHY_US_DATA.map((card, index) => {
              // Determine state based on index and activeWhyUsCard
              let stateClass = "";
              if (index === activeWhyUsCard) {
                stateClass = "active";
              } else if (index === (activeWhyUsCard - 1 + 7) % 7) {
                stateClass = "prev-1";
              } else if (index === (activeWhyUsCard - 2 + 7) % 7) {
                stateClass = "prev-2";
              } else if (index === (activeWhyUsCard - 3 + 7) % 7) {
                stateClass = "prev-3";
              } else if (index === (activeWhyUsCard + 1) % 7) {
                stateClass = "next-1";
              } else if (index === (activeWhyUsCard + 2) % 7) {
                stateClass = "next-2";
              } else if (index === (activeWhyUsCard + 3) % 7) {
                stateClass = "next-3";
              }

              return (
                <div
                  key={index}
                  className={`why-us-carousel-card-wrapper ${stateClass}`}
                  onClick={() => {
                    setActiveWhyUsCard(index);
                  }}
                >
                  <div className={`why-us-card ${card.bgClass}`}>
                    <h3 className="card-heading">{card.heading}</h3>
                    <p className="card-desc">{card.desc}</p>
                    <div className="why-us-card-footer">
                      <img src={card.avatar} alt={card.name} className="why-us-avatar" />
                      <div className="why-us-stats-wrapper">
                        <span className="why-us-stat-num">{card.statNum}</span>
                        <span className="why-us-stat-label">{card.statLabel}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons Below Carousel */}
          <div className="d-flex justify-content-center gap-3 mt-4 mb-5">
            <button className="why-us-nav-btn" onClick={() => setActiveWhyUsCard(prev => (prev - 1 + 7) % 7)}><i className="bi bi-arrow-left"></i></button>
            <button className="why-us-nav-btn active" onClick={() => setActiveWhyUsCard(prev => (prev + 1) % 7)}><i className="bi bi-arrow-right"></i></button>
          </div>

          <div className="container text-center unified-section-header" data-aos="fade-up" style={{ marginTop: "80px", marginBottom: "40px" }}>
            <h2 className="unified-section-title">Why Leading Brands Choose Us</h2>
            <p className="unified-section-tagline mx-auto">
              Flyhii Solutions delivers strategic, AI-powered innovation, measurable results, and dedicated support for every client.
            </p>
          </div>

          <div className="row align-items-center mt-4">
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="200">
              <div className="feature-showcase">
                <img
                  src="/assets/img/illustration/illustration-14.webp"
                  alt="Creative Process"
                  className="img-fluid"
                />
              </div>
            </div>

            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="300">
              <div className="feature-content">
                <div className="feature-list">
                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div className="feature-text">
                      <h5>Strategic AI Solutions</h5>
                      <p>
                        We design and implement intelligent platforms that streamline operations, boost
                        productivity, and drive business growth.
                      </p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div className="feature-text">
                      <h5>Data-Driven Innovation</h5>
                      <p>
                        Our research-driven approach ensures every solution is backed by advanced
                        analytics, automation, and measurable impact.
                      </p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <div className="feature-icon">
                      <i className="bi bi-check-circle-fill"></i>
                    </div>
                    <div className="feature-text">
                      <h5>Dedicated Support</h5>
                      <p>
                        Our expert team provides ongoing guidance, maintenance, and rapid response to
                        keep your business secure and future-ready.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="cta-wrapper d-flex justify-content-center gap-3 mt-4">
                  <Link href="/#contact" className="btn btn-primary" style={{ borderRadius: "50px", padding: "10px 28px" }}>
                    Start Your Project
                  </Link>
                  <Link href="/#products" className="btn btn-outline" style={{ borderRadius: "50px", padding: "10px 28px" }}>
                    View Portfolio
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Trusted Partners Section */}
      <section id="colab-companies" className="colab-companies section py-12 bg-gray-50">
        <div className="container" data-aos="fade-up">
          <h2 className="text-center mb-5" style={{ fontFamily: "var(--font-poppins)", fontWeight: 700, color: "#1F2937", fontSize: "2rem" }}>Our Trusted Partners</h2>
          <div className="marquee-wrapper overflow-hidden relative">
            <div className="marquee flex gap-8 animate-marquee">
              <img src="/assets/img/colab-companies/zoho-Photoroom.png" alt="Zoho" />
              <img src="/assets/img/colab-companies/aws.png" alt="AWS" />
              <img src="/assets/img/colab-companies/azure-removebg-preview.png" alt="Azure" />
              <img src="/assets/img/colab-companies/wati-removebg-preview.png" alt="Wati" />
              <img src="/assets/img/colab-companies/aisensy.png" alt="AiSensy" />
              <img src="/assets/img/colab-companies/twillo-removebg-preview.png" alt="Twilio" />
              <img src="/assets/img/colab-companies/infolumi-removebg-preview.png" alt="Infolumi" />
              <img src="/assets/img/colab-companies/brandcarft.png" alt="Brandcraft" />
              <img src="/assets/img/colab-companies/triaright.png" alt="Triaright" />

              {/* Duplicate logos for seamless scroll */}
              <img src="/assets/img/colab-companies/zoho-Photoroom.png" alt="Zoho" />
              <img src="/assets/img/colab-companies/aws.png" alt="AWS" />
              <img src="/assets/img/colab-companies/azure-removebg-preview.png" alt="Azure" />
              <img src="/assets/img/colab-companies/wati-removebg-preview.png" alt="Wati" />
              <img src="/assets/img/colab-companies/aisensy.png" alt="AiSensy" />
              <img src="/assets/img/colab-companies/twillo-removebg-preview.png" alt="Twilio" />
              <img src="/assets/img/colab-companies/infolumi-removebg-preview.png" alt="Infolumi" />
              <img src="/assets/img/colab-companies/brandcarft.png" alt="Brandcraft" />
              <img src="/assets/img/colab-companies/triaright.png" alt="Triaright" />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" style={{ background: "#FFFFFF", padding: "80px 0 100px" }}>

        {/* Section Header */}
        <div className="container" style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(254,122,39,0.08)", border: "1px solid rgba(254,122,39,0.2)", borderRadius: "9999px", padding: "6px 18px", marginBottom: "20px" }}>
            <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#FE7A27", display: "inline-block" }}></span>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#FE7A27", textTransform: "uppercase", letterSpacing: "0.08em" }}>Get In Touch With Flyhii</span>
          </div>
          <h2 style={{ fontFamily: "var(--font-poppins)", fontSize: "clamp(2rem, 4vw, 2.75rem)", fontWeight: 800, color: "#0F172A", lineHeight: 1.2, marginBottom: "16px" }}>
            Let's Build Something{" "}
            <span style={{ background: "linear-gradient(135deg, #FE7A27 0%, #FF9854 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Extraordinary
            </span>
          </h2>
          <p style={{ color: "#64748B", fontSize: "1.05rem", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
            Have a project in mind? Our engineering leads are ready for a consultation on AI, cloud &amp; enterprise solutions.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="container">
          <div className="row gy-4 align-items-start">

            {/* LEFT — Contact Form */}
            <div className="col-lg-6" data-aos="fade-right" data-aos-delay="100">
              <ContactForm />
            </div>

            {/* RIGHT — Info Cards + Stats */}
            <div className="col-lg-6" data-aos="fade-left" data-aos-delay="200">
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                {/* Email */}
                <div className="contact-method-card-modern">
                  <div className="contact-method-icon-box icon-box-orange">
                    <i className="bi bi-envelope-at-fill"></i>
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Email Us</p>
                    <h5 style={{ fontWeight: 700, color: "#0F172A", fontSize: "1rem", marginBottom: "4px" }}>contact@flyhii.in</h5>
                    <span className="contact-method-badge badge-orange">⚡ Response in 2-4 hours</span>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-method-card-modern">
                  <div className="contact-method-icon-box icon-box-blue">
                    <i className="bi bi-telephone-fill"></i>
                  </div>
                  <div>
                    <p style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Call Us</p>
                    <h5 style={{ fontWeight: 700, color: "#0F172A", fontSize: "1rem", marginBottom: "4px" }}>+91 6309620343</h5>
                    <span className="contact-method-badge badge-blue">🕘 Mon–Fri, 9AM–6PM IST</span>
                  </div>
                </div>

                {/* Office */}
                <div className="contact-method-card-modern">
                  <div className="contact-method-icon-box icon-box-emerald">
                    <i className="bi bi-geo-alt-fill"></i>
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: "11px", fontWeight: 700, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "2px" }}>Visit Us</p>
                    <h5 style={{ fontWeight: 700, color: "#0F172A", fontSize: "1rem", marginBottom: "4px" }}>Madhapur, Hyderabad</h5>
                    <p style={{ fontSize: "13px", color: "#64748B", marginBottom: "8px", lineHeight: 1.5 }}>
                      Plot 203, Near Hyd Stories, Siddhi Vinayak Nagar, Telangana 500081
                    </p>
                    <a
                      href="https://maps.google.com/?q=Flyhii+Solutions+Madhapur+Hyderabad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-method-badge badge-emerald"
                      style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}
                    >
                      Get Directions <i className="bi bi-arrow-right" style={{ fontSize: "10px" }}></i>
                    </a>
                  </div>
                </div>

                {/* Stats + Social Row */}
                <div style={{
                  background: "#FFFFFF",
                  borderRadius: "20px",
                  padding: "24px 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "16px"
                }}>
                  {/* Stats */}
                  <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
                    {[["24h", "Avg Response"], ["98%", "Satisfaction"], ["150+", "Projects"]].map(([val, lbl], i) => (
                      <div key={i} style={{ textAlign: "center" }}>
                        <div style={{ fontSize: "1.5rem", fontWeight: 800, color: "#FE7A27", lineHeight: 1 }}>{val}</div>
                        <div style={{ fontSize: "11px", color: "#94A3B8", fontWeight: 500, marginTop: "4px" }}>{lbl}</div>
                      </div>
                    ))}
                  </div>
                  {/* Social Icons */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    {[
                      { href: "https://www.linkedin.com/company/104833704/", icon: "bi-linkedin", title: "LinkedIn" },
                      { href: "https://x.com/flyhiipvtltd?t=AL_N67gu2uCOLP6RIHdkoQ&s=09", icon: "bi-twitter-x", title: "X" },
                      { href: "https://www.instagram.com/flyhiipvtltd?igsh=aXQ3OHM4cWI2eXky", icon: "bi-instagram", title: "Instagram" },
                    ].map((s) => (
                      <a
                        key={s.title}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={s.title}
                        className="social-pill-link"
                      >
                        <i className={`bi ${s.icon}`}></i>
                      </a>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
