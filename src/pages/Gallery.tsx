import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import { useEffect, useState } from "react";
import { sanitizeImageSrc } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { usePageSeo } from "../hooks/usePageSeo";
import { getGallery } from "../services/firebase";
import { DEFAULT_GALLERY, LOCAL_ASSETS } from "../lib/defaults";
import {
  ArchitecturalDivider,
  EASE_OUT_EXPO,
  TextMaskReveal,
} from "../components/motion/MotionPrimitives";

export default function Gallery() {
  usePageSeo({
    title: "Visual Archive & Brand Gallery | GLOBAL ELITE 1M TEAM",
    description:
      "Visual archive showcasing the 2020 brand heritage, product craft studio, leadership, flagship divisions, and Vision 2033 of GLOBAL ELITE 1M TEAM.",
    path: "/gallery",
  });

  const [photos, setPhotos] = useState<any[]>(DEFAULT_GALLERY);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const data = await getGallery();
        if (data && data.length > 0) {
          const cleaned = data
            .filter((item: any) => {
              const id = String(item?.id || "");
              const url = String(item?.url || "");
              const title = String(item?.title || "").toLowerCase();
              const cat = String(item?.category || "").toLowerCase();
              // Exclude legacy removed portraits and all trading/Series 01/Funder items
              if (
                id === "gal-member-anisur" ||
                id === "gal-member-babu" ||
                id === "gal-s1-1" ||
                id === "gal-s1-2" ||
                id === "gal-trading-studio" ||
                url.includes("IMG_1071_809c7918") ||
                url.includes("IMG_1078_1b4ee57c") ||
                url.includes("IMG_8920") ||
                url.includes("IMG_9147") ||
                url.includes("trading_discipline") ||
                title.includes("trading") ||
                title.includes("series 0") ||
                title.includes("$600") ||
                cat.includes("series")
              ) {
                return false;
              }
              return true;
            })
            .map((item: any) => {
              const url = String(item?.url || "");
              const titleLower = String(item?.title || "").toLowerCase();
              if (item.id === "gal7" || url.includes("elite_funder_capital") || titleLower.includes("funder")) {
                return {
                  ...item,
                  id: "gal-elite-ventures",
                  url: LOCAL_ASSETS.eliteVentures,
                  title: "ELITE VENTURES — Flagship Brand House Atrium",
                  category: "Divisions",
                };
              }
              if (item.id === "gal-vision-horizon" || url.includes("vision_2030") || titleLower.includes("2030")) {
                return {
                  ...item,
                  id: "gal-horizon-2033",
                  url: LOCAL_ASSETS.brandHorizon2033,
                  title: "Vision 2033 — Full Global Operations Horizon",
                  category: "Vision 2033",
                };
              }
              if (item.id === "gal6" || url.includes("1zd5W3ODQ-8wdU8zn_ABNn8CR7a-6BTgz")) {
                return {
                  ...item,
                  url: LOCAL_ASSETS.eliteSoftDrinkHero,
                  title: "Elite Soft Drink — Silver Reserve Pour Edition",
                  category: "Divisions",
                };
              }
              if (item.id === "gal8" || url.includes("1J1UaPpZ95un_go-wFGAQ8sMiUMUsdIDZ")) {
                return {
                  ...item,
                  url: LOCAL_ASSETS.eliteFashionHero,
                  title: "ELITE 1M FASHION — Onyx Gold Reserve",
                  category: "Divisions",
                };
              }
              if (item.id === "gal1" || url.includes("corporate_hq_architecture")) {
                return {
                  ...item,
                  url: LOCAL_ASSETS.ecosystemVault,
                  title: "ELITE GROUP — Architectural Brand Vault",
                };
              }
              return item;
            });

          const requiredIds = [
            "gal-heritage-2020",
            "gal-design-studio",
            "gal-horizon-2033",
            "gal-elite-ventures",
            "gal-soft-drink-emerald",
            "gal-smart-online-os",
          ];
          const existingIds = new Set(cleaned.map((item: any) => item.id));
          const extraDefaults = DEFAULT_GALLERY.filter(
            (g) => requiredIds.includes(g.id) && !existingIds.has(g.id)
          );
          const merged = [...cleaned, ...extraDefaults];
          if (merged.length > 0) setPhotos(merged);
        }
      } catch (e) {
        console.warn("Using default brand archive gallery", e);
      }
    };
    fetchGallery();
  }, []);

  const categories = ["All", ...Array.from(new Set(photos.map((p) => p.category || "Brand")))];
  const filteredPhotos =
    filter === "All" ? photos : photos.filter((p) => (p.category || "Brand") === filter);

  return (
    <div className="space-y-14 pb-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="text-xs font-semibold uppercase tracking-[0.24em] text-primary"
        >
          Brand Archive · 2020 – 2033
        </motion.p>
        <h1 className="font-heading text-4xl md:text-6xl font-semibold tracking-tight gold-gradient">
          <TextMaskReveal immediate delay={0.05}>
            Visual Archive
          </TextMaskReveal>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.14, ease: EASE_OUT_EXPO }}
          className="text-base md:text-lg text-zinc-400 leading-relaxed"
        >
          Documenting our 2020 heritage atelier, packaging craft studio, leadership, flagship divisions, and 2033 launch horizon.
        </motion.p>
      </div>

      {/* Filter Control */}
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => {
          const isSelected = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                isSelected
                  ? "text-primary-foreground border-primary"
                  : "bg-[#111114] text-zinc-400 border-white/10 hover:text-zinc-100 hover:border-white/20"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="gallery-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-primary"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      <ArchitecturalDivider />

      {/* Photo Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPhotos.map((photo, i) => (
          <div key={photo.id || i}>
            <Dialog>
              <DialogTrigger
                render={
                  <motion.button
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.04, ease: EASE_OUT_EXPO }}
                    className="group relative text-left cursor-zoom-in overflow-hidden rounded-2xl surface-card aspect-[4/3] w-full"
                  />
                }
              >
                <img
                  src={sanitizeImageSrc(photo.url, LOCAL_ASSETS.brandHeritage)}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = LOCAL_ASSETS.brandHeritage;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex flex-col justify-end p-5">
                  <span className="text-[11px] font-medium text-primary mb-1">
                    {photo.category || "Archive"}
                  </span>
                  <h3 className="text-base font-semibold text-white">{photo.title}</h3>
                  <div className="absolute top-4 right-4 bg-black/60 border border-white/15 p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <Maximize2 className="w-4 h-4 text-primary" />
                  </div>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0 overflow-hidden bg-[#09090b] border border-white/10">
                <DialogTitle className="sr-only">{photo.title}</DialogTitle>
                <img
                  src={sanitizeImageSrc(photo.url, LOCAL_ASSETS.brandHeritage)}
                  alt={photo.title}
                  decoding="async"
                  className="w-full h-auto max-h-[80vh] object-contain bg-black"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = LOCAL_ASSETS.brandHeritage;
                  }}
                />
                <div className="p-6 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-100">{photo.title}</h3>
                    <p className="text-xs text-primary mt-1">{photo.category || "Archive"}</p>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
