import { useState } from "react";

interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = "h-8" }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span className="font-display text-lg font-bold tracking-tight text-[var(--ink)] whitespace-nowrap shrink-0">
        Anato<span className="text-[var(--brand-gold-dark)]">Plus</span>
      </span>
    );
  }

  return (
    <img
      src="/Inspected%20image.png"
      alt="AnatoPlus"
      referrerPolicy="no-referrer"
      onError={() => setImageFailed(true)}
      className={`${className} w-auto object-contain shrink-0`}
    />
  );
}
