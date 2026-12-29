import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Check,
  MessageSquare,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { EASE_OUT_EXPO } from "../motion/MotionPrimitives";
import { FASHION_DROPS, SIZE_GUIDE_ROWS } from "../../data/fashionDrops";

export interface BagItem {
  key: string;
  dropId: string;
  size: string;
  width: "Standard" | "Wide";
  quantity: number;
}

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  selectedSize: string;
  onSelectSize: (size: string) => void;
}

export function SizeGuideModal({
  open,
  onClose,
  selectedSize,
  onSelectSize,
}: SizeGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
            className="w-full max-w-xl rounded-2xl border border-white/12 bg-[#0c0c10] text-zinc-100 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-white/[0.08]">
              <div className="space-y-1">
                <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary flex items-center gap-1.5">
                  <Ruler className="w-3.5 h-3.5" />
                  Fit Reference
                </p>
                <h2 id="size-guide-title" className="font-heading text-xl font-semibold">
                  Footwear Size &amp; Last Guide
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close size guide"
                className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <p className="text-xs text-zinc-400 leading-relaxed">
                Select any row below to apply that size directly to your active edition. All six
                ELITE 1M FASHION silhouettes are lasted true to UK sizing.
              </p>

              <div className="overflow-x-auto rounded-xl border border-white/[0.08]">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="bg-white/[0.03] text-zinc-400 border-b border-white/[0.08]">
                      <th className="py-3 px-4 font-semibold">UK</th>
                      <th className="py-3 px-4 font-semibold">US</th>
                      <th className="py-3 px-4 font-semibold">EU</th>
                      <th className="py-3 px-4 font-semibold">Foot Length</th>
                      <th className="py-3 px-4 font-semibold text-right">Select</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06] font-mono tabular-nums">
                    {SIZE_GUIDE_ROWS.map((row) => {
                      const isActive = row.uk === selectedSize;
                      return (
                        <tr
                          key={row.uk}
                          onClick={() => {
                            onSelectSize(row.uk);
                            onClose();
                          }}
                          className={`transition-colors cursor-pointer ${
                            isActive
                              ? "bg-primary/12 text-zinc-50"
                              : "text-zinc-300 hover:bg-white/[0.04]"
                          }`}
                        >
                          <td className="py-3 px-4 font-semibold">{row.uk}</td>
                          <td className="py-3 px-4">{row.us}</td>
                          <td className="py-3 px-4">{row.eu}</td>
                          <td className="py-3 px-4">{row.cm}</td>
                          <td className="py-3 px-4 text-right font-sans">
                            {isActive ? (
                              <span className="inline-flex items-center gap-1 text-primary font-semibold">
                                <Check className="w-3.5 h-3.5" />
                                Active
                              </span>
                            ) : (
                              <span className="text-zinc-500 hover:text-zinc-200">Choose</span>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs text-zinc-400 pt-1">
                <div className="space-y-1">
                  <p className="font-semibold text-zinc-200">Standard Fit (D)</p>
                  <p className="leading-relaxed">
                    Balanced heel lock with tailored forefoot taper for everyday street and court
                    wear.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-zinc-200">Wide Fit (EE)</p>
                  <p className="leading-relaxed">
                    Added +6 mm forefoot volume for relaxed comfort on longer travel or trail days.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

interface ReservationBagDrawerProps {
  open: boolean;
  onClose: () => void;
  items: BagItem[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
  onConsultAdvisor: (summary: string) => void;
}

export function ReservationBagDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
  onRemove,
  onClear,
  onConsultAdvisor,
}: ReservationBagDrawerProps) {
  const [confirmationCode, setConfirmationCode] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (items.length > 0 && confirmationCode) {
      setConfirmationCode(null);
    }
  }, [items.length]);

  const enrichedItems = items
    .map((item) => {
      const drop = FASHION_DROPS.find((d) => d.id === item.dropId);
      if (!drop) return null;
      return { ...item, drop, lineTotal: drop.priceAmount * item.quantity };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const subtotal = enrichedItems.reduce((sum, entry) => sum + entry.lineTotal, 0);
  const totalPairs = enrichedItems.reduce((sum, entry) => sum + entry.quantity, 0);

  const buildSummaryText = () => {
    const lines = enrichedItems.map(
      (entry) =>
        `${entry.drop.fullName} (${entry.size}, ${entry.width}) x${entry.quantity} — $${entry.lineTotal.toFixed(2)}`
    );
    return `My ELITE 1M FASHION reservation bag: ${lines.join("; ")}. Estimated subtotal: $${subtotal.toFixed(2)}. Please share pre-launch craft details and availability timelines toward 2033.`;
  };

  const handleConfirmRequest = () => {
    const refNumber = String(1000 + Math.floor(Math.random() * 8999));
    setConfirmationCode(`EF-2033-${refNumber}`);
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[80] flex justify-end bg-black/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-bag-title"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.34, ease: EASE_OUT_EXPO }}
            className="w-full max-w-md h-full bg-[#0a0a0e] border-l border-white/[0.1] text-zinc-100 flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-white/[0.08]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-primary shrink-0" />
                <h2 id="reservation-bag-title" className="font-heading text-base font-semibold">
                  Reservation Bag
                </h2>
                <span className="font-mono text-xs text-zinc-400 tabular-nums">
                  ({totalPairs})
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close reservation bag"
                className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {confirmationCode ? (
                <div className="py-10 text-center space-y-5">
                  <div className="w-12 h-12 mx-auto rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
                    <Check className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary tabular-nums">
                      Ref · {confirmationCode}
                    </p>
                    <h3 className="font-heading text-xl font-semibold text-zinc-50">
                      Priority Interest Recorded
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                      Your selected future project editions ({totalPairs}{" "}
                      {totalPairs === 1 ? "pair" : "pairs"} · ${subtotal.toFixed(2)} est.) are
                      queued on this device. Speak with our Brand Advisor for release guidance.
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const text = buildSummaryText();
                        onClose();
                        onConsultAdvisor(text);
                      }}
                      className="w-full h-11 px-4 rounded-xl bg-primary text-primary-foreground text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Discuss Selection with Advisor
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmationCode(null);
                        onClear();
                        onClose();
                      }}
                      className="w-full h-10 px-4 rounded-xl border border-white/15 text-xs font-medium text-zinc-300 hover:text-white hover:border-white/30 transition-colors cursor-pointer"
                    >
                      Clear Bag &amp; Return
                    </button>
                  </div>
                </div>
              ) : enrichedItems.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <ShoppingBag className="w-8 h-8 mx-auto text-zinc-600" />
                  <p className="font-heading text-base font-medium text-zinc-200">
                    Your reservation bag is empty
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xs mx-auto">
                    Choose a silhouette, UK size, and fit width on the showcase stage or from the
                    lookbook grid below to save your priority list.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-white/[0.08]">
                  {enrichedItems.map((entry) => (
                    <li key={entry.key} className="py-4 first:pt-0 flex gap-4">
                      <div
                        className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-white/[0.08]"
                        style={{ backgroundColor: entry.drop.swatchBg }}
                      >
                        <img
                          src={entry.drop.image}
                          alt={entry.drop.fullName}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-heading text-sm font-semibold text-zinc-100 truncate">
                              {entry.drop.fullName}
                            </h3>
                            <p className="text-[11px] text-zinc-400 tabular-nums mt-0.5">
                              {entry.size} · {entry.width}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(entry.key)}
                            aria-label={`Remove ${entry.drop.fullName}`}
                            className="p-1.5 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-2">
                          <div className="inline-flex items-center rounded-lg border border-white/12 bg-white/[0.03]">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, -1)}
                              aria-label={`Decrease quantity of ${entry.drop.fullName}`}
                              className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center font-mono text-xs tabular-nums">
                              {entry.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(entry.key, 1)}
                              aria-label={`Increase quantity of ${entry.drop.fullName}`}
                              className="w-8 h-8 flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="font-mono text-sm font-semibold text-zinc-100 tabular-nums">
                            ${entry.lineTotal.toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {!confirmationCode && enrichedItems.length > 0 && (
              <div className="px-6 py-5 border-t border-white/[0.08] space-y-4 bg-[#08080c]">
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-zinc-400">
                    <span>Total Pairs</span>
                    <span className="font-mono tabular-nums">{totalPairs}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm font-semibold text-zinc-50 pt-1">
                    <span>Estimated Subtotal</span>
                    <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                  </div>
                  <p className="text-[11px] text-zinc-500 pt-0.5">
                    Saved locally on your device. No payment is charged for future project waitlist
                    selections.
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={handleConfirmRequest}
                    className="w-full h-11 px-4 rounded-xl bg-primary text-primary-foreground text-xs font-bold tracking-wide flex items-center justify-center gap-2 hover:opacity-95 transition-opacity cursor-pointer"
                  >
                    Save Priority Summary
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const text = buildSummaryText();
                      onClose();
                      onConsultAdvisor(text);
                    }}
                    className="w-full h-10 px-4 rounded-xl border border-white/15 text-xs font-medium text-zinc-200 hover:border-white/35 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5 text-primary" />
                    Discuss Bag with Brand Advisor
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
