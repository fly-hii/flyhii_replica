"use client";

import { useParams } from "next/navigation";
import Link from "next/link";

const industryNames = {
  "agriculture": "Agriculture & AgTech",
  "banking": "Banking",
  "finance": "Finance & FinTech",
  "insurance": "Insurance & InsurTech",
  "real-estate": "Real Estate",
  "telecom": "Telecommunications",
  "automotive": "Automotive & Mobility",
  "construction": "Construction & PropTech",
  "startups": "Startups & Scaleups",
  "martech": "Martech & AdTech",
  "retail": "Retail & E-Commerce",
  "logistics": "Transportation & Logistics",
  "aviation": "Aviation & Aerospace",
  "entertainment": "Entertainment & Media",
  "healthcare": "Healthcare & Life Sciences",
  "oil-and-gas": "Oil & Gas",
  "supply-chain": "Supply Chain & Logistics",
  "travel": "Travel & Hospitality",
  "all": "All Supported Industries"
};

const technologies = [
  { slug: "dot-net", name: ".NET" },
  { slug: "aws", name: "AWS" },
  { slug: "django", name: "Django" },
  { slug: "java", name: "Java" },
  { slug: "machine-learning", name: "Machine Learning" },
  { slug: "php", name: "PHP" },
  { slug: "react", name: "React" },
  { slug: "typescript", name: "TypeScript" },
  { slug: "ai", name: "AI" },
  { slug: "c-sharp", name: "C#" },
  { slug: "golang", name: "Golang" },
  { slug: "javascript", name: "JavaScript" },
  { slug: "azure", name: "Microsoft Azure" },
  { slug: "power-bi", name: "Power BI" },
  { slug: "ruby", name: "Ruby" },
  { slug: "vue-js", name: "Vue.js" },
  { slug: "angular", name: "Angular" },
  { slug: "c-plus-plus", name: "C++" },
  { slug: "google-cloud", name: "Google Cloud" },
  { slug: "kotlin", name: "Kotlin" },
  { slug: "node-js", name: "Node.js" },
  { slug: "python", name: "Python" },
  { slug: "salesforce", name: "Salesforce" },
  { slug: "xamarin", name: "Xamarin" }
];

const industries = [
  { slug: "agriculture", name: "Agriculture" },
  { slug: "banking", name: "Banking" },
  { slug: "finance", name: "Finance" },
  { slug: "insurance", name: "Insurance" },
  { slug: "real-estate", name: "Real Estate" },
  { slug: "telecom", name: "Telecommunications" },
  { slug: "automotive", name: "Automotive" },
  { slug: "construction", name: "Construction" },
  { slug: "startups", name: "Startups" },
  { slug: "martech", name: "Martech" },
  { slug: "retail", name: "Retail" },
  { slug: "logistics", name: "Logistics" },
  { slug: "aviation", name: "Aviation" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "healthcare", name: "Healthcare" },
  { slug: "oil-and-gas", name: "Oil & Gas" },
  { slug: "supply-chain", name: "Supply Chain" },
  { slug: "travel", name: "Travel" }
];

export default function IndustryPage() {
  const params = useParams();
  const slug = params.slug || "";
  
  const rawName = industryNames[slug] || slug.split("-").map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
  const industryTitle = rawName;

  const showCalendar = (e) => {
    e.preventDefault();
    const url = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3GEDCwwu04fEVVL3JLwv3t3kFQ0WkuqKXFa4Qsa7PRknd7iMHZsodXgRfUyy5XoZIPV1kOlGv2?gv=true";
    window.open(url, "calendarWindow", "width=700,height=700,top=100,left=100");
  };

  return (
    <div className="industry-detail-page py-32 bg-white min-h-screen">
      <div className="container max-w-7xl mx-auto px-4 mt-8">
        
        {/* Breadcrumbs */}
        <div className="mb-8 flex items-center gap-2 text-sm text-gray-500 font-medium">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <span>/</span>
          <span className="text-gray-400">Industries</span>
          <span>/</span>
          <span className="text-blue-600 font-semibold">{industryTitle}</span>
        </div>

        {/* Split Layout Container */}
        <div className="flex flex-col lg:flex-row gap-10">
          
          {/* Main Content Area (65% width) */}
          <div className="w-full lg:w-[65%]">
            <div className="bg-[#F5F5F7] rounded-3xl p-8 md:p-12 border border-gray-100 shadow-sm relative overflow-hidden mb-6">
              
              <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-65 pointer-events-none"></div>

              <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                Industry Specialized Solutions
              </span>

              <h1 className="text-3xl md:text-5xl font-extrabold text-[#1E1B18] tracking-tight mb-6 leading-tight">
                Accelerating Digital Transformation in <span className="text-[#FE7A27]">{industryTitle}</span>.
              </h1>

              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Access timezone-aligned engineering talent specialized in the unique compliance, architectural, and user experience requirements of the {industryTitle} sector. From legacy system modernization to cloud-native platforms, we provide vetted developers who understand your domain.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                  <h5 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <i className="bi bi-gear-fill text-blue-600"></i> Domain Expertise
                  </h5>
                  <p className="text-sm text-gray-500">Our engineers are selected based on practical experience building secure, regulatory-compliant systems in your industry.</p>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-gray-100">
                  <h5 className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                    <i className="bi bi-speedometer2 text-blue-600"></i> Scalable Delivery
                  </h5>
                  <p className="text-sm text-gray-500">Accelerate your time-to-market with flexible, vetted nearshore teams tailored to your project scope.</p>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <h6 className="font-bold text-gray-900 mb-1">Ready to scale in {industryTitle}?</h6>
                  <p className="text-sm text-gray-500">Schedule a scoping call with our domain experts today.</p>
                </div>
                <a href="#" onClick={showCalendar} className="btn-orange-theme shadow-none whitespace-nowrap">
                  Schedule a Call
                </a>
              </div>

            </div>
          </div>

          {/* Sidebar Navigation Area (35% width) */}
          <div className="w-full lg:w-[35%] bg-[#F5F5F7] p-8 rounded-3xl border border-gray-100 self-start">
            <h4 className="font-extrabold text-lg text-gray-900 mb-6 pb-2 border-b border-gray-200">
              Browse Vetted Expertise
            </h4>

            {/* Technologies Grid */}
            <div className="mb-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400 block mb-3">Technologies</span>
              <div className="grid grid-cols-2 gap-2">
                {technologies.map(t => (
                  <Link 
                    key={t.slug} 
                    href={`/more/technologies/${t.slug}`}
                    className="text-xs p-2 rounded-xl transition duration-200 bg-white hover:bg-gray-100 text-gray-700 border border-gray-50"
                  >
                    {t.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Industries Grid */}
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400 block mb-3">Industries</span>
              <div className="grid grid-cols-2 gap-2">
                {industries.map(ind => (
                  <Link 
                    key={ind.slug} 
                    href={`/more/industries/${ind.slug}`}
                    className={`text-xs p-2 rounded-xl transition duration-200 ${slug === ind.slug ? 'bg-[#FE7A27] text-white font-bold' : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-50'}`}
                  >
                    {ind.name}
                  </Link>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Back Button */}
        <div className="text-center mt-12">
          <Link href="/" className="inline-flex items-center gap-2 text-[#FE7A27] font-bold hover:underline">
            &larr; Back to Flyhii Home
          </Link>
        </div>

      </div>
    </div>
  );
}
