import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Linkedin, Twitter, Mail, ArrowRight, MapPin } from "lucide-react";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { getTeam } from "../services/firebase";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import {
  DEFAULT_TEAM,
  LOCAL_ASSETS,
  getMemberLocation,
  isFounderMember,
  normalizeTeamMembers,
} from "../lib/defaults";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";
import { MemberPortrait } from "../components/team/MemberPortrait";
import { MemberProfileModal } from "../components/team/MemberProfileModal";

export default function Team() {
  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const [teamMembers, setTeamMembers] = useState<any[]>(
    normalizeTeamMembers(DEFAULT_TEAM)
  );
  const [selectedMember, setSelectedMember] = useState<any | null>(null);

  useEffect(() => {
    getTeam().then((data) => {
      if (data && data.length > 0) {
        setTeamMembers(normalizeTeamMembers(data));
      }
    });
  }, []);

  const founder = teamMembers.find((m) => isFounderMember(m));
  const members = teamMembers.filter((m) => !isFounderMember(m));
  const operationsMembers = members.filter(
    (m) => String(m.role || "").trim() === "Operations Team"
  );
  const otherMembers = members.filter(
    (m) => String(m.role || "").trim() !== "Operations Team"
  );

  const founderImg = sanitizeImageSrc(
    founder?.image || config.mdImage,
    LOCAL_ASSETS.founderPortrait
  );
  const founderName = founder?.name || "MD JOY HOSSEN";
  const founderLinkedIn = sanitizeHref(founder?.linkedin);
  const founderTwitter = sanitizeHref(founder?.twitter);
  const founderMail = sanitizeHref(founder?.email ? `mailto:${founder.email}` : "");

  usePageSeo({
    title: "MD JOY HOSSEN & Team | Founder & Leadership",
    description:
      "Meet Founder MD JOY HOSSEN, Operations Team member ASIF HOSSAIN (Saudi Arabia), and Future Team Members of GLOBAL ELITE 1M TEAM (ELITE TEAM 07).",
    path: "/team",
    image: founderImg,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "GLOBAL ELITE 1M TEAM — Founder & Team",
      url: "https://www.globaleliteteam.site/team",
      mainEntity: {
        "@type": "Person",
        "@id": "https://www.globaleliteteam.site/#founder",
        name: founderName,
        alternateName: ["MD Joy Hossen", "Joy Hossen"],
        jobTitle: "Founder",
        image: founderImg.startsWith("http")
          ? founderImg
          : `https://www.globaleliteteam.site${founderImg}`,
        url: "https://www.globaleliteteam.site/md-joy-hossen",
        worksFor: {
          "@type": "Organization",
          name: "GLOBAL ELITE 1M TEAM",
          url: "https://www.globaleliteteam.site/",
        },
      },
    },
  });

  const renderMemberCard = (member: any, i: number) => {
    const location = getMemberLocation(member);
    const linkedInHref = sanitizeHref(member?.linkedin);
    const twitterHref = sanitizeHref(member?.twitter);
    const mailHref = sanitizeHref(member?.email ? `mailto:${member.email}` : "");
    const isOps = String(member?.role || "").trim() === "Operations Team";

    return (
      <motion.article
        key={member.id || i}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: i * 0.08, ease: EASE_OUT_EXPO }}
        className="h-full"
      >
        <SpotlightCard
          active={isOps}
          tilt={false}
          className="p-0 h-full overflow-hidden bg-[#0a0a0e] group cursor-pointer"
        >
          <div
            onClick={() => setSelectedMember(member)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setSelectedMember(member);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Inspect profile for ${member.name}`}
            className="grid sm:grid-cols-12 items-stretch h-full text-left"
          >
            <div className="sm:col-span-5 relative border-b sm:border-b-0 sm:border-r border-white/[0.07]">
              <MemberPortrait
                member={member}
                className="aspect-[4/4.2] sm:aspect-auto sm:h-full min-h-[240px] w-full"
              />
              <span className="pointer-events-none absolute top-3 left-3 font-mono text-[11px] text-zinc-300/85 bg-black/55 backdrop-blur-sm px-2 py-0.5 rounded-md tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className={isOps ? "text-primary font-semibold" : "text-primary/90 font-medium"}>
                    {member.role || "Team Member"}
                  </span>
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

                <h3 className="font-heading text-2xl font-semibold text-zinc-50 group-hover:text-primary transition-colors leading-snug">
                  {member.name}
                </h3>

                {member.bio && (
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {member.bio}
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 group-hover:text-primary transition-colors">
                  View Profile
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>

                {(linkedInHref || twitterHref || mailHref) && (
                  <div
                    className="flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {linkedInHref && (
                      <a
                        href={linkedInHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {twitterHref && (
                      <a
                        href={twitterHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} Twitter`}
                        className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                      >
                        <Twitter className="w-4 h-4" />
                      </a>
                    )}
                    {mailHref && (
                      <a
                        href={mailHref}
                        aria-label={`Email ${member.name}`}
                        className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </SpotlightCard>
      </motion.article>
    );
  };

  return (
    <div className="space-y-14 pb-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-primary"
        >
          GLOBAL ELITE 1M TEAM · ELITE TEAM 07
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            Founder &amp; Team
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          Led by Founder {founderName} alongside our Operations Team and Future Team Members aligned with GLOBAL ELITE 1M TEAM.
        </motion.p>
      </div>

      {founder && (
        <motion.article
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <SpotlightCard active tilt={false} className="p-0 overflow-hidden bg-[#0b0b10]">
            <div className="grid md:grid-cols-12 items-stretch group">
              <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-white/[0.08]">
                <MemberPortrait
                  member={{ ...founder, image: founderImg }}
                  isFounder
                  priority
                  className="aspect-[4/4.2] md:aspect-auto md:h-full min-h-[280px] w-full"
                />
              </div>

              <div className="md:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                      Founder &amp; Brand Architect
                    </span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="text-zinc-400">GLOBAL ELITE 1M TEAM · Est. 2020</span>
                  </div>

                  <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-zinc-50">
                    <Link
                      to="/md-joy-hossen"
                      className="hover:text-primary transition-colors"
                    >
                      {founderName}
                    </Link>
                  </h2>

                  {founder.bio && (
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-2xl">
                      {founder.bio}
                    </p>
                  )}
                </div>

                <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      to="/md-joy-hossen"
                      className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-zinc-950 hover:bg-primary/90 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    >
                      View Founder Profile
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedMember({ ...founder, image: founderImg })}
                      className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Quick Dossier
                    </button>
                  </div>

                  {(founderLinkedIn || founderTwitter || founderMail) && (
                    <div className="flex items-center gap-2.5">
                      {founderLinkedIn && (
                        <a
                          href={founderLinkedIn}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${founderName} LinkedIn`}
                          className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                        >
                          <Linkedin className="w-4 h-4" />
                        </a>
                      )}
                      {founderTwitter && (
                        <a
                          href={founderTwitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${founderName} Twitter`}
                          className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                        >
                          <Twitter className="w-4 h-4" />
                        </a>
                      )}
                      {founderMail && (
                        <a
                          href={founderMail}
                          aria-label={`Email ${founderName}`}
                          className="w-10 h-10 rounded-lg border border-white/10 text-zinc-400 hover:text-primary hover:border-primary/40 transition-colors flex items-center justify-center"
                        >
                          <Mail className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </motion.article>
      )}

      <ArchitecturalDivider />

      {operationsMembers.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Active Operations · ELITE TEAM 07
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                Operations Team
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-500 tabular-nums">
              {operationsMembers.length} {operationsMembers.length === 1 ? "Member" : "Members"}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {operationsMembers.map((member, idx) => renderMemberCard(member, idx))}
          </div>
        </div>
      )}

      {otherMembers.length > 0 && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                ELITE TEAM 07 · Future Roster
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                Future Team Members
              </h2>
            </div>
            <p className="text-xs font-mono text-zinc-500 tabular-nums">
              {otherMembers.length} {otherMembers.length === 1 ? "Member" : "Members"}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {otherMembers.map((member, idx) =>
              renderMemberCard(member, operationsMembers.length + idx)
            )}
          </div>
        </div>
      )}

      <MemberProfileModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        onAskStrategist={(name) =>
          openChat(`Tell me about ${name} and their role in GLOBAL ELITE 1M TEAM.`)
        }
      />
    </div>
  );
}
