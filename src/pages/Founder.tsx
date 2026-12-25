import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Linkedin,
  Mail,
  Quote,
  ShoppingBag,
  Sparkles,
  Twitter,
} from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import { getTeam } from "../services/firebase";
import {
  DEFAULT_TEAM,
  LOCAL_ASSETS,
  isFounderMember,
  normalizeTeamMembers,
} from "../lib/defaults";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

const LEADERSHIP_PILLARS = [
  {
    num: "01",
    category: "Brand Identity · Est. 2020",
    title: "Timeless Aesthetic Authority",
    summary:
      "Establishing an unmistakable obsidian and champagne-gold identity standard linking every product, package, and digital screen across the house.",
  },
  {
    num: "02",
    category: "Multi-Division · ELITE GROUP",
    title: "Unified House Blueprinting",
    summary:
      "Directing creative readiness across ELITE 1M FASHION, Elite Soft Drink, ELITE 1M SMART ONLINE সলিউশন, and ELITE VENTURES.",
  },
  {
    num: "03",
    category: "ELITE TEAM 07 · Horizon 2033",
    title: "Patient Global Execution",
    summary:
      "Coordinating operations across Malaysia, Dhaka, and Saudi Arabia so every division launches at world-class standards in 2033.",
  },
];

const FOUNDER_PHASES = [
  {
    period: "2020 – 2023",
    title: "Origin, Name & Brand Manifesto",
    detail:
      "Initiated GLOBAL ELITE 1M TEAM (ELITE GROUP), defined the brand's enduring promise, and began assembling its foundational creative archive.",
  },
  {
    period: "2024 – 2027",
    title: "Digital Flagship & Division Previews",
    detail:
      "Launched globaleliteteam.site with dedicated showcases for ELITE 1M FASHION, Elite Soft Drink, and ELITE 1M SMART ONLINE সলিউশন.",
  },
  {
    period: "2028 – 2033",
    title: "Pilot Releases & Full Global Launch",
    detail:
      "Completing production partnerships, pilot drops, and flagship readiness ahead of simultaneous global operations launch in 2033.",
  },
];

export default function Founder() {
  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const [founder, setFounder] = useState<any>(() =>
    normalizeTeamMembers(DEFAULT_TEAM).find((m) => isFounderMember(m))
  );
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    getTeam().then((data) => {
      if (data && data.length > 0) {
        const normalized = normalizeTeamMembers(data);
        const found = normalized.find((m) => isFounderMember(m));
        if (found) setFounder(found);
      }
    });
  }, []);

  const founderName = founder?.name || config.mdName || "MD JOY HOSSEN";
  const founderPortrait = sanitizeImageSrc(
    founder?.image || config.mdImage,
    LOCAL_ASSETS.founderPortrait
  );
  const founderBio =
    founder?.bio ||
    "Founder & Brand Architect of GLOBAL ELITE 1M TEAM (ELITE GROUP), building a multi-division global brand house from our 2020 origin to full launch in 2033.";
  const linkedInHref = sanitizeHref(founder?.linkedin || config.linkedinUrl);
  const twitterHref = sanitizeHref(founder?.twitter || config.twitterUrl);
  const safeShopUrl = sanitizeHref(config.shopUrl, "");
  const emailHref = sanitizeHref(
    founder?.email
      ? `mailto:${founder.email}`
      : config.contactEmail
      ? `mailto:${config.contactEmail}`
      : ""
  );

  const sameAs = [linkedInHref, twitterHref].filter(Boolean);

  usePageSeo({
    title: `${founderName} — Founder & Brand Architect | GLOBAL ELITE 1M TEAM`,
    description: `${founderName} is the Founder & Brand Architect of GLOBAL ELITE 1M TEAM (ELITE GROUP), leading the 2020–2033 global brand building journey.`,
    path: "/md-joy-hossen",
    image: founderPortrait,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      url: "https://www.globaleliteteam.site/md-joy-hossen",
      mainEntity: {
        "@type": "Person",
        "@id": "https://www.globaleliteteam.site/#founder",
        name: founderName,
        alternateName: ["MD Joy Hossen", "Joy Hossen"],
        jobTitle: "Founder & Brand Architect",
        image: `https://www.globaleliteteam.site${
          founderPortrait.startsWith("/") ? founderPortrait : `/${founderPortrait}`
        }`,
        description: founderBio,
        worksFor: {
          "@type": "Organization",
          name: "GLOBAL ELITE 1M TEAM",
          alternateName: "ELITE GROUP",
          url: "https://www.globaleliteteam.site/",
        },
        ...(sameAs.length > 0 ? { sameAs } : {}),
      },
    },
  });

  const handleCopyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    } catch {
      setCopiedUrl(false);
    }
  };

  return (
    <article className="space-y-16 pb-20 max-w-6xl mx-auto">
      <header>
        <SpotlightCard active tilt={false} className="p-0 overflow-hidden bg-[#0b0b10]">
          <div className="grid md:grid-cols-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="md:col-span-5 relative min-h-[340px] md:min-h-[480px] border-b md:border-b-0 md:border-r border-white/[0.08] bg-[#050507]"
            >
              <img
                src={founderPortrait}
                alt={`${founderName} — Founder & Brand Architect`}
                decoding="async"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = LOCAL_ASSETS.founderPortrait;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-2 text-xs text-zinc-300">
                <span className="font-medium text-primary">{founderName}</span>
                <span className="font-mono text-zinc-400 tabular-nums">Est. 2020</span>
              </div>
            </motion.div>

            <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                    Founder &amp; Brand Architect
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-300">GLOBAL ELITE 1M TEAM</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-400">2020–2033</span>
                </div>

                <div className="space-y-2">
                  <h1 className="font-heading text-4xl sm:text-5xl font-semibold tracking-tight gold-gradient">
                    <TextMaskReveal immediate delay={0.05}>
                      {founderName}
                    </TextMaskReveal>
                  </h1>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-zinc-400">
                    ONE TEAM. ONE VISION. ONE GOAL.
                  </p>
                </div>

                <p className="text-base text-zinc-300 leading-relaxed">{founderBio}</p>

                <blockquote className="rounded-xl border border-white/[0.08] bg-[#07070a] p-5 space-y-2.5">
                  <Quote className="w-4 h-4 text-primary/75" aria-hidden="true" />
                  <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">
                    "{config.mdBannerQuote}"
                  </p>
                  <footer className="text-xs font-medium text-zinc-400">
                    <span className="text-primary">{founderName}</span>
                    <span aria-hidden="true" className="mx-2 text-zinc-600">·</span>
                    <span>Founder &amp; Brand Architect</span>
                  </footer>
                </blockquote>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0"
                  >
                    Brand Portfolio
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/team"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs sm:text-sm font-medium text-zinc-200 transition-colors whitespace-nowrap shrink-0"
                  >
                    Leadership Team
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openChat(
                        `Provide an overview of Founder & Brand Architect ${founderName} and the GLOBAL ELITE 1M TEAM 2020–2033 brand journey.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    Ask Advisor
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyProfileLink}
                    aria-label="Copy founder profile URL"
                    className="inline-flex items-center gap-1.5 h-10 px-3.5 rounded-lg border border-white/10 text-xs text-zinc-300 hover:text-primary hover:border-primary/45 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedUrl ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-primary" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Share
                      </>
                    )}
                  </button>
                  {linkedInHref && (
                    <a
                      href={linkedInHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founderName} LinkedIn`}
                      className="w-10 h-10 rounded-lg border border-white/10 text-zinc-300 hover:text-primary hover:border-primary/45 flex items-center justify-center transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  )}
                  {twitterHref && (
                    <a
                      href={twitterHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${founderName} X / Twitter`}
                      className="w-10 h-10 rounded-lg border border-white/10 text-zinc-300 hover:text-primary hover:border-primary/45 flex items-center justify-center transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  )}
                  {emailHref && (
                    <a
                      href={emailHref}
                      aria-label={`Email ${founderName}`}
                      className="w-10 h-10 rounded-lg border border-white/10 text-zinc-300 hover:text-primary hover:border-primary/45 flex items-center justify-center transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </header>

      {/* Metrics Strip */}
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SCROLL_VIEWPORT}
        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        aria-label="Founder Mandate Overview"
        className="border-y border-white/[0.08] py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center"
      >
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
            2020
          </p>
          <p className="text-xs text-zinc-400">Brand Origin Year</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            2033
          </p>
          <p className="text-xs text-zinc-400">Full Operations Launch</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
            04
          </p>
          <p className="text-xs text-zinc-400">Flagship Divisions</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            05
          </p>
          <p className="text-xs text-zinc-400">ELITE TEAM 07 Roster</p>
        </div>
      </motion.section>

      <ArchitecturalDivider />

      {/* Leadership Pillars */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Creative Direction
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              Brand Leadership Pillars
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Guiding GLOBAL ELITE 1M TEAM from early identity craft to full multi-division launch in 2033.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LEADERSHIP_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
              className="h-full"
            >
              <SpotlightCard tilt={false} className="p-7 h-full bg-[#0a0a0e] space-y-4">
                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span className="font-mono text-primary tabular-nums">{pillar.num}</span>
                  <span>{pillar.category}</span>
                </div>
                <h3 className="font-heading text-xl font-semibold text-zinc-100">
                  {pillar.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{pillar.summary}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Chronology & Direct Brand Links */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-9 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Founder Roadmap
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
              13-Year Brand Building Sequence
            </h2>
          </div>

          <div className="divide-y divide-white/[0.08]">
            {FOUNDER_PHASES.map((phase) => (
              <div key={phase.period} className="py-5 first:pt-2 last:pb-0 space-y-1.5">
                <p className="font-mono text-xs text-primary tabular-nums">{phase.period}</p>
                <h3 className="font-heading text-lg font-semibold text-zinc-100">
                  {phase.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{phase.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-9 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Brand Stewardship
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
              Flagship Divisions
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Navigate directly across every active showcase and roadmap portal managed under ELITE GROUP.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08]">
            <Link to="/dashboard" className="py-4 flex items-center justify-between gap-4 group">
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Brand Launch Hub
                </p>
                <p className="text-xs text-zinc-500">2020–2033 division readiness tracker</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
            </Link>

            <Link to="/portfolio" className="py-4 flex items-center justify-between gap-4 group">
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Brand Portfolio
                </p>
                <p className="text-xs text-zinc-500">All divisions &amp; initiatives (2020–2033)</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
            </Link>

            <Link to="/vision" className="py-4 flex items-center justify-between gap-4 group">
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Vision 2033 Blueprint
                </p>
                <p className="text-xs text-zinc-500">Full global operations horizon</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
            </Link>

            {safeShopUrl && (
              <a
                href={safeShopUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex items-center justify-between gap-4 group"
              >
                <div>
                  <p className="text-sm font-semibold text-primary inline-flex items-center gap-1.5">
                    <ShoppingBag className="w-3.5 h-3.5" />
                    Official Storefront
                  </p>
                  <p className="text-xs text-zinc-500">Direct-to-consumer launch portal</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-primary shrink-0" />
              </a>
            )}
          </div>
        </div>
      </section>
    </article>
  );
}
