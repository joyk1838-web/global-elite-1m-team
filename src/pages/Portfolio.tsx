import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { usePageSeo } from "../hooks/usePageSeo";
import { useSiteConfig } from "../context/SiteContext";
import { useExecutiveChat } from "../context/ChatContext";
import { DEFAULT_PORTFOLIO, LOCAL_ASSETS, type PortfolioItem } from "../lib/defaults";
import { SpotlightCard } from "../components/motion/SpotlightCard";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  SCROLL_VIEWPORT,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

type CategoryFilter = "All" | PortfolioItem["category"];

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Consumer Brands",
  "Digital Ecosystem",
  "Brand Holdings",
];

export default function Portfolio() {
  usePageSeo({
    title: "Brand Portfolio (2020–2033) | GLOBAL ELITE 1M TEAM",
    description:
      "Explore the GLOBAL ELITE 1M TEAM (ELITE GROUP) brand portfolio — ELITE 1M FASHION, Elite Soft Drink, ELITE 1M SMART ONLINE সলিউশন, and ELITE VENTURES launching in 2033.",
    path: "/portfolio",
  });

  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();
  const [filter, setFilter] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const safeShopUrl = sanitizeHref(config.shopUrl, "");

  const items = DEFAULT_PORTFOLIO.map((item) => {
    if (
      item.id === "port-digital-ecosystem" &&
      safeShopUrl &&
      item.link.startsWith("https://")
    ) {
      return { ...item, link: safeShopUrl };
    }
    return item;
  });

  const filteredItems =
    filter === "All" ? items : items.filter((item) => item.category === filter);

  const renderLinkAction = (item: PortfolioItem, className: string) => {
    const safeLink = sanitizeHref(item.link, "/vision");
    const isExternal = /^https?:\/\//i.test(safeLink);
    if (isExternal) {
      return (
        <a
          href={safeLink}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          <span>{item.ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>
      );
    }
    return (
      <Link to={safeLink} className={className}>
        <span>{item.ctaLabel}</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </Link>
    );
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Header */}
      <header className="text-center space-y-5 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.22em] text-primary"
        >
          Global Brand House · 2020 – 2033
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            Brand Portfolio
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          Begun in 2020, GLOBAL ELITE 1M TEAM (ELITE GROUP) is building a cohesive house of consumer, apparel, beverage, digital, and holding brands preparing for full global operations launch in 2033.
        </motion.p>
      </header>

      {/* Brand Portfolio Metrics Strip */}
      <section
        aria-label="Brand Portfolio Overview"
        className="border-y border-white/[0.08] py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center"
      >
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
            {String(items.length).padStart(2, "0")}
          </p>
          <p className="text-xs text-zinc-400">Brand Initiatives</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            2020
          </p>
          <p className="text-xs text-zinc-400">Journey Initiated</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-zinc-50 tabular-nums">
            2020 – 2033
          </p>
          <p className="text-xs text-zinc-400">Build Horizon</p>
        </div>
        <div className="space-y-1">
          <p className="font-mono text-2xl sm:text-3xl font-semibold text-primary tabular-nums">
            2033
          </p>
          <p className="text-xs text-zinc-400">Full Operations Launch</p>
        </div>
      </section>

      {/* Interactive Category Filters */}
      <div
        className="flex flex-wrap justify-center gap-1.5 p-1.5 rounded-xl border border-white/10 bg-[#0a0a0f] w-fit mx-auto"
        role="tablist"
        aria-label="Portfolio categories"
      >
        {CATEGORIES.map((category) => {
          const isSelected = filter === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setFilter(category)}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                isSelected ? "text-zinc-950" : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="portfolio-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-primary"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{category}</span>
            </button>
          );
        })}
      </div>

      <ArchitecturalDivider />

      {/* Editorial Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, idx) => {
          const isLead = filter === "All" && idx === 0;
          const imgFailed = failedImages[item.id];
          const directBrandRoute =
            item.id === "port-elite-soft-drink"
              ? "/elite-soft-drink"
              : item.id === "port-elite-fashion"
              ? "/elite-fashion"
              : item.id === "port-elite-smart-online"
              ? "/elite-smart-online"
              : null;

          const cardBody = (
            <>
              <div
                className={`relative w-full overflow-hidden bg-[#121218] ${
                  isLead ? "aspect-[16/9] sm:aspect-[21/10]" : "aspect-[16/10]"
                }`}
              >
                {!imgFailed ? (
                  <img
                    src={sanitizeImageSrc(item.image, LOCAL_ASSETS.brandHeritage)}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#14141a] to-[#08080b] p-6 text-center">
                    <Layers className="w-6 h-6 text-primary/70" />
                    <span className="text-sm font-medium text-zinc-300">{item.title}</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0f] via-black/35 to-transparent" />
              </div>

              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between w-full">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                    <span className="text-primary font-medium">{item.stage}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="font-mono tabular-nums">{item.horizon}</span>
                  </div>
                  <h2 className="font-heading text-xl sm:text-2xl font-semibold text-zinc-50 group-hover:text-primary transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 mt-2 border-t border-white/[0.07] flex items-center justify-between text-xs font-medium text-zinc-300 group-hover:text-primary transition-colors">
                  <span>{directBrandRoute ? "Open Brand Page" : "Inspect Dossier"}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </div>
              </div>
            </>
          );

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={SCROLL_VIEWPORT}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE_OUT_EXPO }}
              className={isLead ? "md:col-span-2" : ""}
            >
              <SpotlightCard className="h-full p-0 overflow-hidden bg-[#0b0b0f] flex flex-col justify-between group">
                {directBrandRoute ? (
                  <Link
                    to={directBrandRoute}
                    className="text-left w-full flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    {cardBody}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="text-left w-full flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    {cardBody}
                  </button>
                )}
              </SpotlightCard>
            </motion.div>
          );
        })}
      </section>

      {/* Related Archive & Roadmap Links */}
      <section className="rounded-2xl border border-white/[0.08] bg-[#0b0b0f] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Explore Further
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
            Follow Our 2020–2033 Brand Journey
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Inspect division readiness in the Brand Hub, trace our 13-year roadmap, or explore campaign visuals in the archive.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            to="/timeline"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-semibold text-zinc-200 transition-colors whitespace-nowrap shrink-0"
          >
            2020–2033 Roadmap
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-zinc-50 text-zinc-950 hover:bg-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Visual Archive
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      {/* Dossier Modal */}
      <Dialog
        open={Boolean(selectedProject)}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="max-w-2xl bg-[#0c0c10] border-white/15 text-zinc-100 p-0 overflow-hidden">
          {selectedProject && (
            <div>
              <div className="relative aspect-video w-full bg-black overflow-hidden">
                <img
                  src={sanitizeImageSrc(selectedProject.image, LOCAL_ASSETS.brandHeritage)}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = LOCAL_ASSETS.brandHeritage;
                  }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-black/25 to-transparent" />
              </div>

              <div className="p-6 sm:p-8 space-y-5">
                <DialogHeader className="space-y-2 text-left">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
                    <span className="text-primary font-semibold">{selectedProject.stage}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span>{selectedProject.category}</span>
                    <span aria-hidden="true" className="text-zinc-600">·</span>
                    <span className="font-mono tabular-nums">{selectedProject.horizon}</span>
                  </div>
                  <DialogTitle className="font-heading text-2xl sm:text-3xl font-semibold text-zinc-50">
                    {selectedProject.title}
                  </DialogTitle>
                </DialogHeader>

                <p className="text-sm text-zinc-300 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="space-y-2.5 pt-2 border-t border-white/[0.08]">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-400">
                    Key Brand Deliverables
                  </p>
                  <ul className="space-y-2">
                    {selectedProject.deliverables.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
                  {renderLinkAction(
                    selectedProject,
                    "inline-flex items-center gap-2 h-10 px-5 rounded-full bg-zinc-50 text-zinc-950 hover:bg-primary text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      const title = selectedProject.title;
                      setSelectedProject(null);
                      openChat(`Give me an overview and 2033 launch plan for ${title}.`);
                    }}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full border border-white/15 hover:border-primary/45 hover:text-primary text-xs font-medium text-zinc-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-primary" />
                    Ask Brand Advisor
                  </button>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
