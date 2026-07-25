"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const aboutNames = {
  "leadership-team": "Our Leadership Team",
  "tech-talent": "Our Tech Talent",
  "press-releases": "Press & News Releases",
  "contact-us": "Contact Us",
  "faqs": "Frequently Asked Questions (FAQs)",
  "awards": "Awards & Recognition",
  "certifications": "Company Certifications",
  "working-here": "Working at Flyhii",
  "job-opportunities": "Job Opportunities",
  "referrals": "Talent Referrals Program",
  "circles": "Our Circles Program",
  "culture": "Our Company Culture",
  "our-story": "Our Journey & Story"
};

export default function AboutPage() {
  const params = useParams();
  const slug = params.slug || "";
  
  // Format slug to human readable title
  const rawName = aboutNames[slug] || slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const aboutTitle = rawName;

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  return (
    <div className="about-detail-page py-32 bg-white min-h-screen">
      <div className="container max-w-4xl mx-auto px-4 mt-8">
        
        {/* Breadcrumbs */}
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500 font-medium">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <span>/</span>
          <span className="text-gray-400">About</span>
          <span>/</span>
          <span className="text-blue-600 font-semibold">{aboutTitle}</span>
        </div>

        {/* Content Section */}
        <div className="bg-[#F5F5F7] rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm relative overflow-hidden mb-12">
          
          {/* Subtle Decorative Background Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-65 pointer-events-none"></div>

          <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            Corporate Profile & Insights
          </span>

          <h1 className="text-3xl md:text-5xl font-extrabold text-[#1E1B18] tracking-tight mb-6 leading-tight">
            Discover <span className="text-[#FE7A27]">{aboutTitle}</span> at Flyhii Solutions.
          </h1>

          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Learn more about our organizational structure, values, and company initiatives. We build high-performing digital ecosystems and connect leading enterprises with the best tech talent globally. Discover how {aboutTitle} shapes our mission to deliver software excellence.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h5 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <i className="bi bi-award text-blue-600"></i> Excellence First
              </h5>
              <p className="text-sm text-gray-500">We hold ourselves to the highest standards of operational, engineering, and digital delivery excellence.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100">
              <h5 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                <i className="bi bi-people-fill text-blue-600"></i> Human-Centric Culture
              </h5>
              <p className="text-sm text-gray-500">We nurture a collaborative, inclusive, and forward-looking remote environment for top creators.</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h6 className="font-bold text-gray-900 mb-1">Want to connect with us?</h6>
              <p className="text-sm text-gray-500">Reach out to our leadership or booking team for inquiries.</p>
            </div>
            <a href="#" onClick={showCalendar} className="btn-orange-theme shadow-none whitespace-nowrap">
              Schedule a Call
            </a>
          </div>

        </div>

        {/* Back Button */}
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-[#FE7A27] font-bold hover:underline">
            &larr; Back to Flyhii Home
          </Link>
        </div>

      </div>
    </div>
  );
}
