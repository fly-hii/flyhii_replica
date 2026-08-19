"use client";
import KickOffSection from "@/components/KickOffSection";


import { useState } from "react";
import Link from "next/link";

export default function ServicePage() {
  const [quoteData, setQuoteData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [quoteStatus, setQuoteStatus] = useState({
    loading: false,
    error: "",
    success: false,
  });

  const handleQuoteChange = (e) => {
    const { name, value } = e.target;
    setQuoteData((prev) => ({ ...prev, [name]: value }));
  };

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    setQuoteStatus({ loading: true, error: "", success: false });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...quoteData,
          subject: "Service Quote Request - AI-Powered Intelligence & Automation  | Flyhii Solutions Private Limited",
          message: `Phone: ${quoteData.phone}\n\nRequirements:\n${quoteData.message}`,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setQuoteStatus({ loading: false, error: "", success: true });
        setQuoteData({ name: "", email: "", phone: "", message: "" });
      } else {
        setQuoteStatus({
          loading: false,
          error: result.error || "Failed to submit quote request. Please try again.",
          success: false,
        });
      }
    } catch (err) {
      console.error(err);
      setQuoteStatus({
        loading: false,
        error: "Server connection failed. Please try again later.",
        success: false,
      });
    }
  };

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
      <div className="page-title text-center" data-aos="fade-up">
    <div className="breadcrumbs mb-3">
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb justify-content-center">
          <li className="breadcrumb-item"><a href="/"><i className="bi bi-house-door"></i> Home</a></li>
          <li className="breadcrumb-item"><a href="/#services">Services</a></li>
          <li className="breadcrumb-item"><a href="../cloud-devops/cloud-devops">Cloud & Devops</a></li>
          <li className="breadcrumb-item active">AI-Powered Intelligence & Automation (AWS)</li>
        </ol>
      </nav>
    </div>
    <div className="title-wrapper">
      <h1 className="fw-bold text-gradient-orange mb-3">AI-Powered Intelligence & Automation (AWS)</h1>
      <p className="lead text-secondary opacity-90 mx-auto" style={{ "maxWidth": "800px" }}>
        Unlock the power of Artificial Intelligence and Machine Learning with AWS. Flyhii Solutions helps businesses leverage Amazon Bedrock, SageMaker, and other AI services to automate decision-making, enhance customer experiences, and uncover valuable insights from data.
      </p>
    </div>
  </div>

  
  <section className="section bg-light py-5" id="ai-automation">

    <div className="container">

      
      <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="100">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className=" fw-bold text-gradient-orange mb-3">
            Overview
          </h4>
          <p className="text-secondary">
            Flyhii Solutions empowers businesses to harness the potential of AWS AI services like Bedrock and SageMaker. From intelligent automation to data-driven insights, we help enterprises transform operations and deliver next-gen customer experiences through AI-powered solutions.
          </p>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/ca1-removebg-preview.png" alt="AI Overview" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

<div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
  <div className="col-lg-6 mb-4 mb-lg-0">
    <h4 className="fw-bold text-gradient-orange mb-3">Key Offerings</h4>
    <ul className="features-list text-secondary">
      <li>Generative AI development using Amazon Bedrock and foundation models</li>
      <li>ML model training, tuning, and deployment with Amazon SageMaker</li>
      <li>Intelligent image and video analytics using Amazon Rekognition</li>
      <li>Conversational bots and NLP using Amazon Lex, Comprehend, and Polly</li>
      <li>Predictive analytics and recommendation systems using Amazon Forecast & Personalize</li>
    </ul>
  </div>
  <div className="col-lg-6 text-center">
    <img src="/assets/img/services/ca2.jpeg" alt="AI Key Offerings" className="img-fluid rounded shadow-lg" />
  </div>
</div>

      
      <div className="row align-items-center mb-5" data-aos="fade-right" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className=" fw-bold text-gradient-orange mb-3"> Tools & Technologies</h4>
          <p className="text-secondary">
            We leverage a full suite of AWS AI/ML tools to design, train, deploy, and scale your intelligent systems efficiently.
          </p>
         <div className="text-secondary opacity-85">
  <strong>Technologies:</strong>
  <ul className="mt-2 mb-0">
    <li>AWS Bedrock</li>
    <li>SageMaker</li>
    <li>Rekognition</li>
    <li>Comprehend</li>
    <li>Lex</li>
    <li>Polly</li>
    <li>Forecast</li>
    <li>Textract</li>
    <li>Kendra</li>
  </ul>
</div>

        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/ca3-removebg-preview.png" alt="AI Tools & Technologies" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="row align-items-center flex-lg-row-reverse mb-5" data-aos="fade-left" data-aos-delay="150">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h4 className="fw-bold text-gradient-orange mb-3"> Use Cases</h4>
          <ul className="text-secondary list-unstyled">
            <li><i className="bi bi-chat-dots-fill text-orange me-2"></i> AI chatbots for 24/7 customer engagement</li>
            <li><i className="bi bi-file-earmark-text-fill text-orange me-2"></i> Automated document processing and data extraction</li>
            <li><i className="bi bi-bar-chart-fill text-orange me-2"></i> Predictive insights for sales, inventory, and operations</li>
            <li><i className="bi bi-person-check-fill text-orange me-2"></i> Personalized recommendations and marketing automation</li>
          </ul>
        </div>
        <div className="col-lg-6 text-center">
          <img src="/assets/img/services/ca4-removebg-preview.png" alt="AI Use Cases" className="img-fluid rounded shadow-lg" />
        </div>
      </div>

      
      <div className="why-flyhii text-center mt-5" data-aos="fade-up" data-aos-delay="200">
        <h4 className="text-gradient-orange mb-4"><i className="bi bi-stars"></i> Why Choose Flyhii</h4>
        <div className="row gy-4">
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="100">
            <i className="bi bi-cpu-fill fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Expertise in Generative AI & AWS AI Stack</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="150">
            <i className="bi bi-graph-up fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Proven Automation Success Stories</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="200">
            <i className="bi bi-diagram-3-fill fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">End-to-End AI Lifecycle Management</h6>
          </div>
          <div className="col-md-3" data-aos="zoom-in" data-aos-delay="250">
            <i className="bi bi-lightbulb-fill fs-1 text-orange mb-3"></i>
            <h6 className="text-secondary fw-semibold">Tailored AI Strategy for Business Needs</h6>
          </div>
        </div>
      </div>

      
      <div className="business-value text-center mt-5" data-aos="fade-up" data-aos-delay="250">
        <h4 className="text-gradient-orange mb-3"><i className="bi bi-rocket-takeoff-fill"></i> Business Value</h4>
        <p className="text-secondary opacity-90 mx-auto" style={{ "maxWidth": "700px" }}>
          Accelerate innovation, improve operational efficiency, and drive smarter decisions through AI-powered automation designed to scale with your enterprise.
        </p>

        <style>{`
          .btn-orange-theme {
            background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
            color: #fff;
            border: none;
            border-radius: 9999px;
            font-weight: 600;
            padding: 0.75rem 2rem;
            box-shadow: 0 4px 16px rgba(255, 140, 40, 0.15);
            transition: background 0.2s, box-shadow 0.2s, transform 0.2s;
            letter-spacing: 0.02em;
          }
          .btn-orange-theme:hover, .btn-orange-theme:focus {
            background: linear-gradient(90deg, #ff7a00 0%, #ff8a1a 100%);
            box-shadow: 0 8px 24px rgba(255, 140, 40, 0.25);
            transform: translateY(-2px) scale(1.04);
            color: #fff;
            text-decoration: none;
          }
          .btn-orange-theme .bi {
            margin-left: 0.5em;
            font-size: 1.2em;
            vertical-align: middle;
          }
        `}</style>

        <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
          Get a Free AI Consultation
          <i className="bi bi-chat-square-dots-fill"></i>
        </a>

      </div>

    </div>
  </section>
    
      <KickOffSection title="Kick off your project in 2-4 weeks." />
</>
  );
}
