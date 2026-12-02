import type { Metadata } from "next";
import Script from "next/script";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import AosInit from "@/components/AosInit";
import { DemoModalProvider } from "@/components/providers/DemoModalProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Flyhii Solutions Private Limited | AI, Cloud & Full-Stack Software Company",
  description:
    "Flyhii Solutions is an innovation-driven software company specializing in AI research, intelligent product development, and enterprise-grade digital solutions. We combine R&D, automation, and full-stack expertise to deliver scalable, secure, and future-ready applications.",
  keywords: [
    "Flyhii",
    "FLY HII",
    "Flyhii Solutions Pvt Ltd.",
    "Flyhii Solutions",
    "AI research and development",
    "AI innovation",
    "AI product development",
    "enterprise software",
    "cloud services",
    "AI-powered solutions",
    "intelligent automation",
    "full-stack development",
  ],
  authors: [{ name: "Flyhii Solutions Private Limited" }],
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className="h-full"
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@100;200;300;400;500;600;700;800;900&family=Quicksand:wght@300;400;500;600;700&family=Roboto:wght@100;300;400;500;700;900&display=swap"
          rel="stylesheet"
        />
        <link href="/assets/img/logo_white.png" rel="icon" />
        <link href="/assets/img/logo_white.png" rel="apple-touch-icon" />

        {/* Vendor CSS Files */}
        <link href="/assets/vendor/bootstrap/css/bootstrap.min.css" rel="stylesheet" />
        <link href="/assets/vendor/bootstrap-icons/bootstrap-icons.css" rel="stylesheet" />
        <link href="/assets/vendor/aos/aos.css" rel="stylesheet" />
        <link href="/assets/vendor/swiper/swiper-bundle.min.css" rel="stylesheet" />

        {/* Main CSS File */}
        <link href="/assets/css/main.css?v=1.2" rel="stylesheet" />
      </head>
      <body className="index-page">
        <DemoModalProvider>
          <Header />
          <main className="main">{children}</main>
          <Footer />
        </DemoModalProvider>

        {/* WhatsApp Floating Widget */}
        <a
          href="https://wa.me/916309620343"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float-widget"
        >
          <div className="whatsapp-chat-bubble">
            <span className="wa-text-default">Contact us</span>
            <span className="wa-text-hover">WhatsApp</span>
          </div>
          <div className="whatsapp-icon-btn">
            <i className="bi bi-whatsapp"></i>
          </div>
        </a>

        {/* Client animation initializer */}
        <AosInit />

        {/* Vendor Scripts */}
        <Script
          src="/assets/vendor/bootstrap/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="/assets/vendor/swiper/swiper-bundle.min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
