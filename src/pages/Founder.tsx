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
    category: "Capital Discipline · Series 01",
    title: "Risk-First Execution",
    summary:
      "Directing the Series 01 ($600 → $5,000) trading education challenge with strict risk-per-trade limits, drawdown control, and transparent progress documentation.",
  },
  {
    num: "02",
    category: "Future Project · ELITE GROUP",
    title: "Multi-Venture Blueprinting",
    summary:
      "Architecting pre-launch roadmaps for Elite Fashion, Elite Soft Drink, and Elite Funder alongside our connected storefront infrastructure.",
  },
  {
    num: "03",
    category: "ELITE TEAM 07 · Alignment",
    title: "Long-Horizon Governance",
    summary:
      "Coordinating active operations in Saudi Arabia alongside our future team roster so every phase from 2025 through 2030 scales on clear standards.",
  },
];

const FOUNDER_PHASES = [
  {
    period: "2025",
    title: "Foundation & Series 01 Initiation",
    detail:
      "Established GLOBAL ELITE 1M TEAM (ELITE GROUP), codified team governance, and launched the $600 → $5K Bengali trading education challenge.",
  },
  {
    period: "2026",
    title: "Digital HQ, Portfolio & Storefront",
    detail:
      "Launched the corporate portfolio platform (www.globaleliteteam.site) and connected the pre-launch commerce subdomain (shop.globaleliteteam.site).",
  },
  {
    period: "2027 – 2030",
    title: "Future Venture Rollout & $1M Target",
    detail:
      "Transitioning Series 01 and Series 02 capital reserves into scalable consumer ventures toward the $1,000,000 milestone.",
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
    "Founder of GLOBAL ELITE 1M TEAM (ELITE GROUP), directing long-term vision, capital discipline, and our Future Project ecosystem toward 2030.";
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
    title: `${founderName} — Founder | GLOBAL ELITE 1M TEAM`,
    description: `${founderName} is the Founder of GLOBAL ELITE 1M TEAM (ELITE GROUP), leading the 2025–2030 Future Project, Series 01 trading education, and multi-venture portfolio.`,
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
        jobTitle: "Founder",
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
      {/* 1. Executive Founder Dossier */}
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
                alt={`${founderName} — Founder of GLOBAL ELITE 1M TEAM`}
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
                <span className="font-mono text-zinc-400 tabular-nums">ELITE TEAM 07</span>
              </div>
            </motion.div>

            <div className="md:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7">
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                  <span className="font-semibold uppercase tracking-[0.2em] text-primary">
                    Founder
                  </span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-300">GLOBAL ELITE 1M TEAM</span>
                  <span aria-hidden="true" className="text-zinc-600">·</span>
                  <span className="text-zinc-400">Future Project (2025–2030)</span>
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
                    <span>Founder &amp; Managing Lead</span>
                  </footer>
                </blockquote>
              </div>

              <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/portfolio"
                    className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-primary text-zinc-950 hover:brightness-110 text-xs sm:text-sm font-semibold transition-all whitespace-nowrap shrink-0"
                  >
                    Project Portfolio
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
                        `Provide an executive briefing on Founder ${founderName} and the GLOBAL ELITE 1M TEAM Future Project.`
                      )
                    }
                    className="inline-flex items-center gap-1.5 h-11 px-4 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    Ask Strategist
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

      {/* 2. Founder Mandate Metrics Strip */}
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
            2025–2030
          </p>
          <p className="text-xs text-zinc-400">Future Project Horizon</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            ${config.series1Start || 600} → ${(config.series1Target || 5000).toLocaleString("en-US")}
          </p>
          <p className="text-xs text-zinc-400">Series 01 Foundation</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
            ${config.valuationTarget || "1,000,000"}
          </p>
          <p className="text-xs text-zinc-400">2030 Valuation Objective</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            05
          </p>
          <p className="text-xs text-zinc-400">ELITE TEAM 07 Roster</p>
        </div>
      </motion.section>

      <ArchitecturalDivider />

      {/* 3. Leadership Framework */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Executive Direction
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-50">
              Leadership Pillars
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400 leading-relaxed">
            Core principles guiding GLOBAL ELITE 1M TEAM from early trading discipline to multi-venture enterprise readiness.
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

      {/* 4. Strategic Chronology & Direct Venture Links */}
      <section className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-9 space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Founder Roadmap
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
              Multi-Year Execution Sequence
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
              Venture Stewardship
            </p>
            <h2 className="font-heading text-2xl font-semibold text-zinc-50">
              Active &amp; Upcoming Tracks
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Explore live educational benchmarks and pre-launch future project portals managed under ELITE GROUP.
            </p>
          </div>

          <div className="divide-y divide-white/[0.08]">
            <Link
              to="/dashboard"
              className="py-4 flex items-center justify-between gap-4 group"
            >
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Series 01 Progress Dashboard
                </p>
                <p className="text-xs text-zinc-500">Live $600 → $5K challenge metrics</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
            </Link>

            <Link
              to="/portfolio"
              className="py-4 flex items-center justify-between gap-4 group"
            >
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Future Project Portfolio
                </p>
                <p className="text-xs text-zinc-500">All 6 planned initiatives (2025–2030)</p>
              </div>
              <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-primary shrink-0 transition-colors" />
            </Link>

            <Link
              to="/vision"
              className="py-4 flex items-center justify-between gap-4 group"
            >
              <div>
                <p className="text-sm font-semibold text-zinc-100 group-hover:text-primary transition-colors">
                  Vision 2030 Blueprint
                </p>
                <p className="text-xs text-zinc-500">Long-term enterprise &amp; corridor goals</p>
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
                    Official Shopify Storefront
                  </p>
                  <p className="text-xs text-zinc-500">Pre-launch commerce portal</p>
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

