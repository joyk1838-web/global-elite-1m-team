import { useState } from "react";
import { sanitizeImageSrc } from "@/lib/utils";
import { getMemberInitials, getMemberLocation } from "../../lib/defaults";

interface MemberPortraitProps {
  member: any;
  isFounder?: boolean;
  priority?: boolean;
  className?: string;
}

export function MemberPortrait({
  member,
  isFounder = false,
  priority = false,
  className = "",
}: MemberPortraitProps) {
  const [imgError, setImgError] = useState(false);
  // Only the Founder retains a portrait photograph; all non-founder profiles use the architectural monogram crest.
  const src = isFounder && !imgError ? sanitizeImageSrc(member?.image) : "";
  const initials = getMemberInitials(member);
  const location = getMemberLocation(member);
  const roleLabel = String(member?.role || "").trim();
  const crestSubLabel = isFounder
    ? "FOUNDER"
    : roleLabel === "Operations Team"
    ? location
      ? `OPERATIONS · ${location}`
      : "OPERATIONS TEAM"
    : roleLabel || "ELITE TEAM 07";

  if (src) {
    return (
      <div className={`relative overflow-hidden bg-[#060609] ${className}`}>
        <img
          src={src}
          alt={`${member?.name || "Founder"} — Founder of GLOBAL ELITE 1M TEAM`}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090e]/85 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#06060b] flex flex-col items-center justify-center select-none ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0 dot-matrix-bg opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            isFounder || roleLabel === "Operations Team"
              ? "radial-gradient(circle at 50% 42%, rgba(226, 190, 83, 0.2), transparent 68%)"
              : "radial-gradient(circle at 50% 42%, rgba(226, 190, 83, 0.1), transparent 68%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-4 rounded-xl border border-white/[0.06]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute w-36 h-36 rounded-full border border-dashed border-primary/15 animate-orbit-slow"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center gap-3 text-center px-4">
        <div
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center transition-all duration-300 group-hover:scale-105 ${
            isFounder || roleLabel === "Operations Team"
              ? "border-primary/50 bg-primary/12 text-primary shadow-[0_0_24px_rgba(226,190,83,0.16)]"
              : "border-primary/25 bg-[#0c0c12] text-zinc-100 group-hover:border-primary/50 group-hover:text-primary"
          }`}
        >
          <span className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight">
            {initials}
          </span>
        </div>
        <span className="font-mono text-[10px] tracking-[0.18em] text-zinc-400">
          {crestSubLabel}
        </span>
      </div>
    </div>
  );
}
