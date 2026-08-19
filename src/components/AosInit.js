"use client";

import { useEffect } from "react";
import Script from "next/script";

export default function AosInit() {
  const initAos = () => {
    if (typeof window !== "undefined" && window.AOS) {
      window.AOS.init({
        duration: 800,
        easing: "ease-out-cubic",
        once: true,
        mirror: false,
      });
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined" && window.AOS) {
      initAos();
    }
  }, []);

  return (
    <Script
      src="/assets/vendor/aos/aos.js"
      strategy="afterInteractive"
      onLoad={initAos}
    />
  );
}
