import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Linkedin, Twitter, Mail, MessageSquare, ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref } from "@/lib/utils";
import { getMemberLocation, isFounderMember } from "../../lib/defaults";
import { MemberPortrait } from "./MemberPortrait";
import { EASE_OUT_EXPO } from "../motion/MotionPrimitives";

interface MemberProfileModalProps {
  member: any | null;
  onClose: () => void;
  onAskStrategist?: (memberName: string) => void;
}

export function MemberProfileModal({
  member,
  onClose,
  onAskStrategist,
}: MemberProfileModalProps) {
  useEffect(() => {
    if (!member) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [member, onClose]);

  const founder = isFounderMember(member);
  const location = getMemberLocation(member);
  const roleLabel = founder ? "Founder" : String(member?.role || "Team Member");
  const linkedInHref = sanitizeHref(member?.linkedin);
  const twitterHref = sanitizeHref(member?.twitter);
  const mailHref = sanitizeHref(member?.email ? `mailto:${member.email}` : "");

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-name"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl border border-white/15 bg-[#09090e] overflow-hidden shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile"
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full border border-white/15 bg-black/60 backdrop-blur-md text-zinc-300 hover:text-zinc-50 hover:border-primary/50 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="grid sm:grid-cols-12 items-stretch">
              <div className="sm:col-span-5 border-b sm:border-b-0 sm:border-r border-white/[0.08]">
                <MemberPortrait
                  member={member}
                  isFounder={founder}
                  priority
                  className="aspect-[4/4.2] sm:aspect-auto sm:h-full min-h-[260px] w-full"
                />
              </div>

              <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="space-y-1.5 pr-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      {roleLabel} · ELITE TEAM 07
                    </p>
                    <h2
                      id="member-modal-name"
                      className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50 leading-tight"
                    >
                      {member.name}
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span>GLOBAL ELITE 1M TEAM</span>
                      {location && (
                        <>
                          <span aria-hidden="true" className="text-zinc-600">·</span>
                          <span className="inline-flex items-center gap-1 text-zinc-200">
                            <MapPin className="w-3 h-3 text-primary" aria-hidden="true" />
                            {location}
                          </span>
                        </>
                      )}
                    </div>
                  </div>

                  {member.bio ? (
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {member.bio}
                    </p>
                  ) : (
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {roleLabel} contributing to GLOBAL ELITE 1M TEAM initiatives.
                    </p>
                  )}

                  {(linkedInHref || twitterHref || mailHref) && (
                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      {linkedInHref && (
                        <a
                          href={linkedInHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-white/10 text-xs font-medium text-zinc-300 hover:text-primary hover:border-primary/40 transition-colors"
                        >
                          <Linkedin className="w-3.5 h-3.5" />
                          LinkedIn
                        </a>
                      )}
                      {twitterHref && (
                        <a
                          href={twitterHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-white/10 text-xs font-medium text-zinc-300 hover:text-primary hover:border-primary/40 transition-colors"
                        >
                          <Twitter className="w-3.5 h-3.5" />
                          Twitter / X
                        </a>
                      )}
                      {mailHref && (
                        <a
                          href={mailHref}
                          className="inline-flex items-center gap-2 h-10 px-3.5 rounded-lg border border-white/10 text-xs font-medium text-zinc-300 hover:text-primary hover:border-primary/40 transition-colors"
                        >
                          <Mail className="w-3.5 h-3.5" />
                          Email
                        </a>
                      )}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center gap-3">
                  {founder && (
                    <Link
                      to="/md-joy-hossen"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-primary text-zinc-950 hover:bg-primary/90 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      Dedicated Founder Page
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                  {onAskStrategist && (
                    <button
                      type="button"
                      onClick={() => {
                        const name = member.name;
                        onClose();
                        onAskStrategist(name);
                      }}
                      className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Ask Strategist
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
