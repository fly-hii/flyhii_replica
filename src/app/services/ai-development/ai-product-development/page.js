"use client";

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
          subject: "Service Quote Request - AI development | Flyhii Solutions Private Limited",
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
      <div className="page-title" data-aos="fade-down">
      <div className="breadcrumbs">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item"><a href="/"><i className="bi bi-house"></i> Home</a></li>
            <li className="breadcrumb-item"><a href="../ai-development/ai-product-development">Services</a></li>
            <li className="breadcrumb-item active current">AI Developments for Websites</li>
          </ol>
        </nav>
      </div>
      <div className="title-wrapper text-center mt-3">
        <h1 className="animate-fadeup">AI Developments for Websites</h1>
        <p className="opacity-90">Transform your website into an intelligent, user-centric digital experience powered by AI
          and ML.</p>
      </div>
    </div>

    
    <section className="service-intro section"
      style={{ "padding": "4rem 0", "borderBottom": "1px solid rgba(255,122,0,0.10)", "background": "var(--flyhii-dark)" }}>
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center gy-4">
          <div className="col-lg-7" data-aos="fade-right">
            <h2 className="text-gradient-orange mb-3">Overview</h2>
            <p className="lead opacity-90">Flyhii Solutions integrates Artificial Intelligence and Machine Learning into web
              platforms to deliver personalized interactions, predictive content, and automated operations enhancing
              engagement and driving business growth.</p>
          </div>
          <div className="col-lg-5 text-center" data-aos="fade-left">
            <img src="/assets/img/AI.jpg" alt="AI Web Development"
              className="img-fluid rounded shadow-lg hover-scale" style={{ "maxWidth": "350px" }} />
          </div>
        </div>
      </div>
    </section>

    
    <section className="section flyhii-dark-section py-5" data-aos="fade-up">
      <div className="container">
        <div className="section-header text-center mb-5">
          <h2 className="text-gradient-orange fw-bold">Our Core Capabilities</h2>
          <p className="lead text-light opacity-85">
            We specialize in optimizing infrastructure and enhancing delivery through next-generation Cloud & DevOps
            practices.
          </p>
        </div>

        
        <div className="row gy-4">
          
          <div className="col-md-6" data-aos="fade-right" data-aos-delay="50">
            <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-cpu flex-shrink-0 feature-icon"></i>
              <div>
                <h5 className="text-white fw-semibold mb-2">AI-Powered Web Personalization</h5>
                <p className="text-light opacity-85 mb-0">
                  Deliver unique experiences for every visitor with real-time personalization powered by AI analytics
                  and behavior modeling.
                  <a href="Web-Personalization" className="service-link">
                    <span> Learn More</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>

          
          <div className="col-md-6" data-aos="fade-left" data-aos-delay="100">
            <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-cloud-upload flex-shrink-0 feature-icon"></i>
              <div>
                <h5 className="text-white fw-semibold mb-2">AI Chatbots & Virtual Assistants</h5>
                <p className="text-light opacity-85 mb-0">
                   Enhance engagement and support with multilingual, conversational chatbots built on NLP and generative AI frameworks.
                  <a href="Chatbots-Virtual-Assistants" className="service-link">
                    <span> Learn More</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>

          
          <div className="col-md-6" data-aos="fade-right" data-aos-delay="200">
            <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-gear-wide-connected flex-shrink-0 feature-icon"></i>
              <div>
                <h5 className="text-white fw-semibold mb-2">Predictive Analytics & Insights</h5>
                <p className="text-light opacity-85 mb-0">
                 Understand visitor behavior, predict trends, and make smarter business decisions with AI-driven data insights.
                  <a href="Predictive-Analytics-Insights" className="service-link">
                    <span> Learn More</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>

          
          <div className="col-md-6" data-aos="fade-left" data-aos-delay="300">
            <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-code-square flex-shrink-0 feature-icon"></i>
              <div>
                <h5 className="text-white fw-semibold mb-2"> Intelligent Content Automation</h5>
                <p className="text-light opacity-85 mb-0">
                   Automate content creation, SEO optimization, and A/B testing using AI tools that generate and optimize content dynamically.
                  <a href="Intelligent-Content-Automation" className="service-link">
                    <span> Learn More</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        
        <div className="row justify-content-center pt-3 pb-3" data-aos="fade-up" data-aos-delay="400">
          <div className="col-md-6">
            <div className="feature-item d-flex align-items-start bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-graph-up-arrow flex-shrink-0 feature-icon"></i>
              <div>
                <h5 className="text-white fw-semibold mb-2"> AI-Based UX & Accessibility Enhancements</h5>
                <p className="text-light opacity-85 mb-0">
                   Improve navigation, accessibility, and inclusivity with AI features like voice commands, visual search, and smart recommendations.
                  <a href="UX-Accessibility-Enhancements" className="service-link">
                    <span> Learn More</span>
                    <i className="bi bi-arrow-right"></i>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        /* ✨ Clean Orange Icons (No Background) */
        .feature-icon {
          font-size: 2rem;
          color: #ff7a00;
          margin-right: 14px;
        }

        .service-link {
          color: #ff7a00;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .service-link:hover {
          color: #fff;
        }

        .bg-glass-dark {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          transition: all 0.4s ease;
          padding: 1.8rem;
          /* extra inner padding */
        }

        .bg-glass-dark:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 122, 0, 0.3);
          box-shadow: 0 0 18px rgba(255, 122, 0, 0.25);
        }
      `}</style>
    </section>



    
    <section className="section flyhii-dark-section py-5" data-aos="fade-up">
      <div className="container">
        <div className="section-header text-center mb-5">
          <h2 className="text-gradient-orange fw-bold">Key Offerings</h2>
          <p className="lead text-light opacity-85">Delivering smart, automated, and adaptive website experiences with the
            power of AI.</p>
        </div>

        <div className="row gy-4">
          <div className="col-md-6">
            <div className="feature-item bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-stars feature-icon"></i>
              <h5 className="text-white fw-semibold mb-2">AI-driven Website Personalization</h5>
              <p className="text-light opacity-85">Deliver dynamic content and layouts personalized for each visitor based
                on behavior and preferences.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="feature-item bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-chat-dots feature-icon"></i>
              <h5 className="text-white fw-semibold mb-2">Smart Chatbots & Assistants</h5>
              <p className="text-light opacity-85">Conversational AI chatbots that provide 24/7 multilingual customer
                support and capture leads intelligently.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="feature-item bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-graph-up feature-icon"></i>
              <h5 className="text-white fw-semibold mb-2">Predictive Analytics</h5>
              <p className="text-light opacity-85">Forecast user behavior, track engagement, and optimize conversion with
                predictive AI insights.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="feature-item bg-glass-dark rounded-4 p-4 h-100">
              <i className="bi bi-mic feature-icon"></i>
              <h5 className="text-white fw-semibold mb-2">Voice & Accessibility Tools</h5>
              <p className="text-light opacity-85">Enable hands-free, voice-based website navigation and inclusive
                accessibility features powered by NLP.</p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .feature-icon {
          font-size: 2rem;
          color: #ff7a00;
          margin-bottom: 12px;
        }

        .bg-glass-dark {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          transition: all 0.4s ease;
        }

        .bg-glass-dark:hover {
          transform: translateY(-4px);
          border-color: rgba(255, 122, 0, 0.3);
          box-shadow: 0 0 18px rgba(255, 122, 0, 0.25);
        }
      `}</style>
    </section>

    
    <section className="section py-5" style={{ "background": "var(--flyhii-dark)" }}>
  <div className="container text-center" data-aos="fade-up">
    <h2 className="text-gradient-orange mb-4">Tools & Technologies</h2>
    <p className="text-light opacity-85 mb-4">
      Technologies that empower intelligent, scalable, and modern AI-driven applications.
    </p>
    <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
      <span className="badge-tech">OpenAI GPT</span>
      <span className="badge-tech">TensorFlow</span>
      <span className="badge-tech">PyTorch</span>
      <span className="badge-tech">Amazon Bedrock</span>
      <span className="badge-tech">Google Cloud AI</span>
      <span className="badge-tech">Dialogflow</span>
      <span className="badge-tech">Azure Cognitive Services</span>
      <span className="badge-tech">LangChain</span>
    </div>
  </div>
</section>

<style>{`
  .badge-tech {
    color: #fff;
    background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
    padding: 0.6rem 1.2rem;
    border-radius: 9999px;
    font-weight: 500;
    letter-spacing: 0.02em;
    box-shadow: 0 4px 12px rgba(255, 140, 40, 0.15);
    transition: transform 0.2s, box-shadow 0.2s;
  }

  .badge-tech:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 6px 18px rgba(255, 140, 40, 0.25);
  }
`}</style>


 
<section className="section flyhii-dark-section py-5" data-aos="fade-up">
  <div className="container">
    <div className="section-header text-center mb-5">
      <h2 className="text-gradient-orange fw-bold">Use Cases</h2>
      <p className="text-light opacity-85">Powerful real-world scenarios driven by Flyhii’s AI capabilities.</p>
    </div>

    <div className="row gy-4 text-light opacity-90">
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          Personalized landing pages that adapt to each visitor’s preferences
        </div>
      </div>
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          AI chatbots that provide 24/7 support and capture leads
        </div>
      </div>
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          Smart product or content recommendations based on browsing behavior
        </div>
      </div>
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          Voice-based navigation and multilingual assistance
        </div>
      </div>
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          AI-generated blogs, product descriptions, and marketing copy
        </div>
      </div>
      <div className="col-md-6">
        <div className="usecase-item">
          <span className="dot"></span>
          Predictive user analytics for conversion optimization
        </div>
      </div>
    </div>
  </div>
</section>


<section className="section py-5" style={{ "background": "var(--flyhii-dark)" }}>
  <div className="container text-center" data-aos="fade-up">
    <h2 className="text-gradient-orange mb-4">Why Choose Flyhii</h2>

    <div className="why-box mx-auto mt-4 text-light opacity-90 text-start">
      <p><i className="bi bi-lightning-charge-fill icon-orange"></i> Expertise in integrating AI with React & Next.js</p>
      <p><i className="bi bi-diagram-3-fill icon-orange"></i> End-to-end AI model and API integration</p>
      <p><i className="bi bi-globe2 icon-orange"></i> Scalable, intelligent websites for global clients</p>
      <p><i className="bi bi-cloud-arrow-up-fill icon-orange"></i> Seamless connectivity with OpenAI, AWS, and Google AI services</p>
      <p><i className="bi bi-speedometer2 icon-orange"></i> Focused on UX, speed, and data-driven performance</p>
    </div>
  </div>
</section>

<style>{`
  /* --- USE CASES --- */
  .usecase-item {
    background: rgba(255, 255, 255, 0.03);
    padding: 1rem 1.5rem;
    border-radius: 0.75rem;
    transition: all 0.25s ease;
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }

  .usecase-item:hover {
    background: rgba(255, 122, 0, 0.08);
    transform: translateY(-3px);
    box-shadow: 0 4px 16px rgba(255, 140, 40, 0.1);
  }

  .usecase-item .dot {
    width: 10px;
    height: 10px;
    background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* --- WHY CHOOSE FLYHII --- */
  .why-box {
    background: rgba(255, 255, 255, 0.03);
    border-radius: 1rem;
    padding: 2rem 2rem;
    max-width: 700px;
    box-shadow: 0 4px 16px rgba(255, 140, 40, 0.1);
  }

  .why-box p {
    margin-bottom: 1rem;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }

  .icon-orange {
    color: #ff7a00;
    font-size: 1.3rem;
    flex-shrink: 0;
  }
`}</style>



<section className="section flyhii-dark-section py-5" data-aos="fade-up">
  <div className="container text-center">
    <h2 className="text-gradient-orange fw-bold mb-4">Business Value</h2>
    <p className="lead text-light opacity-85 mb-5">
      Empower your website to think, learn, and engage like a human.
    </p>
    <div className="row justify-content-center text-light opacity-90 g-4">
      <div className="col-md-3 col-6">
        <div className="value-card">3x Improved Customer Retention</div>
      </div>
      <div className="col-md-3 col-6">
        <div className="value-card">40% Higher Conversion Rates</div>
      </div>
      <div className="col-md-3 col-6">
        <div className="value-card">24/7 Intelligent Customer Assistance</div>
      </div>
      <div className="col-md-3 col-6">
        <div className="value-card">Real-time Business Insights</div>
      </div>
    </div>
  </div>
</section>

<style>{`
  /* --- USE CASES --- */
  .usecase-item {
    background: rgba(255, 255, 255, 0.03);
    border-left: 3px solid #ff7a00;
    padding: 1rem 1.5rem;
    border-radius: 0.75rem;
    transition: all 0.25s ease;
  }

  .usecase-item:hover {
    background: rgba(255, 122, 0, 0.08);
    transform: translateY(-3px);
    box-shadow: 0 4px 16px rgba(255, 140, 40, 0.1);
  }

  /* --- WHY CHOOSE FLYHII --- */
  .why-box {
    background: rgba(255, 255, 255, 0.03);
    border-radius: 1rem;
    padding: 2rem 1rem;
    max-width: 700px;
    box-shadow: 0 4px 16px rgba(255, 140, 40, 0.1);
  }

  .why-box p {
    margin-bottom: 0.8rem;
    font-weight: 500;
    letter-spacing: 0.02em;
  }

  /* --- BUSINESS VALUE --- */
  .value-card {
    background: linear-gradient(90deg, #ff8a1a 0%, #ff7a00 100%);
    border-radius: 9999px;
    padding: 1rem 1rem;
    font-weight: 600;
    color: #fff;
    box-shadow: 0 4px 12px rgba(255, 140, 40, 0.15);
    transition: all 0.25s ease;
  }

  .value-card:hover {
    transform: translateY(-3px) scale(1.03);
    box-shadow: 0 6px 20px rgba(255, 140, 40, 0.25);
  }
`}</style>



    
    <section className="section flyhii-dark-section py-5" data-aos="fade-up">
      <div className="container text-center">
        <div className="section-header mb-5">
          <h2 className="text-gradient-orange fw-bold">What Our Clients Say</h2>
          <p className="lead text-light opacity-90">
            We take pride in transforming businesses with advanced artificial intelligence development and cutting-edge automation excellence.
          </p>
        </div>

        <div className="service-testimonial mx-auto" style={{ "maxWidth": "700px" }}>
          <div className="testimonial-content p-4 rounded-4 shadow-lg position-relative"
            style={{ "background": "rgba(255, 255, 255, 0.04)", "border": "1px solid rgba(255, 122, 0, 0.2)" }}>
            <p className="fst-italic text-light opacity-90 mb-4">
              "Flyhii engineered our AI systems flawlessly, reducing our development cycle and accelerating real-time inference performance".
            </p>

            <div className="testimonial-author d-flex align-items-center justify-content-center gap-3">
              <img src="/assets/img/person/varun.png" alt="Varun Kumar Sunkara"
                className="author-image rounded-circle border border-2 border-orange"
                style={{ "width": "70px", "height": "70px", "objectFit": "cover" }} />
              <div className="author-info text-start">
                <h5 className="text-white mb-1">Varun Kumar Sunkara</h5>
                <span className="text-light opacity-80 small">Project Manager</span>
              </div>
            </div>
          </div>
        </div>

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

          .btn-orange-theme:hover,
          .btn-orange-theme:focus {
            background: linear-gradient(90deg, #ff7a00 0%, #ff8a1a 100%);
            box-shadow: 0 8px 24px rgba(255, 140, 40, 0.25);
            color: #fff;
            transform: translateY(-2px) scale(1.04);
            text-decoration: none;
          }

          .btn-orange-theme .bi {
            margin-left: 0.5em;
            font-size: 1.2em;
            vertical-align: middle;
          }
        `}</style>
        <a href="#" onClick={showCalendar} className="btn btn-orange-theme mt-4">
          Contact Us for AI development Services
          <i className="bi bi-gear-wide-connected"></i>
        </a></div>
    </section>
    </>
  );
}
