import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion, AnimatePresence, useScroll, useSpring, MotionConfig } from "framer-motion";
import { ChatProvider } from "../../context/ChatContext";
import { ExecutiveChatModal } from "../chat/ExecutiveChatModal";

export default function Layout() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isFullBleed =
    pathname === "/" ||
    pathname === "/elite-soft-drink" ||
    pathname === "/elite-soft-drinks" ||
    pathname === "/elite-fashion" ||
    pathname === "/elite-1m-fashion" ||
    pathname === "/elite-smart-online" ||
    pathname === "/elite-1m-smart-online-solution";

  return (
    <MotionConfig reducedMotion="user">
      <ChatProvider>
        <div className="min-h-screen flex flex-col bg-background text-foreground relative overflow-x-clip">
          {/* Luminous Top Scroll Progress Hairline */}
          <motion.div
            style={{ scaleX }}
            className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary/60 via-primary to-[#f6e7b2] shadow-[0_0_14px_rgba(226,190,83,0.5)] origin-left z-[60] pointer-events-none"
          />

          {/* Unified Ambient Atmospheric Backdrop for Inner Pages */}
          {!isFullBleed && (
            <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
              <div
                className="absolute inset-0 architectural-grid opacity-55"
                style={{
                  maskImage: "radial-gradient(ellipse 80% 60% at 50% 10%, #000 10%, transparent 90%)",
                  WebkitMaskImage:
                    "radial-gradient(ellipse 80% 60% at 50% 10%, #000 10%, transparent 90%)",
                }}
              />
              <div
                className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[420px] rounded-full blur-3xl opacity-30 animate-ambient-pan"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(226, 190, 83, 0.14) 0%, rgba(148, 163, 184, 0.04) 55%, transparent 75%)",
                }}
              />
            </div>
          )}

          <Navbar />
          <main className="flex-grow pt-16 relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 12, scale: 0.995 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.995 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className={
                  isFullBleed
                    ? "w-full"
                    : "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16"
                }
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </main>
          <Footer />
          <ExecutiveChatModal />
        </div>
      </ChatProvider>
    </MotionConfig>
  );
}
