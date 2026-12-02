"use client";

import Image from "next/image";
import { siteContent } from "@/content/site";

interface BrandLogoProps {
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = "dark",
  priority = false,
  className = "",
}: BrandLogoProps) {
  const { logo } = siteContent;
  const textColor = tone === "light" ? "text-white" : "text-primary";

  if (logo.assetPath) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        <Image
          src={logo.assetPath}
          alt={logo.alt}
          width={136}
          height={36}
          priority={priority}
          className="h-8 w-auto object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="h-8 w-8 shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="8"
          className={tone === "light" ? "fill-white/15" : "fill-primary"}
        />
        <path
          d="M9 21.5L14.5 10.5H23L20.5 14.5H16.2L14.9 17H19.4L17.6 20.5H13.1L12 22.5L9 21.5Z"
          className="fill-white"
        />
        <circle cx="22.5" cy="21" r="2.25" className="fill-accent" />
      </svg>
      <span className={`font-heading text-lg font-bold tracking-tight ${textColor}`}>
        {logo.wordmark}
      </span>
    </span>
  );
}
