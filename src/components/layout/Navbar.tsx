import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { cn, sanitizeHref } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { useSiteConfig } from "../../context/SiteContext";
import { useExecutiveChat } from "../../context/ChatContext";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/portfolio", label: "Portfolio" },
  { path: "/team", label: "Leadership" },
  { path: "/dashboard", label: "Brand Hub" },
];

const mobileExtraItems = [
  { path: "/mission", label: "Mission" },
  { path: "/gallery", label: "Gallery" },
  { path: "/vision", label: "Vision 2033" },
  { path: "/timeline", label: "2020–2033 Roadmap" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { config } = useSiteConfig();
  const { openChat } = useExecutiveChat();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const brandDisplayName =
    config.companyName && config.companyName !== "ELITE GROUP"
      ? config.companyName
      : "GLOBAL ELITE 1M TEAM";
  const safeShopUrl = sanitizeHref(config.shopUrl, "");

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#050507]/88 backdrop-blur-2xl border-b border-primary/20 shadow-[0_10px_30px_-14px_rgba(0,0,0,0.8)]"
          : "glass-nav"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Lockup */}
        <Link
          to="/"
          className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-lg py-1"
        >
          <Logo size="sm" className="shrink-0 group-hover:scale-105 transition-transform duration-200" />
          <span className="font-heading text-sm sm:text-base font-semibold tracking-tight text-zinc-50 group-hover:text-primary transition-colors truncate max-w-[180px] sm:max-w-none">
            {brandDisplayName}
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "group relative py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-sm",
                  isActive ? "text-zinc-50" : "text-zinc-400 hover:text-zinc-100"
                )}
              >
                {item.label}
                {isActive ? (
                  <motion.div
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-primary/70 via-primary to-[#f6e7b2] rounded-full"
                  />
                ) : (
                  <span
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/30 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200 rounded-full"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
          {safeShopUrl && (
            <a
              href={safeShopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative py-1.5 text-sm font-medium text-primary/90 hover:text-primary transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 rounded-sm"
            >
              Shop
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </nav>

        {/* Zone 3: Single Executive Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={() => openChat()}
            className="group relative overflow-hidden inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all whitespace-nowrap shrink-0 border border-white/15 bg-white/[0.04] text-zinc-100 hover:border-primary/60 hover:text-primary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary transition-transform duration-200 group-hover:rotate-12" />
            Ask Strategist
          </button>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          type="button"
          className="md:hidden p-2 text-zinc-400 hover:text-primary transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Nav Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#09090d]/95 backdrop-blur-2xl border-b border-white/10"
          >
            <nav aria-label="Mobile Navigation" className="px-4 py-5 flex flex-col gap-1">
              {[...navItems, ...mobileExtraItems].map((item, idx) => {
                const isActive = pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "min-h-[44px] flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary/12 text-primary border border-primary/25"
                          : "text-zinc-300 hover:bg-white/5"
                      )}
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              {safeShopUrl && (
                <a
                  href={safeShopUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="min-h-[44px] flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
                >
                  <span>Official Store (Shop)</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <div className="h-px bg-white/10 my-2" />
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  openChat();
                }}
                className="min-h-[44px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-primary border border-primary/35 hover:bg-primary/10 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Ask Strategist
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
