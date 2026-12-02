"use client";

import { useEffect, useState } from "react";
import { siteContent } from "@/content/site";
import { floatingWhatsappContent } from "@/content/home/floatingWhatsapp";
import { SiteIcon } from "@/components/ui/SiteIcon";

export function FloatingWhatsApp() {
  const [bottomOffset, setBottomOffset] = useState(20);

  useEffect(() => {
    const computeOffset = () => {
      let extraBottom = 20;

      const footer = document.querySelector("footer");
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const overlapHeight = window.innerHeight - footerRect.top;
        if (overlapHeight > 0) {
          extraBottom = Math.max(extraBottom, overlapHeight + 16);
        }
      }

      const cookieBanner = document.querySelector<HTMLElement>("[data-cookie-banner]");
      if (cookieBanner) {
        const cookieRect = cookieBanner.getBoundingClientRect();
        if (cookieRect.height > 0 && cookieRect.bottom >= window.innerHeight - 24) {
          extraBottom = Math.max(
            extraBottom,
            window.innerHeight - cookieRect.top + 16
          );
        }
      }

      setBottomOffset(Math.round(extraBottom));
    };

    computeOffset();
    window.addEventListener("scroll", computeOffset, { passive: true });
    window.addEventListener("resize", computeOffset, { passive: true });

    const observer = new MutationObserver(computeOffset);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("scroll", computeOffset);
      window.removeEventListener("resize", computeOffset);
      observer.disconnect();
    };
  }, []);

  return (
    <a
      href={siteContent.whatsapp.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingWhatsappContent.ariaLabel}
      title={floatingWhatsappContent.tooltipLabel}
      style={{ bottom: `${bottomOffset}px` }}
      className="fixed right-4 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-700 text-white shadow-panel transition-[bottom,background-color,transform] duration-200 hover:scale-105 hover:bg-emerald-800 sm:right-6 sm:h-14 sm:w-14"
    >
      <SiteIcon name="whatsapp" className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
