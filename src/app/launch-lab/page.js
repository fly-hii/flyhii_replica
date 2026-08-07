"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

const testimonials = [
  {
    id: 1,
    quote: "Flyhii Launch Lab has given our students an unprecedented edge. They aren't just learning theoretical AI; they are building enterprise-grade agents, understanding cloud orchestration, and preparing to enter the tech sector as proven creators.",
    author: "Dr. Sanjay Kar",
    role: "Dean of Engineering, Roorkee Institute of Technology",
    location: "Roorkee, Uttarakhand",
    initials: "SK"
  },
  {
    id: 2,
    quote: "Our partnership with Launch Lab has transformed the campus innovation culture. By providing free API credits and a dedicated marketplace, our builders have launched 40+ active agents, demonstrating the power of hands-on learning by doing.",
    author: "Prof. Amit Sharma",
    role: "Director of Placements, Chandigarh University",
    location: "Mohali, Punjab",
    initials: "AS"
  },
  {
    id: 3,
    quote: "Connecting academia with industry requires more than syllabus updates; it requires platforms where students can validate their engineering skills. The national leaderboard and hackathons have motivated our brightest minds.",
    author: "Dr. Preeti Gupta",
    role: "Head of AI & Data Sciences, JECRC University",
    location: "Jaipur, Rajasthan",
    initials: "PG"
  },
  {
    id: 4,
    quote: "Our student developers built and deployed a call-center voice automation agent in under three weeks. Launch Lab's direct mentoring from founders and startup architects gave them insights no course could offer.",
    author: "Prof. Rajesh Nair",
    role: "Department of IT, Sri Eshwar College of Engineering",
    location: "Coimbatore, Tamil Nadu",
    initials: "RN"
  }
];

const capabilities = [
  {
    id: 1,
    category: "Build",
    badge: "LIFETIME",
    badgeColor: "orange",
    icon: "bi-infinity",
    title: "Free Lifetime Platform Access",
    desc: "The full Flyhii stack — Agent Studio, App Studio, Model Studio, and Cloud Studio. Build, deploy, and iterate without paywalls.",
    pills: ["Agent Studio", "Cloud Credits", "Enterprise Infra"]
  },
  {
    id: 2,
    category: "Earn & Sell",
    badge: "EARN",
    badgeColor: "emerald",
    icon: "bi-shop",
    title: "Marketplace to Sell What You Build",
    desc: "List your agents, apps, and AI products on the Flyhii AI Marketplace. Reach 12,000+ existing builders. Keep what you earn.",
    pills: ["Public Listing", "Revenue Split", "Analytics"]
  },
  {
    id: 3,
    category: "Earn & Sell",
    badge: "SELL",
    badgeColor: "sky",
    icon: "bi-crosshair",
    title: "GTM Agent for Your Launch",
    desc: "Use Flyhii's own GTM Agent to find your first customers, write launch copy, and automate outbound outreach 24/7.",
    pills: ["Outbound", "Lead Gen", "Copywriting"]
  },
  {
    id: 4,
    category: "Learn & Compete",
    badge: "LEARN",
    badgeColor: "purple",
    icon: "bi-mortarboard",
    title: "LMS - Courses & Certifications",
    desc: "Built-in LMS with certified AI tracks. Once you ship a product, author your own course on the platform to mentor new cohorts.",
    pills: ["Certifications", "Author Tracks", "Self-Paced"]
  },
  {
    id: 5,
    category: "Learn & Compete",
    badge: "COMPETE",
    badgeColor: "pink",
    icon: "bi-trophy",
    title: "Events, Leaderboards & Badges",
    desc: "Hackathons, build-offs, and weekly challenges. Climb national leaderboards and earn verified badges top recruiters look for.",
    pills: ["Hackathons", "Leaderboards", "Badges"]
  },
  {
    id: 6,
    category: "Build",
    badge: "BELONG",
    badgeColor: "indigo",
    icon: "bi-people-fill",
    title: "Community & Mentor Network",
    desc: "10,000+ student builders across 50+ campuses. Mentorship from startup founders, VCs, and tech leaders across India.",
    pills: ["10k+ Builders", "Founder Mentors", "IRL Events"]
  }
];

export default function LaunchLab() {
  const canvasRef = useRef(null);
  const widgetRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeRegion, setActiveRegion] = useState("All");
  const [activeStage, setActiveStage] = useState("ideate");
  const [widgetCoords, setWidgetCoords] = useState({ x: 0, y: 0 });

  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", college: "", email: "", phone: "" });

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (formData.name && formData.college && formData.email) {
      setIsSubmitting(true);
      try {
        const res = await fetch("/api/launch-lab", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData)
        });
        if (res.ok) {
          setSubmitted(true);
        } else {
          alert("Failed to submit request. Please try again.");
        }
      } catch (err) {
        console.error("Submission error:", err);
        alert("An error occurred. Please try again.");
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  // Auto-cycle stage timer
  useEffect(() => {
    const stages = ["ideate", "build", "deploy", "monetize"];
    const interval = setInterval(() => {
      setActiveStage((prev) => {
        const nextIndex = (stages.indexOf(prev) + 1) % stages.length;
        return stages[nextIndex];
      });
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  // Parallax widget pointer tracking
  const handleMouseMove = (e) => {
    if (!widgetRef.current) return;
    const rect = widgetRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setWidgetCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setWidgetCoords({ x: 0, y: 0 });
  };

  // Filter capabilities
  const filteredCapabilities = activeCategory === "All"
    ? capabilities
    : capabilities.filter((c) => c.category === activeCategory);

  // India Canvas Route Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const primaryColor = "#FE7A27";
    const secondaryColor = "#0284C7";
    const animationLoopDuration = 16;
    let w = 0, h = 0;

    const mapOutline = [
      [0.25641,0.0],[0.22723,0.00634],[0.22546,0.0119],[0.20513,0.0111],[0.18302,0.03251],[0.18656,0.04441],[0.20248,0.0452],[0.23519,0.07137],[0.20955,0.08882],[0.21309,0.14195],[0.24757,0.15543],[0.24934,0.16416],[0.2679,0.16891],[0.27056,0.17605],[0.24757,0.18398],[0.24138,0.19191],[0.24315,0.21412],[0.22193,0.23473],[0.22281,0.24346],[0.20336,0.25218],[0.18833,0.28073],[0.16976,0.28945],[0.14589,0.32117],[0.10964,0.32672],[0.10787,0.31404],[0.09726,0.31483],[0.06012,0.34338],[0.06101,0.36082],[0.08311,0.36955],[0.07692,0.38065],[0.08134,0.39492],[0.09726,0.40048],[0.10787,0.43299],[0.10256,0.44568],[0.09549,0.43854],[0.07692,0.44171],[0.07339,0.44806],[0.02653,0.43933],[0.0221,0.45123],[0.00531,0.45044],[0.0,0.4655],[0.04598,0.49881],[0.08134,0.49405],[0.05482,0.50753],[0.03006,0.50436],[0.02564,0.51308],[0.06631,0.55987],[0.09372,0.57653],[0.14235,0.56067],[0.15296,0.54639],[0.15473,0.52419],[0.16004,0.53291],[0.15561,0.54005],[0.1618,0.54322],[0.1565,0.55749],[0.16622,0.57891],[0.15561,0.6027],[0.16092,0.65028],[0.1733,0.67248],[0.18479,0.73196],[0.21751,0.78588],[0.23873,0.85567],[0.25906,0.8755],[0.27233,0.91197],[0.28647,0.92863],[0.2794,0.92625],[0.29001,0.96352],[0.3183,0.99128],[0.33599,0.99841],[0.36163,0.98414],[0.3687,0.96193],[0.39965,0.95638],[0.39257,0.94449],[0.40672,0.92228],[0.43236,0.9199],[0.42617,0.87074],[0.45004,0.83029],[0.43943,0.81285],[0.44739,0.81285],[0.43767,0.76844],[0.44562,0.74465],[0.45889,0.7383],[0.4695,0.74306],[0.48453,0.71927],[0.50133,0.72244],[0.52078,0.71372],[0.52078,0.69548],[0.55615,0.67803],[0.55968,0.66614],[0.58179,0.65504],[0.62599,0.60666],[0.65871,0.59635],[0.67993,0.57018],[0.67374,0.55274],[0.67993,0.54481],[0.70469,0.53925],[0.71264,0.52657],[0.7153,0.5337],[0.74447,0.52736],[0.74005,0.48136],[0.72414,0.46154],[0.72856,0.44013],[0.70734,0.4314],[0.71618,0.41634],[0.73298,0.41158],[0.73475,0.40444],[0.70557,0.38779],[0.70645,0.37906],[0.7153,0.37272],[0.72237,0.38144],[0.72856,0.3751],[0.74536,0.38382],[0.75597,0.38065],[0.75597,0.40523],[0.76658,0.4092],[0.83908,0.40761],[0.8382,0.42427],[0.80725,0.44964],[0.81256,0.48057],[0.83289,0.48295],[0.84173,0.45678],[0.85234,0.47423],[0.8603,0.52102],[0.87622,0.5226],[0.88329,0.50991],[0.87887,0.47978],[0.88859,0.47105],[0.88683,0.44489],[0.91247,0.44171],[0.92485,0.40761],[0.91954,0.39255],[0.93369,0.37351],[0.93103,0.34814],[0.96817,0.31721],[0.99381,0.32117],[0.98408,0.30373],[0.99823,0.28866],[0.99558,0.27994],[0.9611,0.27756],[0.96994,0.26408],[0.96552,0.25615],[0.95491,0.25932],[0.9611,0.24901],[0.95049,0.24187],[0.93192,0.25852],[0.90539,0.2498],[0.88329,0.27518],[0.86472,0.27756],[0.86207,0.28866],[0.84439,0.29818],[0.83908,0.31007],[0.80902,0.31086],[0.81079,0.32276],[0.82935,0.3291],[0.82582,0.34179],[0.78957,0.34893],[0.77277,0.34496],[0.75597,0.35369],[0.74447,0.34734],[0.73563,0.35052],[0.72325,0.33941],[0.72414,0.31642],[0.71441,0.30849],[0.69673,0.31642],[0.69231,0.34576],[0.6985,0.36717],[0.6817,0.36955],[0.60743,0.35845],[0.56941,0.33386],[0.54377,0.341],[0.52874,0.33862],[0.52343,0.3299],[0.49337,0.32672],[0.46684,0.3069],[0.43059,0.29421],[0.44209,0.26249],[0.45889,0.24425],[0.43855,0.23473],[0.42971,0.22205],[0.40849,0.21729],[0.39965,0.20301],[0.38992,0.20936],[0.38727,0.18239],[0.37843,0.17288],[0.38108,0.16098],[0.39434,0.17367],[0.41556,0.1594],[0.40849,0.13799],[0.39257,0.13323],[0.39788,0.11895],[0.3908,0.11182],[0.40849,0.11182],[0.42352,0.08882],[0.43236,0.08644],[0.44032,0.0571],[0.40937,0.04044],[0.34748,0.05948],[0.34041,0.04837],[0.32626,0.04758],[0.31919,0.03489],[0.29973,0.02538],[0.27851,0.00159]
    ];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w = rect.width;
      h = rect.height;
    };

    window.addEventListener("resize", resize);
    resize();

    const imgAspect = 1131 / 1261;
    const toCoordinate = (nx, ny) => {
      const drawH = h * 0.82;
      const drawW = drawH * imgAspect;
      const ox = (w - drawW) / 2;
      const oy = h * 0.09;
      return [ox + nx * drawW, oy + ny * drawH];
    };

    const geoData = { ln0: 68, ln1: 97.5, lt1: 37, lt0: 8 };
    const project = (lat, lon) => {
      return toCoordinate(
        (lon - geoData.ln0) / (geoData.ln1 - geoData.ln0),
        (geoData.lt1 - lat) / (geoData.lt1 - geoData.lt0)
      );
    };

    const cities = [
      { name: "Jaipur", lat: 26.92, lon: 75.79, color: primaryColor },
      { name: "Mohali", lat: 30.70, lon: 76.72, color: primaryColor },
      { name: "Roorkee", lat: 29.87, lon: 77.89, color: primaryColor },
      { name: "Delhi", lat: 28.61, lon: 77.21, color: "rgba(15,23,42,0.4)" },
      { name: "Mumbai", lat: 19.08, lon: 72.88, color: primaryColor },
      { name: "Hyderabad", lat: 17.39, lon: 78.49, color: primaryColor },
      { name: "Bengaluru", lat: 12.97, lon: 77.59, color: secondaryColor },
      { name: "Chennai", lat: 13.08, lon: 80.27, color: primaryColor },
      { name: "Coimbatore", lat: 11.01, lon: 76.96, color: primaryColor }
    ];

    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    const bezierPoint = (a, c1, c2, b, t) => {
      const u = 1 - t;
      return [
        u * u * u * a[0] + 3 * u * u * t * c1[0] + 3 * u * t * t * c2[0] + t * t * t * b[0],
        u * u * u * a[1] + 3 * u * u * t * c1[1] + 3 * u * t * t * c2[1] + t * t * t * b[1]
      ];
    };

    const controlPoints = (a, b) => {
      const dx = b[0] - a[0];
      const dy = b[1] - a[1];
      const d = Math.hypot(dx, dy) || 1;
      const o = d * 0.22;
      const nx = -dy / d;
      const ny = dx / d;
      const k = o * 0.5 * (Math.abs(dx) > Math.abs(dy) ? 1 : -0.5);
      return [
        [a[0] + dx * 0.33 + nx * k, a[1] + dy * 0.33 + ny * k * 0.3],
        [b[0] - dx * 0.33 + nx * k * 0.5, b[1] - dy * 0.33 + ny * k * 0.3]
      ];
    };

    const drawMapOutline = (alpha) => {
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < mapOutline.length; i++) {
        const [cx, cy] = toCoordinate(mapOutline[i][0], mapOutline[i][1]);
        if (i === 0) ctx.moveTo(cx, cy);
        else ctx.lineTo(cx, cy);
      }
      ctx.closePath();
      ctx.fillStyle = primaryColor;
      ctx.globalAlpha = alpha * 0.06;
      ctx.fill();
      ctx.strokeStyle = primaryColor;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.globalAlpha = alpha * 0.25;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.8;
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();
    };

    const drawRouteLine = (points, progress, alpha) => {
      if (progress <= 0) return;
      ctx.save();
      ctx.lineCap = "round";
      const segmentCount = points.length - 1;
      const fullSegments = Math.floor(progress * segmentCount);
      const fraction = (progress * segmentCount) % 1;

      for (let s = 0; s < Math.min(fullSegments + 1, segmentCount); s++) {
        const p0 = project(points[s].lat, points[s].lon);
        const p1 = project(points[s + 1].lat, points[s + 1].lon);
        const [c1, c2] = controlPoints(p0, p1);
        const endFraction = s < fullSegments ? 1 : fraction;
        if (endFraction <= 0) continue;

        const numSteps = Math.ceil(endFraction * 60);
        ctx.strokeStyle = primaryColor;
        ctx.globalAlpha = alpha * (s < fullSegments ? 0.2 : 0.35);
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        for (let i = 1; i <= numSteps; i++) {
          const [cx, cy] = bezierPoint(p0, c1, c2, p1, endFraction * i / numSteps);
          ctx.lineTo(cx, cy);
        }
        ctx.stroke();

        ctx.globalAlpha = alpha * (s < fullSegments ? 0.7 : 0.95);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        for (let i = 1; i <= numSteps; i++) {
          const [cx, cy] = bezierPoint(p0, c1, c2, p1, endFraction * i / numSteps);
          ctx.lineTo(cx, cy);
        }
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawCityPoint = (x, y, active, visible, time, alpha, color) => {
      ctx.save();
      if (active) {
        for (let r = 3; r >= 0; r--) {
          ctx.beginPath();
          ctx.arc(x, y, 3.5 + Math.sin(time * 5) * 1 + r * 5, 0, Math.PI * 2);
          ctx.strokeStyle = color;
          ctx.globalAlpha = alpha * (0.2 - r * 0.04);
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(x, y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      } else if (visible) {
        ctx.globalAlpha = alpha * 0.85;
        ctx.beginPath();
        ctx.arc(x, y, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      } else {
        ctx.globalAlpha = alpha * 0.25;
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
      ctx.restore();
    };

    const drawLabel = (x, y, name, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha * 0.95;
      ctx.fillStyle = "#0F172A";
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "bottom";
      ctx.fillText(name.toUpperCase(), x, y - 9);
      ctx.restore();
    };

    let animationFrameId;
    let t0 = performance.now();

    const animate = (now) => {
      const elapsed = ((now - t0) / 1000) % animationLoopDuration;
      ctx.clearRect(0, 0, w, h);

      const mapIntroScale = Math.min(elapsed / 1.5, 1);
      const mapOutroScale = elapsed > animationLoopDuration - 1.8 ? Math.max(0, (animationLoopDuration - elapsed) / 1.8) : 1;
      const globalAlpha = ease(mapIntroScale) * mapOutroScale;

      drawMapOutline(globalAlpha);

      const tStart = 1.8;
      const tEnd = 13;
      const routeProgress = Math.max(0, Math.min(1, (elapsed - tStart) / (tEnd - tStart)));
      const alphaScale = elapsed > 14 ? Math.max(0, (animationLoopDuration - elapsed) / (animationLoopDuration - 14)) : globalAlpha;

      if (elapsed >= tStart) {
        drawRouteLine(cities, ease(routeProgress), alphaScale);
      }

      const activeIndex = Math.min(Math.floor(routeProgress * (cities.length - 1)), cities.length - 2);
      const subProgress = (routeProgress * (cities.length - 1)) % 1;

      for (let i = 0; i < cities.length; i++) {
        const [cx, cy] = project(cities[i].lat, cities[i].lon);
        const isVisible = elapsed >= tStart && i <= activeIndex + (subProgress > 0.95 ? 1 : 0);
        const isActive = isVisible && i === activeIndex && subProgress < 0.2;

        drawCityPoint(cx, cy, isActive, isVisible, elapsed, alphaScale, cities[i].color);
        drawLabel(cx, cy, cities[i].name, isVisible ? alphaScale : globalAlpha * 0.3);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="bg-white min-vh-100 pt-32 pb-20">
      {/* =========================================================
          1. HERO SECTION (Dynamic Bold Typography & Hover Micro-Animations)
         ========================================================= */}
      <section className="py-12 lg:py-20 text-center bg-gradient-to-b from-[#F8FAFC] via-white to-[#F8FAFC] relative overflow-hidden">
        {/* Subtle Decorative Gradient Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-orange-300/10 via-sky-300/10 to-transparent blur-3xl pointer-events-none rounded-full"></div>

        <div className="container relative z-10">
          {/* Eyebrow Badge with Pulsing Live Dot */}
          <div className="d-flex justify-content-center mb-4">
            <span className="featured-section-badge d-inline-flex align-items-center gap-2 px-4 py-2 text-xs">
              <span className="pulsing-dot"></span>
              <span>LIVE ACROSS INDIA • 50+ PARTNER CAMPUSES • ALL SUBJECTS &amp; YEARS</span>
            </span>
          </div>

          {/* Main Title - Bold Highlighted Typography */}
          <h1 className="display-3 font-extrabold text-[#0F172A] tracking-tight max-w-4xl mx-auto mb-4" style={{ fontFamily: "var(--font-poppins)", lineHeight: 1.15 }}>
            Building India's Next Generation of <span className="text-gradient-orange font-black">AI Creators</span>
          </h1>

          {/* Subtitle */}
          <p className="lead text-slate-600 max-w-2xl mx-auto mb-6 text-base md:text-lg leading-relaxed font-normal">
            Free lifetime access to the full Flyhii stack. A marketplace to sell what you build. Mentorship from founders, VCs, and industry experts. Igniting innovation from campus to community.
          </p>

          {/* Action CTAs with Hover Animations */}
          <div className="d-flex gap-3 justify-content-center flex-wrap mb-6">
            <a href="#" onClick={showCalendar} className="btn btn-primary px-8 py-3.5 rounded-full font-bold text-base shadow-lg hover:scale-105 transition-all duration-300 d-inline-flex align-items-center" style={{ background: "#FE7A27", borderColor: "#FE7A27" }}>
              <span>Join as a Student Builder</span>
              <i className="bi bi-rocket-takeoff-fill ms-2 transition-transform group-hover:translate-x-1"></i>
            </a>
            <a href="#college-partnership" className="btn btn-outline-dark px-8 py-3.5 rounded-full font-bold text-base hover:scale-105 transition-all duration-300 d-inline-flex align-items-center">
              <span>Bring Launch Lab to Your Campus</span>
              <i className="bi bi-mortarboard-fill ms-2"></i>
            </a>
          </div>

          {/* 3 Stat Tiles with Hover Lift & Scale */}
          <div className="row g-4 max-w-5xl mx-auto mt-4">
            <div className="col-md-4">
              <div className="dynamic-light-card p-5 text-center">
                <h2 className="display-4 font-black text-gradient-orange mb-1">10,000+</h2>
                <p className="text-slate-500 text-xs font-mono font-bold tracking-widest uppercase mb-0">STUDENTS IMPACTED</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="dynamic-light-card p-5 text-center">
                <h2 className="display-4 font-black text-gradient-blue mb-1">12,000+</h2>
                <p className="text-slate-500 text-xs font-mono font-bold tracking-widest uppercase mb-0">AGENTIC SYSTEMS BUILT</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="dynamic-light-card p-5 text-center">
                <h2 className="display-4 font-black text-emerald-600 mb-1">50+</h2>
                <p className="text-slate-500 text-xs font-mono font-bold tracking-widest uppercase mb-0">PARTNER CAMPUSES</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. 6-TILE CAPABILITIES GRID WITH INTERACTIVE FILTER TABS
         ========================================================= */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="featured-section-badge mb-3">WHAT YOU GET - ZERO COST, LIFETIME ACCESS</span>
            <h2 className="display-4 font-extrabold text-[#0F172A] mt-3" style={{ fontFamily: "var(--font-poppins)", lineHeight: 1.2 }}>
              Everything You Need to <span className="text-gradient-orange">Go</span> from <span className="text-gradient-orange">Learning to Launching</span>
            </h2>
            <p className="text-slate-600 mt-3 text-base md:text-lg">
              The full Flyhii stack, marketplace, GTM agent, LMS, and mentor community — all of it, free for life. Build your first agent before your next semester ends.
            </p>

            {/* Interactive Category Filter Pills */}
            <div className="d-flex justify-content-center gap-2 flex-wrap mt-6">
              {["All", "Build", "Earn & Sell", "Learn & Compete"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    borderRadius: "9999px",
                    padding: "10px 22px",
                    fontWeight: 700,
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    border: activeCategory === cat ? "none" : "1px solid #E2E8F0",
                    background: activeCategory === cat ? "linear-gradient(135deg, #FE7A27 0%, #FF9854 100%)" : "#FFFFFF",
                    color: activeCategory === cat ? "#FFFFFF" : "#475569",
                    boxShadow: activeCategory === cat ? "0 6px 18px -4px rgba(254,122,39,0.5)" : "0 2px 8px rgba(0,0,0,0.04)",
                    transform: activeCategory === cat ? "scale(1.05)" : "scale(1)",
                    transition: "all 200ms ease",
                    cursor: "pointer",
                    whiteSpace: "nowrap"
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="row g-4 mt-2">
            {filteredCapabilities.map((item) => (
              <div key={item.id} className="col-md-6 col-lg-4">
                <div className="dynamic-light-card p-6 p-md-8 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-orange-100/80 text-[#FE7A27] d-flex align-items-center justify-content-center text-2xl font-bold transition-transform duration-300 hover:scale-110">
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-extrabold uppercase bg-orange-50 text-[#FE7A27] border border-orange-200">
                        {item.badge}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-[#0F172A] mb-2 text-xl" style={{ fontFamily: "var(--font-poppins)" }}>
                      {item.title}
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {item.desc}
                    </p>
                  </div>

                  <div className="d-flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                    {item.pills.map((pill, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-full text-xs font-mono font-medium bg-slate-100 text-slate-700">
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          3. BUILDER LIFECYCLE WIDGET (Interactive 3D Stage)
         ========================================================= */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="row gy-5 items-center">
            {/* Left copy column */}
            <div className="col-lg-6">
              <span className="featured-section-badge mb-3">END-TO-END PLATFORM</span>
              <h2 className="display-4 font-extrabold text-[#0F172A] mt-2 mb-4" style={{ fontFamily: "var(--font-poppins)", lineHeight: 1.2 }}>
                From <span className="text-gradient-orange">Idea</span> to <span className="text-gradient-orange">Income</span> — Without Leaving the Platform
              </h2>

              <p className="text-slate-600 text-base md:text-lg mb-4">
                Flyhii provides a complete AI development stack. Each phase of your journey is supported by a dedicated studio inside one seamless ecosystem.
              </p>

              {/* 5 Capability Cards with Hover Lift */}
              <div className="d-flex flex-column gap-3">
                {[
                  { icon: "bi-robot", title: "Agent Studio", sub: "Build autonomous AI agents", color: "bg-orange-100 text-[#FE7A27]" },
                  { icon: "bi-layers-fill", title: "App Studio", sub: "Create AI-powered applications", color: "bg-sky-100 text-[#0284C7]" },
                  { icon: "bi-sliders", title: "Model Studio", sub: "Train & fine-tune custom AI models", color: "bg-emerald-100 text-[#059669]" },
                  { icon: "bi-cloud-fill", title: "Cloud Studio", sub: "Deploy AI infrastructure instantly", color: "bg-purple-100 text-[#9333EA]" },
                  { icon: "bi-shop", title: "AI Marketplace", sub: "Publish & monetize AI solutions", color: "bg-pink-100 text-[#DB2777]" }
                ].map((cap, i) => (
                  <div key={i} className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 d-flex align-items-center gap-3 transition-all duration-300 hover:translate-x-2 hover:bg-white hover:shadow-md">
                    <div className={`w-10 h-10 rounded-xl ${cap.color} d-flex align-items-center justify-content-center text-lg`}>
                      <i className={`bi ${cap.icon}`}></i>
                    </div>
                    <div>
                      <h6 className="font-bold text-[#0F172A] mb-0">{cap.title}</h6>
                      <span className="text-slate-500 text-xs">{cap.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Builder Widget */}
            <div className="col-lg-6 d-flex justify-content-center">
              <div 
                ref={widgetRef}
                className="builder-cycle-widget"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  "--bc-mx": widgetCoords.x,
                  "--bc-my": widgetCoords.y
                }}
              >
                <div className="bc-scene">
                  <div className="bc-cycle">
                    <div className="bc-ring-halo"></div>
                    <div className="bc-ring-gradient"></div>

                    <svg className="bc-ring-fx" viewBox="0 0 600 600">
                      <circle className="bc-trail" cx="300" cy="300" r="220" />
                    </svg>

                    <div className="bc-center">
                      <div className="bc-center-ring"></div>
                      <span className="bc-center-eyebrow">THE FULL</span>
                      <div className="bc-center-title">Builder Cycle</div>
                      <p className="bc-center-sub">all in one ecosystem</p>
                    </div>

                    {/* Stage Nodes */}
                    <button 
                      type="button" 
                      className={`bc-node bc-node--ideate ${activeStage === "ideate" ? "is-active" : ""}`}
                      style={{ "--bc-angle": "-90deg" }}
                      onClick={() => setActiveStage("ideate")}
                      aria-label="Ideate"
                    >
                      <span className="bc-node-orb"><span className="bc-node-orb-inner">
                        <i className="bi bi-lightbulb bc-node-icon fs-4"></i>
                      </span></span>
                      <span className="bc-node-label">Ideate</span>
                    </button>

                    <button 
                      type="button" 
                      className={`bc-node bc-node--build ${activeStage === "build" ? "is-active" : ""}`}
                      style={{ "--bc-angle": "0deg" }}
                      onClick={() => setActiveStage("build")}
                      aria-label="Build"
                    >
                      <span className="bc-node-orb"><span className="bc-node-orb-inner">
                        <i className="bi bi-house-door bc-node-icon fs-4"></i>
                      </span></span>
                      <span className="bc-node-label">Build</span>
                    </button>

                    <button 
                      type="button" 
                      className={`bc-node bc-node--deploy ${activeStage === "deploy" ? "is-active" : ""}`}
                      style={{ "--bc-angle": "90deg" }}
                      onClick={() => setActiveStage("deploy")}
                      aria-label="Deploy"
                    >
                      <span className="bc-node-orb"><span className="bc-node-orb-inner">
                        <i className="bi bi-star bc-node-icon fs-4"></i>
                      </span></span>
                      <span className="bc-node-label">Deploy</span>
                    </button>

                    <button 
                      type="button" 
                      className={`bc-node bc-node--monetize ${activeStage === "monetize" ? "is-active" : ""}`}
                      style={{ "--bc-angle": "180deg" }}
                      onClick={() => setActiveStage("monetize")}
                      aria-label="Monetize"
                    >
                      <span className="bc-node-orb"><span className="bc-node-orb-inner">
                        <i className="bi bi-bar-chart-line bc-node-icon fs-4"></i>
                      </span></span>
                      <span className="bc-node-label">Monetize</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          4. THE PROBLEM & THE RESULT
         ========================================================= */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="row gy-5 items-center">
            {/* Left Problem Copy */}
            <div className="col-lg-6">
              <span className="text-[#FE7A27] font-mono text-xs font-bold uppercase tracking-widest block mb-2">The Problem :</span>
              <h2 className="display-4 font-extrabold text-[#0F172A] mb-4" style={{ fontFamily: "var(--font-poppins)", lineHeight: 1.2 }}>
                Traditional AI Education is No Longer <span className="text-gradient-orange">Enough</span>
              </h2>

              <p className="text-slate-600 text-xs font-bold mb-4 uppercase tracking-widest">Most students today:</p>

              <ul className="list-unstyled space-y-3.5">
                {[
                  "Learn AI theoretically but rarely build real production AI products",
                  "Lack access to enterprise-grade AI infrastructure & API credits",
                  "Do not experience real-world deployment environments",
                  "Graduate without portfolio projects or market-ready skills"
                ].map((prob, i) => (
                  <li key={i} className="d-flex align-items-start gap-3 text-slate-700 font-medium">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-[#FE7A27] d-flex align-items-center justify-content-center flex-shrink-0 mt-0.5"><i className="bi bi-x-lg text-xs font-bold"></i></span>
                    <span>{prob}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Result Card */}
            <div className="col-lg-6">
              <div className="p-6 p-md-8 rounded-3xl bg-white border border-slate-200 shadow-xl mb-4" style={{ background: "linear-gradient(135deg, rgba(254,122,39,0.06) 0%, #FFFFFF 100%)" }}>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <span className="w-8 h-[2px] bg-[#FE7A27]"></span>
                  <span className="text-xs font-mono text-[#FE7A27] uppercase tracking-widest font-bold">THE RESULT</span>
                </div>
                
                <p className="display-6 font-bold text-[#0F172A] mb-3" style={{ fontSize: "1.45rem", lineHeight: 1.35 }}>
                  A gap between <span className="text-gradient-orange">academic learning</span> and <span className="text-gradient-orange">industry readiness.</span>
                </p>

                <div className="pt-4 border-t border-slate-100 mt-4">
                  <p className="text-lg text-[#0F172A] font-medium mb-0">
                    Flyhii Launch Lab <span className="text-[#FE7A27] font-bold">bridges this gap.</span>
                  </p>
                </div>
              </div>

              {/* Tilted 3D Vector Laptop Visual */}
              <div className="relative max-w-md mx-auto">
                <svg viewBox="0 0 380 220" className="w-full h-auto" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="screenGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FE7A27" stopOpacity="0.15"/>
                      <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.20"/>
                    </linearGradient>
                    <linearGradient id="laptopBaseLight" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFFFF"/>
                      <stop offset="100%" stopColor="#E2E8F0"/>
                    </linearGradient>
                  </defs>
                  <g transform="translate(60, 30) rotate(-6 130 70)">
                    <rect x="0" y="0" width="260" height="160" rx="10" fill="url(#laptopBaseLight)" stroke="#CBD5E1" strokeWidth="2"/>
                    <rect x="8" y="8" width="244" height="144" rx="6" fill="url(#screenGradLight)"/>
                    <g opacity="0.9">
                      <rect x="20" y="22" width="80" height="5" rx="2" fill="#FE7A27"/>
                      <rect x="20" y="36" width="140" height="5" rx="2" fill="#0284C7"/>
                      <rect x="20" y="50" width="60" height="5" rx="2" fill="#FE7A27"/>
                      <rect x="40" y="66" width="100" height="4" rx="2" fill="#64748B"/>
                      <rect x="40" y="78" width="170" height="4" rx="2" fill="#64748B"/>
                      <rect x="40" y="90" width="120" height="4" rx="2" fill="#64748B"/>
                      <rect x="20" y="106" width="60" height="5" rx="2" fill="#059669"/>
                    </g>
                  </g>
                  <rect x="50" y="180" width="280" height="6" rx="3" fill="#CBD5E1"/>
                </svg>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. ABOUT FLYHII.AI & 2x2 BENTO GRID
         ========================================================= */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="row gy-5 items-center">
            {/* Left Copy */}
            <div className="col-lg-5">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="w-8 h-[2px] bg-[#FE7A27]"></span>
                <span className="text-xs font-mono text-[#FE7A27] uppercase tracking-wider font-bold">ECOSYSTEM PROFILE</span>
              </div>

              <h2 className="display-5 font-extrabold text-[#0F172A] mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
                About <span className="text-gradient-orange">Flyhii.ai</span>
              </h2>

              <p className="text-slate-600 text-lg leading-relaxed mb-4">
                Flyhii is India's premier <strong>AI builder ecosystem</strong>, empowering the next generation to move from consumers to creators. We provide the <strong>stack</strong>, the <strong>marketplace</strong>, and the <strong>expertise</strong>.
              </p>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <span className="px-3.5 py-2 rounded-full text-xs font-bold bg-orange-50 text-[#FE7A27] border border-orange-200">
                  • Enterprise-Grade AI
                </span>
                <span className="px-3.5 py-2 rounded-full text-xs font-bold bg-emerald-50 text-[#059669] border border-emerald-200">
                  • Proprietary IP Stack
                </span>
                <span className="px-3.5 py-2 rounded-full text-xs font-bold bg-sky-50 text-[#0284C7] border border-sky-200">
                  • Made in India
                </span>
              </div>
            </div>

            {/* Right 2x2 Bento Grid */}
            <div className="col-lg-7">
              <div className="row g-4">
                {/* Tile 1 */}
                <div className="col-md-6">
                  <div className="dynamic-light-card p-5 text-center h-100">
                    <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#059669]"></span>
                      <span className="text-xs font-mono text-[#059669] tracking-wider uppercase font-bold">T-BENCH 2.0</span>
                    </div>

                    <div className="rank-box-holo">12</div>

                    <h5 className="font-bold text-[#0F172A] mb-1">Ranked 12<sup>th</sup> on T-Bench</h5>
                    <p className="text-slate-500 text-xs mb-4">Global AI Benchmark · Frontier Systems</p>

                    <div className="space-y-2">
                      <div>
                        <div className="d-flex justify-content-between text-xs font-mono mb-1">
                          <span className="text-slate-500">PERFORMANCE</span>
                          <span className="text-[#0284C7] font-bold">94.2%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full bg-[#0284C7] rounded-full" style={{ width: "94.2%" }}></div>
                        </div>
                      </div>

                      <div>
                        <div className="d-flex justify-content-between text-xs font-mono mb-1">
                          <span className="text-slate-500">RELIABILITY</span>
                          <span className="text-[#9333EA] font-bold">91.7%</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                          <div className="h-full bg-[#9333EA] rounded-full" style={{ width: "91.7%" }}></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tile 2 */}
                <div className="col-md-6">
                  <div className="dynamic-light-card p-5 text-center h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#FE7A27]"></span>
                        <span className="text-xs font-mono text-[#FE7A27] tracking-wider uppercase font-bold">DEEP IP STACK</span>
                      </div>

                      <div className="w-24 h-24 rounded-full mx-auto my-3 border-4 border-[#FE7A27] d-flex align-items-center justify-content-center bg-orange-50">
                        <h2 className="display-4 font-extrabold text-[#FE7A27] mb-0">7+</h2>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-bold text-[#0F172A] mb-1">Patents Filed</h5>
                      <p className="text-slate-500 text-xs mb-0">Leading advancements in agentic AI</p>
                    </div>
                  </div>
                </div>

                {/* Tile 3 */}
                <div className="col-md-6">
                  <div className="dynamic-light-card p-5 text-center h-100">
                    <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#9333EA]"></span>
                      <span className="text-xs font-mono text-[#9333EA] tracking-wider uppercase font-bold">VALIDATED BY</span>
                    </div>
                    <p className="text-slate-500 text-xs mb-4">Ecosystem Leaders</p>

                    <div className="d-flex flex-column gap-2">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 font-bold text-[#0F172A] tracking-widest text-sm shadow-xs">
                        NVIDIA
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 font-bold text-[#0F172A] tracking-wider text-sm shadow-xs">
                        Google
                      </div>
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 font-bold text-[#0F172A] tracking-wider text-sm shadow-xs">
                        Microsoft
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tile 4 */}
                <div className="col-md-6">
                  <div className="dynamic-light-card p-5 text-center h-100 d-flex flex-column justify-content-between">
                    <div>
                      <div className="d-flex align-items-center justify-content-center gap-2 mb-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#DB2777]"></span>
                        <span className="text-xs font-mono text-[#DB2777] tracking-wider uppercase font-bold">FOUNDER &amp; CEO</span>
                      </div>

                      <div className="w-20 h-20 rounded-circle mx-auto mb-3 border-2 border-[#FE7A27] bg-orange-100 d-flex align-items-center justify-content-center">
                        <i className="bi bi-person-fill text-[#FE7A27] fs-2"></i>
                      </div>

                      <h5 className="font-bold text-[#0F172A] mb-1">Aravind Bontha</h5>
                      <p className="text-[#FE7A27] italic text-xs mb-3">"Building India's AI-native creator economy."</p>
                    </div>

                    <div className="d-flex justify-content-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white text-slate-700 border border-slate-200">INSEAD MBA</span>
                      <span className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-white text-slate-700 border border-slate-200">Indian Navy</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. GEOGRAPHIC ROUTE CANVAS MAP (With Interactive Region Filters)
         ========================================================= */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-7">
              <div className="p-4 rounded-3xl bg-white border border-slate-200 shadow-md position-relative overflow-hidden" style={{ minHeight: "480px" }}>
                <span className="text-xs font-mono text-[#FE7A27] uppercase tracking-widest position-absolute top-4 left-4 z-10 font-bold">&gt; LIVE CAMPUS ACTIVATIONS MAP</span>
                <canvas ref={canvasRef} style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}></canvas>
              </div>
            </div>

            <div className="col-lg-5">
              <span className="featured-section-badge mb-3">THE FOOTPRINT</span>
              <h2 className="display-5 font-extrabold text-[#0F172A] mt-3 mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
                Across <span className="text-gradient-orange">India.</span> One Campus at a Time.
              </h2>
              <p className="text-slate-600 mb-4 text-base">
                From the Himalayan foothills to the Coromandel Coast — Launch Lab events run across 11 states and 50+ partner campuses.
              </p>

              {/* Interactive Region Filter Buttons */}
              <div className="d-flex gap-2 mb-4">
                {["All", "North", "West", "South"].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setActiveRegion(reg)}
                    style={{
                      borderRadius: "9999px",
                      padding: "7px 18px",
                      fontWeight: 700,
                      fontSize: "11px",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                      border: activeRegion === reg ? "none" : "1px solid #E2E8F0",
                      background: activeRegion === reg ? "linear-gradient(135deg, #FE7A27 0%, #FF9854 100%)" : "#FFFFFF",
                      color: activeRegion === reg ? "#FFFFFF" : "#475569",
                      boxShadow: activeRegion === reg ? "0 4px 12px -2px rgba(254,122,39,0.45)" : "0 2px 6px rgba(0,0,0,0.04)",
                      transition: "all 200ms ease",
                      cursor: "pointer",
                      whiteSpace: "nowrap"
                    }}
                  >
                    {reg}
                  </button>
                ))}
              </div>

              <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm overflow-y-auto" style={{ maxHeight: "330px" }}>
                {(activeRegion === "All" || activeRegion === "North") && (
                  <div className="mb-4">
                    <h6 className="text-[#FE7A27] font-mono text-xs uppercase font-bold mb-2">North Region</h6>
                    <ul className="list-unstyled space-y-1.5 text-sm text-slate-700">
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>Roorkee Institute of Technology - Roorkee, UK</li>
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>Chandigarh University - Mohali, PB</li>
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>JECRC University - Jaipur, RJ</li>
                    </ul>
                  </div>
                )}

                {(activeRegion === "All" || activeRegion === "West") && (
                  <div className="mb-4">
                    <h6 className="text-[#FE7A27] font-mono text-xs uppercase font-bold mb-2">West Region</h6>
                    <ul className="list-unstyled space-y-1.5 text-sm text-slate-700">
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>MET Institute of PGDM - Mumbai, MH</li>
                    </ul>
                  </div>
                )}

                {(activeRegion === "All" || activeRegion === "South") && (
                  <div>
                    <h6 className="text-[#FE7A27] font-mono text-xs uppercase font-bold mb-2">South Region</h6>
                    <ul className="list-unstyled space-y-1.5 text-sm text-slate-700">
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>Sri Eshwar College of Engineering - Coimbatore, TN</li>
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>SRM Valliammai Engineering College - Chengalpattu, TN</li>
                      <li><span className="w-2 h-2 rounded-full bg-[#FE7A27] d-inline-block me-2"></span>Chennai Institute of Technology - Chennai, TN</li>
                      <li><span className="w-2 h-2 rounded-full bg-[#0284C7] d-inline-block me-2"></span>Adi Shankara Institute of Engg - Kalady, KL</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. CAMPUS TESTIMONIALS
         ========================================================= */}
      <section className="py-20 bg-white">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="featured-section-badge mb-3">WHAT PARTNER COLLEGES SAY</span>
            <h2 className="display-4 font-extrabold text-[#0F172A] mt-3" style={{ fontFamily: "var(--font-poppins)" }}>
              Real Campuses. <span className="text-gradient-orange">Real Impact.</span>
            </h2>
          </div>

          <div className="row g-4 mt-3">
            {testimonials.map((test) => (
              <div key={test.id} className="col-md-6">
                <article className="dynamic-light-card p-6 p-md-8 h-100 d-flex flex-column justify-content-between">
                  <p className="text-slate-700 italic mb-6 leading-relaxed text-base">"{test.quote}"</p>
                  
                  <div className="d-flex align-items-center gap-3 pt-4 border-t border-slate-200">
                    <div className="w-12 h-12 rounded-circle bg-orange-100 text-[#FE7A27] font-bold border border-orange-200 d-flex align-items-center justify-content-center text-lg shadow-xs">
                      {test.initials}
                    </div>
                    <div>
                      <h6 className="font-bold text-[#0F172A] mb-0">{test.author}</h6>
                      <p className="text-slate-500 text-xs mb-0">{test.role}</p>
                      <p className="text-[#FE7A27] text-xs font-mono mb-0 font-bold">{test.location}</p>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. MOU PARTNERSHIP FORM
         ========================================================= */}
      <section id="college-partnership" className="py-20 bg-[#F8FAFC]">
        <div className="container">
          <div className="row gy-5 items-center">
            <div className="col-lg-6">
              <span className="featured-section-badge mb-3">MOU PARTNERSHIP</span>
              <h2 className="display-4 font-extrabold text-[#0F172A] mt-3 mb-4" style={{ fontFamily: "var(--font-poppins)" }}>
                Bring Launch Lab to Your Campus Officially
              </h2>
              <p className="text-slate-600 mb-4 text-base md:text-lg">
                Partner with Flyhii to provide certified training tracks, computational resources, and direct placement pipelines for your students. Fill out our partner request form, and our coordinator will connect with your management.
              </p>
              
              <div className="d-flex flex-column gap-2 text-slate-700 font-mono text-sm">
                <p className="mb-0"><i className="bi bi-envelope-fill text-[#FE7A27] me-2"></i> launchlab@flyhii.com</p>
                <p className="mb-0"><i className="bi bi-envelope-fill text-[#FE7A27] me-2"></i> aravind.bontha@flyhii.com</p>
              </div>
            </div>

            <div className="col-lg-5 offset-lg-1">
              <div className="p-6 p-md-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
                {submitted ? (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 bg-emerald-100 border border-emerald-300 text-[#059669] rounded-circle d-flex align-items-center justify-content-center mx-auto mb-4">
                      <i className="bi bi-check2-circle fs-2"></i>
                    </div>
                    <h4 className="font-bold text-[#0F172A] mb-2">Request Submitted!</h4>
                    <p className="text-slate-600 text-sm">Thank you for registering. Our Flyhii team will verify your email and send the draft MoU within 24 business hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit}>
                    <h4 className="font-bold text-[#0F172A] mb-4" style={{ fontFamily: "var(--font-poppins)" }}>Register Your Interest</h4>
                    
                    <div className="mb-3">
                      <label className="form-label text-xs font-bold text-slate-700 uppercase tracking-wider">Institution Name</label>
                      <input 
                        type="text" 
                        name="college" 
                        value={formData.college}
                        onChange={handleInputChange}
                        className="form-control bg-[#F8FAFC] border-slate-200 text-[#0F172A] rounded-xl p-3" 
                        placeholder="e.g. Roorkee Institute of Tech" 
                        required 
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-xs font-bold text-slate-700 uppercase tracking-wider">Contact Person Name</label>
                      <input 
                        type="text" 
                        name="name" 
                        value={formData.name}
                        onChange={handleInputChange}
                        className="form-control bg-[#F8FAFC] border-slate-200 text-[#0F172A] rounded-xl p-3" 
                        placeholder="e.g. Dr. Amit Sharma" 
                        required 
                      />
                    </div>

                    <div className="mb-3">
                      <label className="form-label text-xs font-bold text-slate-700 uppercase tracking-wider">Official Email Address</label>
                      <input 
                        type="email" 
                        name="email" 
                        value={formData.email}
                        onChange={handleInputChange}
                        className="form-control bg-[#F8FAFC] border-slate-200 text-[#0F172A] rounded-xl p-3" 
                        placeholder="e.g. dean@ritroorkee.ac.in" 
                        required 
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-xs font-bold text-slate-700 uppercase tracking-wider">Phone / WhatsApp Number</label>
                      <input 
                        type="tel" 
                        name="phone" 
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="form-control bg-[#F8FAFC] border-slate-200 text-[#0F172A] rounded-xl p-3" 
                        placeholder="e.g. +91 99887 76655" 
                      />
                    </div>

                    <button disabled={isSubmitting} type="submit" className="btn btn-primary w-100 py-3.5 font-bold rounded-xl shadow-md hover:scale-[1.02] transition-transform" style={{ background: "#FE7A27", borderColor: "#FE7A27", opacity: isSubmitting ? 0.7 : 1 }}>
                      {isSubmitting ? "Submitting..." : <><>Submit Partner Request</> <i className="bi bi-chevron-right ms-1"></i></>}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
