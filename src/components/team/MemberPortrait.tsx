import { useState } from "react";
import { sanitizeImageSrc } from "@/lib/utils";
import { getMemberInitials } from "../../lib/defaults";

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
  const src = !imgError ? sanitizeImageSrc(member?.image) : "";
  const initials = getMemberInitials(member);

  if (src) {
    return (
      <div className={`relative overflow-hidden bg-[#060609] ${className}`}>
        <img
          src={src}
          alt={`${member?.name || "Team Member"} — ${
            isFounder ? "Founder" : "Team Member"
          } of GLOBAL ELITE 1M TEAM`}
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
      className={`relative overflow-hidden bg-[#07070c] flex flex-col items-center justify-center select-none ${className}`}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isFounder
            ? "radial-gradient(circle at 50% 42%, rgba(226, 190, 83, 0.16), transparent 70%)"
            : "radial-gradient(circle at 50% 42%, rgba(226, 190, 83, 0.09), transparent 72%)",
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-4 rounded-xl border border-white/[0.06]"
        aria-hidden="true"
      />
      <div className="relative z-10 flex flex-col items-center gap-2.5 text-center px-4">
        <div
          className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border flex items-center justify-center transition-colors duration-300 ${
            isFounder
              ? "border-primary/45 bg-primary/10 text-primary"
              : "border-primary/25 bg-[#0c0c12] text-zinc-100 group-hover:border-primary/45 group-hover:text-primary"
          }`}
        >
          <span className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight">
            {initials}
          </span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          ELITE TEAM 07
        </span>
      </div>
    </div>
  );
}
