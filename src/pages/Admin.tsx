import { motion } from "framer-motion";
import {
  Lock,
  Crown,
  LogOut,
  ShieldCheck,
  Edit,
  Plus,
  Trash2,
  Save,
  Database,
  CheckCircle2,
  Circle,
  Upload,
  Image as ImageIcon,
  TrendingUp,
  TrendingDown,
  Calendar,
  ExternalLink,
  Search,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";
import { useState, useEffect, useMemo, useRef, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "../context/AuthContext";
import { useSiteConfig } from "../context/SiteContext";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { sanitizeHref, sanitizeImageSrc } from "@/lib/utils";
import { usePageSeo } from "../hooks/usePageSeo";
import {
  updateSiteConfig,
  getBrands,
  deleteBrand,
  getTeam,
  saveTeamMember,
  deleteTeamMember,
  getTimeline,
  deleteTimelineEvent,
  getMilestones,
  saveMilestone,
  deleteMilestone,
  getGrowthData,
  saveGrowthPoint,
  deleteGrowthPoint,
  getGallery,
  saveGalleryItem,
  deleteGalleryItem,
  getTrades,
  saveTradeRecord,
  deleteTradeRecord,
  getDailyProgress,
  saveDailyProgress,
  deleteDailyProgress,
  type TradeRecord,
  type DailyProgressEntry,
} from "../services/firebase";
import {
  DEFAULT_BRANDS,
  DEFAULT_GALLERY,
  DEFAULT_GROWTH,
  DEFAULT_MILESTONES,
  DEFAULT_SITE_CONFIG,
  DEFAULT_TEAM,
  DEFAULT_TIMELINE,
  LOCAL_ASSETS,
  SiteConfigData,
  getDefaultMemberPortrait,
  getMemberInitials,
  getMemberLocation,
  isFounderMember,
  normalizeTeamMembers,
} from "../lib/defaults";
import {
  computeSeriesMetrics,
  formatSignedUsd,
  formatUsdClean,
} from "../lib/seriesStats";
import { compressImageToDataUrl } from "../lib/imageUpload";
import { db } from "../lib/firebase";
import { collection, setDoc, doc } from "firebase/firestore";

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  onErrorMsg: (msg: string) => void;
  aspectClass?: string;
}

function ImageField({
  label,
  value,
  onChange,
  onErrorMsg,
  aspectClass = "w-20 h-20",
}: ImageFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 900, 0.82);
      onChange(dataUrl);
    } catch (err: any) {
      onErrorMsg(err?.message || "Could not process image file.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const previewSrc = sanitizeImageSrc(value);
  return (
    <div className="space-y-2">
      <label className="text-xs font-medium text-zinc-300">{label}</label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3 rounded-xl bg-black/40 border border-white/10">
        <div
          className={`${aspectClass} rounded-lg overflow-hidden bg-zinc-900 border border-white/10 shrink-0 flex items-center justify-center`}
        >
          {previewSrc ? (
            <img
              src={previewSrc}
              alt={label}
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-zinc-600" />
          )}
        </div>
        <div className="flex-1 w-full space-y-2">
          <Input
            placeholder="Paste image URL (https://...) or upload a photo"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="bg-zinc-900 border-white/10 text-sm"
          />
          <div className="flex items-center gap-2">
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={uploading}
              onClick={() => fileRef.current?.click()}
              className="border-primary/35 text-primary hover:bg-primary/10 text-xs"
            >
              <Upload className="w-3.5 h-3.5 mr-1.5" />
              {uploading ? "Processing..." : "Upload Photo"}
            </Button>
            {value && (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => onChange("")}
                className="text-xs text-zinc-400 hover:text-red-400"
              >
                Clear
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

interface DailyDraft {
  id?: string;
  series: "series-1" | "series-2";
  date: string;
  dayNumber: number;
  outcome: "profit" | "loss";
  amountAbs: string;
  tradesCount: number;
  winsCount: number;
  lossesCount: number;
  notes: string;
  order: number;
}

export default function Admin() {
  usePageSeo({
    title: "Admin Control Center",
    description:
      "Authorized executive content management portal for GLOBAL ELITE 1M TEAM.",
    path: "/admin",
    noindex: true,
  });

  const { user, login, logout, isAdmin, loading, error } = useAuth();
  const { config: liveConfig, refreshConfig } = useSiteConfig();

  const [activeTab, setActiveTab] = useState("daily");
  const [saving, setSaving] = useState(false);
  const [brands, setBrands] = useState<any[]>([]);
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [timeline, setTimeline] = useState<any[]>([]);
  const [milestones, setMilestones] = useState<any[]>([]);
  const [growthPoints, setGrowthPoints] = useState<any[]>([]);
  const [galleryItems, setGalleryItems] = useState<any[]>([]);
  const [trades, setTrades] = useState<TradeRecord[]>([]);
  const [dailyEntries, setDailyEntries] = useState<DailyProgressEntry[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfigData>(DEFAULT_SITE_CONFIG);
  const [statusBanner, setStatusBanner] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [dailySeriesFilter, setDailySeriesFilter] = useState<"all" | "series-1" | "series-2">("all");
  const [galleryFilter, setGalleryFilter] = useState<string>("");
  const [editingDaily, setEditingDaily] = useState<DailyDraft | null>(null);
  const [editingBrand, setEditingBrand] = useState<any>(null);
  const [editingTimeline, setEditingTimeline] = useState<any>(null);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [editingMilestone, setEditingMilestone] = useState<any>(null);
  const [editingGrowth, setEditingGrowth] = useState<any>(null);
  const [editingGallery, setEditingGallery] = useState<any>(null);
  const [editingTrade, setEditingTrade] = useState<Partial<TradeRecord> | null>(null);

  const showStatus = (type: "success" | "error", message: string) => {
    setStatusBanner({ type, message });
    setTimeout(() => {
      setStatusBanner((prev) => (prev?.message === message ? null : prev));
    }, 5000);
  };

  const refreshAllData = async () => {
    const [bData, tData, tlData, mData, gData, galData, trData, dData] =
      await Promise.all([
        getBrands(),
        getTeam(),
        getTimeline(),
        getMilestones(),
        getGrowthData(),
        getGallery(),
        getTrades(),
        getDailyProgress(),
      ]);
    setBrands(bData || []);
    setTeamMembers(normalizeTeamMembers(tData || []));
    setTimeline(tlData || []);
    setMilestones(mData || []);
    setGrowthPoints(gData || []);
    setGalleryItems(
      (galData || []).filter(
        (item: any) =>
          item.id !== "gal-member-anisur" &&
          item.id !== "gal-member-babu" &&
          !String(item.url || "").includes("IMG_1071_809c7918") &&
          !String(item.url || "").includes("IMG_1078_1b4ee57c")
      )
    );
    setTrades(trData || []);
    setDailyEntries(dData || []);
    await refreshConfig();
  };

  useEffect(() => {
    setSiteConfig(liveConfig);
  }, [liveConfig]);

  useEffect(() => {
    if (isAdmin) {
      refreshAllData();
    }
  }, [isAdmin]);

  const series1Stats = useMemo(
    () =>
      computeSeriesMetrics(
        dailyEntries,
        "series-1",
        Number(siteConfig.series1Start ?? 600),
        Number(siteConfig.series1Target ?? 5000)
      ),
    [dailyEntries, siteConfig.series1Start, siteConfig.series1Target]
  );

  const series2Stats = useMemo(
    () =>
      computeSeriesMetrics(
        dailyEntries,
        "series-2",
        Number(siteConfig.series2Start ?? 5000),
        Number(siteConfig.series2Target ?? 100000)
      ),
    [dailyEntries, siteConfig.series2Start, siteConfig.series2Target]
  );

  const openNewDailyForm = (seriesKey: "series-1" | "series-2" = "series-1") => {
    const existingForSeries = dailyEntries.filter(
      (d) => (d.series || "series-1") === seriesKey
    );
    const maxDay = existingForSeries.reduce(
      (max, item) => Math.max(max, Number(item.dayNumber) || 0),
      0
    );
    const nextDay = maxDay + 1;
    setEditingDaily({
      series: seriesKey,
      date: new Date().toISOString().slice(0, 10),
      dayNumber: nextDay,
      outcome: "profit",
      amountAbs: "",
      tradesCount: 0,
      winsCount: 0,
      lossesCount: 0,
      notes: "",
      order: nextDay,
    });
    setActiveTab("daily");
  };

  const openEditDailyForm = (entry: DailyProgressEntry) => {
    const rawPnl = Number(entry.pnl) || 0;
    setEditingDaily({
      id: entry.id,
      series: entry.series || "series-1",
      date: entry.date || new Date().toISOString().slice(0, 10),
      dayNumber: Number(entry.dayNumber) || 1,
      outcome: rawPnl < 0 ? "loss" : "profit",
      amountAbs: String(Math.abs(rawPnl)),
      tradesCount: Number(entry.tradesCount) || 0,
      winsCount: Number(entry.winsCount) || 0,
      lossesCount: Number(entry.lossesCount) || 0,
      notes: entry.notes || "",
      order: Number(entry.order) || Number(entry.dayNumber) || 1,
    });
  };

  const handleSaveDaily = async () => {
    if (!editingDaily) return;
    if (!editingDaily.date.trim()) {
      showStatus("error", "Date is required.");
      return;
    }
    const numericAbs = Math.abs(parseFloat(editingDaily.amountAbs || "0"));
    if (!Number.isFinite(numericAbs)) {
      showStatus("error", "Enter a valid profit/loss dollar amount.");
      return;
    }
    const signedPnl = editingDaily.outcome === "loss" ? -numericAbs : numericAbs;
    const dayNumber = Math.max(1, Number(editingDaily.dayNumber) || 1);

    setSaving(true);
    try {
      const id = editingDaily.id || doc(collection(db, "daily_progress")).id;
      await saveDailyProgress(id, {
        series: editingDaily.series,
        date: editingDaily.date.trim(),
        dayNumber,
        pnl: Number(signedPnl.toFixed(2)),
        tradesCount: Math.max(0, Number(editingDaily.tradesCount) || 0),
        winsCount: Math.max(0, Number(editingDaily.winsCount) || 0),
        lossesCount: Math.max(0, Number(editingDaily.lossesCount) || 0),
        notes: editingDaily.notes.trim(),
        order: dayNumber,
      });
      setDailyEntries(await getDailyProgress());
      setEditingDaily(null);
      showStatus(
        "success",
        `Day ${dayNumber} (${formatSignedUsd(signedPnl)}) saved — website chart & progress updated live.`
      );
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save daily progress entry.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteDaily = async (id: string) => {
    setSaving(true);
    try {
      await deleteDailyProgress(id);
      setDailyEntries(await getDailyProgress());
      showStatus("success", "Daily progress entry removed.");
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to remove daily progress entry.");
    } finally {
      setSaving(false);
    }
  };

  // Seed Default Corporate Content to Firestore (never overwrites daily_progress or trades)
  const seedData = async () => {
    if (!isAdmin) return;
    setSaving(true);
    try {
      await updateSiteConfig({ ...DEFAULT_SITE_CONFIG });
      for (const b of DEFAULT_BRANDS) {
        await setDoc(doc(db, "brands", b.id), b, { merge: true });
      }
      for (const t of DEFAULT_TEAM) {
        await setDoc(doc(db, "team", t.id), t, { merge: true });
      }
      for (const oldGalId of ["gal-member-anisur", "gal-member-babu"]) {
        await deleteGalleryItem(oldGalId).catch(() => {});
      }
      for (const ev of DEFAULT_TIMELINE) {
        await setDoc(doc(db, "timeline", ev.id), ev, { merge: true });
      }
      for (const ms of DEFAULT_MILESTONES) {
        await setDoc(doc(db, "milestones", ms.id), ms, { merge: true });
      }
      for (const g of DEFAULT_GROWTH) {
        await setDoc(doc(db, "growth", g.id), g, { merge: true });
      }
      for (const gal of DEFAULT_GALLERY) {
        await setDoc(doc(db, "gallery", gal.id), gal, { merge: true });
      }
      await refreshAllData();
      showStatus("success", "Default corporate content synced without touching your daily progress logs.");
    } catch (e) {
      console.error(e);
      showStatus("error", "Could not populate database. Please check permissions.");
    } finally {
      setSaving(false);
    }
  };

  const validateOptionalUrl = (
    val: string | undefined,
    label: string
  ): string | null => {
    const trimmed = String(val || "").trim();
    if (!trimmed) return "";
    const safe = sanitizeHref(trimmed, "__INVALID__");
    if (safe === "__INVALID__") {
      showStatus("error", `${label} must be a valid https:// or / relative URL.`);
      return null;
    }
    return safe;
  };

  const saveGeneralConfig = async (customMsg?: string) => {
    const shopUrl = validateOptionalUrl(siteConfig.shopUrl, "Shopify Store URL");
    const linkedin = validateOptionalUrl(siteConfig.linkedinUrl, "LinkedIn URL");
    const twitter = validateOptionalUrl(siteConfig.twitterUrl, "X / Twitter URL");
    const instagram = validateOptionalUrl(siteConfig.instagramUrl, "Instagram URL");
    if (shopUrl === null || linkedin === null || twitter === null || instagram === null) return;
    if (
      siteConfig.contactEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(siteConfig.contactEmail.trim())
    ) {
      showStatus("error", "Please enter a valid contact email address.");
      return;
    }
    const mdImg = siteConfig.mdImage?.trim()
      ? sanitizeImageSrc(siteConfig.mdImage, "__INVALID__")
      : "";
    if (mdImg === "__INVALID__") {
      showStatus("error", "Founder portrait must be a valid URL or uploaded image.");
      return;
    }

    const s1Start = Number(siteConfig.series1Start ?? 600);
    const s1Target = Number(siteConfig.series1Target ?? 5000);
    const s2Start = Number(siteConfig.series2Start ?? 5000);
    const s2Target = Number(siteConfig.series2Target ?? 100000);
    if (s1Start < 0 || s1Target <= 0 || s2Start < 0 || s2Target <= 0) {
      showStatus("error", "Series capital targets must be positive numbers.");
      return;
    }

    setSaving(true);
    try {
      await updateSiteConfig({
        ...siteConfig,
        mdImage: mdImg,
        shopUrl,
        linkedinUrl: linkedin,
        twitterUrl: twitter,
        instagramUrl: instagram,
        series1Start: s1Start,
        series1Target: s1Target,
        series2Start: s2Start,
        series2Target: s2Target,
      });
      await refreshConfig();
      showStatus(
        "success",
        customMsg || "All website settings, Series targets, and Founder details saved."
      );
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  const syncSeriesBalanceToNetWorth = async () => {
    const formatted = Math.round(series1Stats.currentBalance).toLocaleString("en-US");
    setSiteConfig((prev) => ({ ...prev, netWorth: formatted }));
    setSaving(true);
    try {
      await updateSiteConfig({ netWorth: formatted });
      await refreshConfig();
      showStatus("success", `Dashboard Net Worth synced to $${formatted}.`);
    } catch (e) {
      console.error(e);
      showStatus("error", "Could not sync Net Worth.");
    } finally {
      setSaving(false);
    }
  };

  const saveMember = async (member: any) => {
    if (!member.name?.trim()) {
      showStatus("error", "Name is required.");
      return;
    }
    const safeLinkedIn = validateOptionalUrl(member.linkedin, "Member LinkedIn URL");
    if (safeLinkedIn === null) return;
    const safeTwitter = validateOptionalUrl(member.twitter, "Member X / Twitter URL");
    if (safeTwitter === null) return;
    const safeImage = member.image?.trim()
      ? sanitizeImageSrc(member.image, "__INVALID__")
      : "";
    if (safeImage === "__INVALID__") {
      showStatus("error", "Profile image must be a valid https:// URL or uploaded photo.");
      return;
    }
    setSaving(true);
    try {
      const id = member.id || doc(collection(db, "team")).id;
      const founder = isFounderMember({ ...member, id });
      const cleanLocation = String(
        member.locationInput !== undefined
          ? member.locationInput
          : getMemberLocation(member)
      ).trim();

      await saveTeamMember(id, {
        name: member.name.trim(),
        role: founder
          ? "Founder"
          : String(member.role || "").trim() || "Team Member",
        bio: member.bio || "",
        image: founder ? safeImage : "",
        initials: getMemberInitials(member),
        badges: cleanLocation ? [cleanLocation] : [],
        email: member.email?.trim() || "",
        linkedin: safeLinkedIn,
        twitter: safeTwitter,
        order: Number(member.order) || 1,
      });
      showStatus("success", `Saved profile for ${member.name}.`);
      setEditingMember(null);
      setTeamMembers(normalizeTeamMembers((await getTeam()) || []));
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save team member.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMember = async (id: string) => {
    setSaving(true);
    try {
      await deleteTeamMember(id);
      showStatus("success", "Team member removed.");
      setTeamMembers((await getTeam()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to remove team member.");
    } finally {
      setSaving(false);
    }
  };

  const saveBrand = async (brand: any) => {
    if (!brand.name?.trim() || !brand.image?.trim()) {
      showStatus("error", "Brand name and image are required.");
      return;
    }
    const safeImage = sanitizeImageSrc(brand.image, "__INVALID__");
    if (safeImage === "__INVALID__") {
      showStatus("error", "Venture cover image must be a valid https:// URL or uploaded image.");
      return;
    }
    const safeLink = validateOptionalUrl(brand.link || "/vision", "Destination Route");
    if (safeLink === null) return;
    setSaving(true);
    try {
      const brandId = brand.id || doc(collection(db, "brands")).id;
      await setDoc(
        doc(db, "brands", brandId),
        {
          name: brand.name.trim(),
          tagline: brand.tagline || "",
          image: safeImage,
          link: safeLink || "/vision",
          desc: brand.desc || "",
          order: Number(brand.order) || 1,
        },
        { merge: true }
      );
      showStatus("success", "Venture updated successfully.");
      setEditingBrand(null);
      setBrands((await getBrands()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save venture.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBrand = async (id: string) => {
    setSaving(true);
    try {
      await deleteBrand(id);
      showStatus("success", "Venture removed.");
      setBrands((await getBrands()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete venture.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveMilestone = async (ms: any) => {
    if (!ms.title?.trim()) {
      showStatus("error", "Milestone title is required.");
      return;
    }
    setSaving(true);
    try {
      const id = ms.id || doc(collection(db, "milestones")).id;
      await saveMilestone(id, {
        title: ms.title.trim(),
        description: ms.description || "",
        date: ms.date || "",
        completed: Boolean(ms.completed),
        order: Number(ms.order) || 1,
      });
      showStatus("success", "Milestone saved.");
      setEditingMilestone(null);
      setMilestones((await getMilestones()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save milestone.");
    } finally {
      setSaving(false);
    }
  };

  const toggleMilestoneStatus = async (ms: any) => {
    setSaving(true);
    try {
      await saveMilestone(ms.id, {
        title: ms.title || "",
        description: ms.description || "",
        date: ms.date || "",
        completed: !ms.completed,
        order: Number(ms.order) || 1,
      });
      showStatus("success", `Updated "${ms.title}".`);
      setMilestones((await getMilestones()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to update milestone.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteMilestone = async (id: string) => {
    setSaving(true);
    try {
      await deleteMilestone(id);
      showStatus("success", "Milestone deleted.");
      setMilestones((await getMilestones()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete milestone.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGrowth = async (pt: any) => {
    if (!pt.month?.trim()) {
      showStatus("error", "Month label is required.");
      return;
    }
    setSaving(true);
    try {
      const id = pt.id || doc(collection(db, "growth")).id;
      await saveGrowthPoint(id, {
        month: pt.month.trim(),
        amount: Number(pt.amount) || 0,
        order: Number(pt.order) || 1,
      });
      showStatus("success", "Revenue entry saved.");
      setEditingGrowth(null);
      setGrowthPoints((await getGrowthData()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save revenue entry.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGrowth = async (id: string) => {
    setSaving(true);
    try {
      await deleteGrowthPoint(id);
      showStatus("success", "Revenue entry removed.");
      setGrowthPoints((await getGrowthData()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete revenue entry.");
    } finally {
      setSaving(false);
    }
  };

  const saveTimeline = async (ev: any) => {
    if (!ev.year?.trim() || !ev.title?.trim()) {
      showStatus("error", "Year and title are required.");
      return;
    }
    setSaving(true);
    try {
      const id = ev.id || doc(collection(db, "timeline")).id;
      await setDoc(
        doc(db, "timeline", id),
        {
          year: ev.year.trim(),
          title: ev.title.trim(),
          desc: ev.desc || "",
          icon: ev.icon || "Milestone",
          status: ev.status || "upcoming",
          order: Number(ev.order) || 1,
        },
        { merge: true }
      );
      showStatus("success", "Roadmap milestone updated.");
      setEditingTimeline(null);
      setTimeline((await getTimeline()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save roadmap milestone.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTimeline = async (id: string) => {
    setSaving(true);
    try {
      await deleteTimelineEvent(id);
      showStatus("success", "Roadmap item deleted.");
      setTimeline((await getTimeline()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete roadmap item.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGallery = async (item: any) => {
    if (!item.title?.trim() || !item.url?.trim()) {
      showStatus("error", "Title and image are required.");
      return;
    }
    const safeUrl = sanitizeImageSrc(item.url, "__INVALID__");
    if (safeUrl === "__INVALID__") {
      showStatus("error", "Gallery image must be a valid https:// URL or uploaded image.");
      return;
    }
    setSaving(true);
    try {
      const id = item.id || doc(collection(db, "gallery")).id;
      await saveGalleryItem(id, {
        title: item.title.trim(),
        category: item.category?.trim() || "Corporate",
        url: safeUrl,
        uploadedAt: item.uploadedAt || new Date().toISOString(),
      });
      showStatus("success", "Gallery item saved.");
      setEditingGallery(null);
      setGalleryItems((await getGallery()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save gallery item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteGallery = async (id: string) => {
    setSaving(true);
    try {
      await deleteGalleryItem(id);
      showStatus("success", "Gallery photo deleted.");
      setGalleryItems((await getGallery()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete gallery photo.");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveTrade = async (entry: Partial<TradeRecord>) => {
    if (!entry.date?.trim() || !entry.entryType) {
      showStatus("error", "Date and entry type are required.");
      return;
    }
    setSaving(true);
    try {
      const id = entry.id || doc(collection(db, "trades")).id;
      await saveTradeRecord(id, {
        date: entry.date.trim(),
        entryType: entry.entryType,
        symbol: String(entry.symbol || "").trim(),
        pnl: entry.entryType === "trade" ? Number(entry.pnl) || 0 : 0,
        amount: entry.entryType !== "trade" ? Number(entry.amount) || 0 : 0,
        notes: String(entry.notes || "").trim(),
        order: Number(entry.order) || trades.length + 1,
      });
      showStatus("success", "Verified ledger record saved.");
      setEditingTrade(null);
      setTrades((await getTrades()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to save ledger entry.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteTrade = async (id: string) => {
    setSaving(true);
    try {
      await deleteTradeRecord(id);
      showStatus("success", "Ledger record removed.");
      setTrades((await getTrades()) || []);
    } catch (e) {
      console.error(e);
      showStatus("error", "Failed to delete ledger record.");
    } finally {
      setSaving(false);
    }
  };

  const filteredGallery = useMemo(() => {
    const q = galleryFilter.trim().toLowerCase();
    if (!q) return galleryItems;
    return galleryItems.filter(
      (item) =>
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.category || "").toLowerCase().includes(q)
    );
  }, [galleryItems, galleryFilter]);

  const visibleDailyEntries = useMemo(() => {
    const list =
      dailySeriesFilter === "all"
        ? dailyEntries
        : dailyEntries.filter((e) => (e.series || "series-1") === dailySeriesFilter);
    return list.slice().sort((a, b) => (b.dayNumber ?? 0) - (a.dayNumber ?? 0));
  }, [dailyEntries, dailySeriesFilter]);

  // Compute live preview balance for the Daily Progress draft form
  const draftPreview = useMemo(() => {
    if (!editingDaily) return null;
    const base =
      editingDaily.series === "series-1" ? series1Stats : series2Stats;
    const absVal = Math.abs(parseFloat(editingDaily.amountAbs || "0")) || 0;
    const signed = editingDaily.outcome === "loss" ? -absVal : absVal;
    const existingOld = editingDaily.id
      ? Number(dailyEntries.find((d) => d.id === editingDaily.id)?.pnl ?? 0)
      : 0;
    const projectedBalance = base.currentBalance - existingOld + signed;
    const pct = Math.max(
      0,
      Math.min(
        100,
        ((projectedBalance - base.startBalance) /
          Math.max(1, base.targetBalance - base.startBalance)) *
          100
      )
    );
    return {
      signed,
      projectedBalance,
      pct,
      targetBalance: base.targetBalance,
    };
  }, [editingDaily, series1Stats, series2Stats, dailyEntries]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Crown className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[68vh] flex items-center justify-center py-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full surface-card p-10 rounded-2xl text-center space-y-6"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto border border-primary/30">
            <Lock className="w-7 h-7 text-primary" />
          </div>
          <div className="space-y-2">
            <h1 className="font-heading text-3xl font-semibold gold-gradient">
              Executive Portal
            </h1>
            <p className="text-zinc-400 text-sm">
              Sign in with your authorized administrator account to manage Daily Progress, Series 1 &amp; 2, and full website content.
            </p>
          </div>
          <Button
            onClick={login}
            size="lg"
            className="w-full h-12 font-semibold gold-glow"
          >
            Sign in with Google
          </Button>
          {error && (
            <p className="text-red-400 text-xs font-medium bg-red-500/10 p-3 rounded-lg border border-red-500/20">
              {error}
            </p>
          )}
        </motion.div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-[68vh] flex items-center justify-center">
        <div className="text-center space-y-5 max-w-md surface-card p-10 rounded-2xl">
          <ShieldCheck className="w-14 h-14 text-red-400 mx-auto" />
          <h2 className="font-heading text-3xl font-semibold">Access Restricted</h2>
          <p className="text-sm text-zinc-400">
            Signed in as <span className="text-primary font-medium">{user.email}</span>.
            Administrator authorization is required to modify company content.
          </p>
          <Button variant="outline" onClick={logout} className="border-white/15">
            Sign Out
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {statusBanner && (
        <div
          className={`p-4 rounded-xl border flex items-center justify-between text-sm font-medium ${
            statusBanner.type === "success"
              ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
              : "bg-red-500/10 border-red-500/30 text-red-300"
          }`}
        >
          <span>{statusBanner.message}</span>
          <button
            onClick={() => setStatusBanner(null)}
            className="text-xs font-semibold px-2 py-1 hover:opacity-75 cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Executive Command Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Full-Control Management Center
          </p>
          <h1 className="font-heading text-3xl md:text-4xl font-semibold gold-gradient mt-1">
            Admin Control Center
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Signed in as <span className="text-zinc-200">{user.email}</span> — update Daily Profit/Loss, Series 1 &amp; 2, Team, Ventures, Gallery, and Site Copy.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            size="sm"
            className="gold-glow gap-1.5 text-xs"
            onClick={() => openNewDailyForm("series-1")}
          >
            <Plus className="w-4 h-4" />
            Log Daily Progress
          </Button>
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-white/15 hover:border-primary/45 text-xs font-medium text-zinc-200 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Dashboard
          </Link>
          <Button
            variant="outline"
            size="sm"
            onClick={seedData}
            disabled={saving}
            className="border-primary/35 text-primary hover:bg-primary/10 gap-1.5 text-xs"
          >
            <Database className="w-3.5 h-3.5" />
            Sync Defaults
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            className="text-zinc-400 hover:text-red-400 gap-1.5 text-xs"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Live Executive Command Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-primary/25 bg-[#0c0c12] p-4 space-y-1.5">
          <p className="text-xs text-zinc-400">Series 01 Live Equity</p>
          <p className="font-mono text-2xl font-semibold text-primary tabular-nums">
            {formatUsdClean(series1Stats.currentBalance)}
          </p>
          <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
            {series1Stats.progressPct.toFixed(1)}% of {formatUsdClean(series1Stats.targetBalance)} ·{" "}
            <span className={series1Stats.totalPnl >= 0 ? "text-emerald-400" : "text-rose-400"}>
              {formatSignedUsd(series1Stats.totalPnl)}
            </span>
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b0b0f] p-4 space-y-1.5">
          <p className="text-xs text-zinc-400">Daily Sessions Logged</p>
          <p className="font-mono text-2xl font-semibold text-zinc-100 tabular-nums">
            {series1Stats.daysLogged} Days
          </p>
          <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
            {series1Stats.profitDays} Profit · {series1Stats.lossDays} Loss
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b0b0f] p-4 space-y-1.5">
          <p className="text-xs text-zinc-400">Series 02 ({siteConfig.series2Status || "Upcoming"})</p>
          <p className="font-mono text-xl sm:text-2xl font-semibold text-zinc-100 tabular-nums">
            $5K → $100K
          </p>
          <p className="text-[11px] text-zinc-400 truncate">
            {series2Stats.daysLogged > 0
              ? `${series2Stats.daysLogged} days · ${formatUsdClean(series2Stats.currentBalance)}`
              : "Upcoming capital expansion"}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#0b0b0f] p-4 space-y-1.5">
          <p className="text-xs text-zinc-400">Database Inventory</p>
          <p className="font-mono text-xl sm:text-2xl font-semibold text-zinc-100 tabular-nums">
            {teamMembers.length} Team · {brands.length} Ventures
          </p>
          <p className="font-mono text-[11px] text-zinc-400 tabular-nums">
            {milestones.filter((m) => m.completed).length}/{milestones.length} Milestones · {galleryItems.length} Photos
          </p>
        </div>
      </div>

      <Tabs value={activeTab} className="w-full" onValueChange={setActiveTab}>
        <TabsList className="bg-[#111114] border border-white/10 p-1.5 h-auto flex-wrap gap-1 mb-8 w-full justify-start">
          <TabsTrigger
            value="daily"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Daily Progress (Series 1 &amp; 2)
          </TabsTrigger>
          <TabsTrigger
            value="series"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Series 1 &amp; 2 Config
          </TabsTrigger>
          <TabsTrigger
            value="general"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Company, Hero &amp; Mission
          </TabsTrigger>
          <TabsTrigger
            value="team"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Team Profiles
          </TabsTrigger>
          <TabsTrigger
            value="brands"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Ventures
          </TabsTrigger>
          <TabsTrigger
            value="progress"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Financials &amp; Ledger
          </TabsTrigger>
          <TabsTrigger
            value="timeline"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Roadmap
          </TabsTrigger>
          <TabsTrigger
            value="gallery"
            className="data-[state=active]:bg-primary data-[state=active]:text-black px-4 py-2 rounded-md font-semibold text-xs whitespace-nowrap"
          >
            Gallery
          </TabsTrigger>
        </TabsList>

        {/* 1. DAILY PROGRESS TAB (Series 1 & Series 2 Profit/Loss Logger) */}
        <TabsContent value="daily" className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-2xl font-semibold">
                Daily Progress &amp; Profit / Loss Logger
              </h2>
              <p className="text-sm text-zinc-400">
                Record and manage daily profit or loss entries.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                className="gold-glow gap-1.5"
                onClick={() => openNewDailyForm("series-1")}
              >
                <Plus className="w-4 h-4" />
                Add Series 1 Day
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="border-primary/35 text-primary hover:bg-primary/10 gap-1.5"
                onClick={syncSeriesBalanceToNetWorth}
                disabled={saving}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Sync Balance to Net Worth
              </Button>
            </div>
          </div>

          {editingDaily && (
            <Card className="surface-card border-primary/40">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  {editingDaily.id
                    ? `Edit Day ${editingDaily.dayNumber}`
                    : `Log New Daily Progress (Day ${editingDaily.dayNumber})`}
                </CardTitle>
                <CardDescription className="text-zinc-400">
                  Choose Profit or Loss and enter the dollar amount. Balance and percentage update automatically.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Series</label>
                    <select
                      className="flex h-10 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-sm text-zinc-100"
                      value={editingDaily.series}
                      onChange={(e) =>
                        setEditingDaily({
                          ...editingDaily,
                          series: e.target.value as "series-1" | "series-2",
                        })
                      }
                    >
                      <option value="series-1">Series 01 ($600 → $5K)</option>
                      <option value="series-2">Series 02 ($5K → $100K)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Date</label>
                    <Input
                      type="date"
                      value={editingDaily.date}
                      onChange={(e) =>
                        setEditingDaily({ ...editingDaily, date: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Day Number</label>
                    <Input
                      type="number"
                      min={1}
                      value={editingDaily.dayNumber}
                      onChange={(e) =>
                        setEditingDaily({
                          ...editingDaily,
                          dayNumber: parseInt(e.target.value, 10) || 1,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      Result Type &amp; Amount ($)
                    </label>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setEditingDaily({ ...editingDaily, outcome: "profit" })
                        }
                        className={`px-3 h-10 rounded-md text-xs font-semibold border transition-colors cursor-pointer shrink-0 flex items-center gap-1 ${
                          editingDaily.outcome === "profit"
                            ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                            : "bg-zinc-900 border-white/10 text-zinc-400"
                        }`}
                      >
                        <TrendingUp className="w-3.5 h-3.5" />
                        + Profit
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingDaily({ ...editingDaily, outcome: "loss" })
                        }
                        className={`px-3 h-10 rounded-md text-xs font-semibold border transition-colors cursor-pointer shrink-0 flex items-center gap-1 ${
                          editingDaily.outcome === "loss"
                            ? "bg-rose-500/20 border-rose-400 text-rose-300"
                            : "bg-zinc-900 border-white/10 text-zinc-400"
                        }`}
                      >
                        <TrendingDown className="w-3.5 h-3.5" />
                        - Loss
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      {editingDaily.outcome === "profit" ? "Profit Amount ($)" : "Loss Amount ($)"}
                    </label>
                    <Input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="e.g. 65.50"
                      value={editingDaily.amountAbs}
                      onChange={(e) =>
                        setEditingDaily({ ...editingDaily, amountAbs: e.target.value })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      Trades Taken (optional)
                    </label>
                    <Input
                      type="number"
                      min={0}
                      value={editingDaily.tradesCount}
                      onChange={(e) =>
                        setEditingDaily({
                          ...editingDaily,
                          tradesCount: parseInt(e.target.value, 10) || 0,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Wins (optional)</label>
                    <Input
                      type="number"
                      min={0}
                      value={editingDaily.winsCount}
                      onChange={(e) =>
                        setEditingDaily({
                          ...editingDaily,
                          winsCount: parseInt(e.target.value, 10) || 0,
                        })
                      }
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Losses (optional)</label>
                    <Input
                      type="number"
                      min={0}
                      value={editingDaily.lossesCount}
                      onChange={(e) =>
                        setEditingDaily({
                          ...editingDaily,
                          lossesCount: parseInt(e.target.value, 10) || 0,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Session Note (optional)
                  </label>
                  <Input
                    placeholder="e.g. Disciplined London session risk management"
                    value={editingDaily.notes}
                    onChange={(e) =>
                      setEditingDaily({ ...editingDaily, notes: e.target.value })
                    }
                  />
                </div>

                {draftPreview && (
                  <div className="rounded-xl border border-primary/25 bg-black/50 p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
                    <div className="space-y-0.5">
                      <p className="text-zinc-400">Live Projection After Save</p>
                      <p className="font-mono text-sm text-zinc-100 tabular-nums">
                        Session:{" "}
                        <span
                          className={
                            draftPreview.signed >= 0 ? "text-emerald-400" : "text-rose-400"
                          }
                        >
                          {formatSignedUsd(draftPreview.signed)}
                        </span>{" "}
                        → Balance:{" "}
                        <span className="text-primary font-semibold">
                          {formatUsdClean(draftPreview.projectedBalance)}
                        </span>
                      </p>
                    </div>
                    <p className="font-mono text-primary font-semibold tabular-nums">
                      {draftPreview.pct.toFixed(1)}% of{" "}
                      {formatUsdClean(draftPreview.targetBalance)} Target
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <Button
                    className="gold-glow flex-1"
                    onClick={handleSaveDaily}
                    disabled={saving}
                  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Daily Progress
                  </Button>
                  <Button variant="ghost" onClick={() => setEditingDaily(null)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="inline-flex items-center gap-1 p-1 rounded-xl border border-white/10 bg-[#0b0b0f]">
              {(
                [
                  { id: "all", label: `All (${dailyEntries.length})` },
                  { id: "series-1", label: `Series 01 (${series1Stats.daysLogged})` },
                  { id: "series-2", label: `Series 02 (${series2Stats.daysLogged})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDailySeriesFilter(f.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    dailySeriesFilter === f.id
                      ? "bg-primary text-black font-semibold"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <Button
              size="sm"
              variant="outline"
              className="border-white/15 text-xs"
              onClick={() => openNewDailyForm("series-2")}
            >
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Series 02 Day
            </Button>
          </div>

          {visibleDailyEntries.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-white/15 text-center space-y-4">
              <Calendar className="w-8 h-8 text-primary/70 mx-auto" />
              <div className="space-y-1">
                <p className="text-sm font-medium text-zinc-200">
                  No daily profit/loss sessions logged yet
                </p>
                <p className="text-xs text-zinc-400">
                  Click &ldquo;Add Series 1 Day&rdquo; to record a daily trading session log.
                </p>
              </div>
              <Button className="gold-glow" onClick={() => openNewDailyForm("series-1")}>
                <Plus className="w-4 h-4 mr-2" />
                Log Day 01 Now
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {visibleDailyEntries.map((entry) => {
                const pnl = Number(entry.pnl) || 0;
                const isProfit = pnl >= 0;
                return (
                  <Card key={entry.id} className="surface-card border-white/10">
                    <CardContent className="p-4 flex items-center justify-between gap-4">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                          <span className="text-primary font-semibold">
                            {entry.series === "series-2" ? "S2" : "S1"} · Day {entry.dayNumber}
                          </span>
                          <span className="text-zinc-500">·</span>
                          <span className="text-zinc-400">{entry.date}</span>
                        </div>
                        <p
                          className={`font-mono text-xl font-semibold tabular-nums ${
                            isProfit ? "text-emerald-400" : "text-rose-400"
                          }`}
                        >
                          {formatSignedUsd(pnl)}
                        </p>
                        {(entry.tradesCount || entry.notes) && (
                          <p className="text-xs text-zinc-400 truncate">
                            {entry.tradesCount ? `${entry.tradesCount} trades (${entry.winsCount || 0}W/${entry.lossesCount || 0}L)` : ""}
                            {entry.tradesCount && entry.notes ? " · " : ""}
                            {entry.notes || ""}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-1 shrink-0">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-zinc-400 hover:text-primary"
                          onClick={() => openEditDailyForm(entry)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-zinc-400 hover:text-red-400"
                          onClick={() => handleDeleteDaily(entry.id)}
                          disabled={saving}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* 2. SERIES 1 & UPCOMING SERIES 2 CONFIG TAB */}
        <TabsContent value="series" className="space-y-6">
          <Card className="surface-card border-white/10">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">
                Series 01 ($600 → $5K) &amp; Upcoming Series 02 ($5K → $100K)
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Customize titles, starting equity, targets, status badges, and launch notes shown on both the Homepage and Progress Dashboard.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
              {/* Series 01 Settings */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">
                  Series 01 Configuration
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Series 01 Title</label>
                    <Input
                      value={siteConfig.series1Title}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, series1Title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Series 01 Status</label>
                    <Input
                      placeholder="Active"
                      value={siteConfig.series1Status}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, series1Status: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Starting Capital ($)</label>
                    <Input
                      type="number"
                      value={siteConfig.series1Start}
                      onChange={(e) =>
                        setSiteConfig({
                          ...siteConfig,
                          series1Start: parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Target Capital ($)</label>
                    <Input
                      type="number"
                      value={siteConfig.series1Target}
                      onChange={(e) =>
                        setSiteConfig({
                          ...siteConfig,
                          series1Target: parseFloat(e.target.value) || 5000,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Series 01 Description</label>
                  <Textarea
                    value={siteConfig.series1Subtitle}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, series1Subtitle: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Upcoming Series 02 Settings */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">
                  Upcoming Series 02 Configuration ($5K → $100K)
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Series 02 Title</label>
                    <Input
                      value={siteConfig.series2Title}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, series2Title: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Series 02 Status</label>
                    <Input
                      placeholder="Upcoming"
                      value={siteConfig.series2Status}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, series2Status: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Starting Capital ($)</label>
                    <Input
                      type="number"
                      value={siteConfig.series2Start}
                      onChange={(e) =>
                        setSiteConfig({
                          ...siteConfig,
                          series2Start: parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Target Capital ($)</label>
                    <Input
                      type="number"
                      value={siteConfig.series2Target}
                      onChange={(e) =>
                        setSiteConfig({
                          ...siteConfig,
                          series2Target: parseFloat(e.target.value) || 100000,
                        })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Series 02 Description</label>
                  <Textarea
                    value={siteConfig.series2Subtitle}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, series2Subtitle: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Series 02 Launch / Milestone Note</label>
                  <Input
                    value={siteConfig.series2Note}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, series2Note: e.target.value })
                    }
                  />
                </div>
              </div>

              <Button
                className="gold-glow w-full h-11 font-semibold"
                onClick={() => saveGeneralConfig("Series 01 & Upcoming Series 02 configuration updated.")}
                disabled={saving}
              >
                <Save className="w-4 h-4 mr-2" /> Save Series 1 &amp; 2 Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 3. Company, Hero & Mission Tab */}
        <TabsContent value="general" className="space-y-6">
          <Card className="surface-card border-white/10">
            <CardHeader>
              <CardTitle className="font-heading text-2xl">
                Company Identity, Hero, Mission &amp; Founder
              </CardTitle>
              <CardDescription className="text-zinc-400">
                Updates Navbar, Hero, Mission &amp; Vision pages, Founder spotlight, and Footer globally.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Company Name</label>
                  <Input
                    value={siteConfig.companyName}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, companyName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Tagline</label>
                  <Input
                    value={siteConfig.tagline}
                    onChange={(e) => setSiteConfig({ ...siteConfig, tagline: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Hero Eyebrow Label</label>
                  <Input
                    value={siteConfig.heroEyebrow}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, heroEyebrow: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Hero Headline</label>
                  <Input
                    value={siteConfig.heroTitle}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, heroTitle: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">Hero Subtitle</label>
                <Textarea
                  value={siteConfig.heroSubtitle}
                  onChange={(e) =>
                    setSiteConfig({ ...siteConfig, heroSubtitle: e.target.value })
                  }
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Mission Page Headline</label>
                  <Input
                    value={siteConfig.missionHeadline}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, missionHeadline: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Vision Page Headline</label>
                  <Input
                    value={siteConfig.visionHeadline}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, visionHeadline: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Mission Statement</label>
                  <Textarea
                    value={siteConfig.mission}
                    onChange={(e) => setSiteConfig({ ...siteConfig, mission: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Vision Statement</label>
                  <Textarea
                    value={siteConfig.vision}
                    onChange={(e) => setSiteConfig({ ...siteConfig, vision: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-medium text-zinc-300">
                    Global Corridors (separate with ·)
                  </label>
                  <Input
                    value={siteConfig.globalCorridors}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, globalCorridors: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <h4 className="font-semibold text-sm text-primary">Founder Spotlight</h4>
                <ImageField
                  label="Founder Portrait Photo (MD JOY HOSSEN)"
                  value={siteConfig.mdImage || ""}
                  onChange={(val) => setSiteConfig({ ...siteConfig, mdImage: val })}
                  onErrorMsg={(msg) => showStatus("error", msg)}
                  aspectClass="w-20 h-20"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Founder Name</label>
                    <Input
                      value={siteConfig.mdName}
                      onChange={(e) => setSiteConfig({ ...siteConfig, mdName: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Title</label>
                    <Input
                      value={siteConfig.mdRole}
                      onChange={(e) => setSiteConfig({ ...siteConfig, mdRole: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Portrait Caption Quote</label>
                    <Input
                      value={siteConfig.mdQuote}
                      onChange={(e) => setSiteConfig({ ...siteConfig, mdQuote: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Executive Statement Quote</label>
                    <Input
                      value={siteConfig.mdBannerQuote}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, mdBannerQuote: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <h4 className="font-semibold text-sm text-primary">Dashboard Metrics &amp; Contact</h4>
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Total Revenue ($)</label>
                    <Input
                      value={siteConfig.totalRevenue}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, totalRevenue: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Net Worth ($)</label>
                    <Input
                      value={siteConfig.netWorth}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, netWorth: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Valuation Target ($)</label>
                    <Input
                      value={siteConfig.valuationTarget}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, valuationTarget: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Growth Multiplier</label>
                    <Input
                      value={siteConfig.multiplier}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, multiplier: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Mission Phase</label>
                    <Input
                      value={siteConfig.status}
                      onChange={(e) => setSiteConfig({ ...siteConfig, status: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Planned Units</label>
                    <Input
                      value={siteConfig.activeUnits}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, activeUnits: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Contact Email</label>
                    <Input
                      value={siteConfig.contactEmail}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, contactEmail: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Company LinkedIn URL</label>
                    <Input
                      placeholder="https://linkedin.com/company/..."
                      value={siteConfig.linkedinUrl}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, linkedinUrl: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">X / Twitter URL</label>
                    <Input
                      placeholder="https://x.com/..."
                      value={siteConfig.twitterUrl}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, twitterUrl: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Instagram URL</label>
                    <Input
                      placeholder="https://instagram.com/..."
                      value={siteConfig.instagramUrl}
                      onChange={(e) =>
                        setSiteConfig({ ...siteConfig, instagramUrl: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-semibold text-sm text-primary inline-flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4" />
                    Shopify Store Connection (Subdomain)
                  </h4>
                  {sanitizeHref(siteConfig.shopUrl, "") && (
                    <a
                      href={sanitizeHref(siteConfig.shopUrl, "")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
                    >
                      Open Storefront
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    Official Shopify Store URL (Leave empty to hide store links)
                  </label>
                  <Input
                    placeholder="https://shop.globaleliteteam.site"
                    value={siteConfig.shopUrl}
                    onChange={(e) =>
                      setSiteConfig({ ...siteConfig, shopUrl: e.target.value })
                    }
                  />
                </div>

                <div className="rounded-xl border border-primary/20 bg-primary/[0.04] p-4 space-y-2 text-xs text-zinc-300 leading-relaxed">
                  <p className="font-semibold text-primary">
                    How to connect Shopify to shop.globaleliteteam.site:
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-zinc-400">
                    <li>
                      Open your domain DNS panel (Cloudflare / Namecheap / GoDaddy) and add a{" "}
                      <span className="text-zinc-200 font-mono">CNAME</span> record: Host{" "}
                      <span className="text-zinc-200 font-mono">shop</span> → Target{" "}
                      <span className="text-zinc-200 font-mono">shops.myshopify.com</span>.
                    </li>
                    <li>
                      In Shopify Admin, go to{" "}
                      <span className="text-zinc-200">Settings → Domains → Connect existing domain</span>{" "}
                      and enter <span className="text-zinc-200 font-mono">shop.globaleliteteam.site</span>.
                    </li>
                    <li>
                      Save your live store URL above — it automatically updates the Navigation Bar, Core Ventures section, and Footer.
                    </li>
                  </ol>
                </div>
              </div>

              <Button
                className="gold-glow w-full h-11 font-semibold"
                onClick={() => saveGeneralConfig()}
                disabled={saving}
              >
                <Save className="w-4 h-4 mr-2" /> Save Company Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 4. Team Profiles Tab */}
        <TabsContent value="team" className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="font-heading text-2xl font-semibold">Team Member Profiles</h3>
              <p className="text-sm text-zinc-400">
                Manage Founder (MD JOY HOSSEN) and core Team Members.
              </p>
            </div>
            <Button
              size="sm"
              className="gold-glow"
              onClick={() =>
                setEditingMember({
                  name: "",
                  role: "Team Member",
                  bio: "",
                  image: "",
                  initials: "",
                  badges: [],
                  email: "",
                  linkedin: "",
                  twitter: "",
                  order: teamMembers.length + 1,
                })
              }
            >
              <Plus className="w-4 h-4 mr-2" /> Add Team Member
            </Button>
          </div>

          {editingMember && (
            <Card className="surface-card border-primary/35">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  {editingMember.id ? `Edit ${editingMember.name}` : "New Team Member"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                  {isFounderMember(editingMember) && (
                  <ImageField
                    label="Founder Profile Photo"
                    value={editingMember.image || ""}
                    onChange={(val) => setEditingMember({ ...editingMember, image: val })}
                    onErrorMsg={(msg) => showStatus("error", msg)}
                    aspectClass="w-16 h-16"
                  />
                )}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Full Name</label>
                    <Input
                      placeholder="Full Name"
                      value={editingMember.name}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Role / Status</label>
                    <Input
                      placeholder="e.g. Operations Team or Future Team Member"
                      value={
                        isFounderMember(editingMember)
                          ? "Founder"
                          : editingMember.role || "Team Member"
                      }
                      disabled={isFounderMember(editingMember)}
                      className={isFounderMember(editingMember) ? "opacity-75" : ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, role: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      Country / Location (optional)
                    </label>
                    <Input
                      placeholder="e.g. Saudi Arabia"
                      value={
                        editingMember.locationInput !== undefined
                          ? editingMember.locationInput
                          : getMemberLocation(editingMember)
                      }
                      onChange={(e) =>
                        setEditingMember({
                          ...editingMember,
                          locationInput: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Display Order</label>
                    <Input
                      type="number"
                      value={editingMember.order}
                      onChange={(e) =>
                        setEditingMember({
                          ...editingMember,
                          order: parseInt(e.target.value, 10) || 1,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">Email (optional)</label>
                    <Input
                      placeholder="name@elitegroup.global"
                      value={editingMember.email || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      LinkedIn URL (optional)
                    </label>
                    <Input
                      placeholder="https://linkedin.com/in/..."
                      value={editingMember.linkedin || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, linkedin: e.target.value })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-zinc-300">
                      X / Twitter URL (optional)
                    </label>
                    <Input
                      placeholder="https://x.com/..."
                      value={editingMember.twitter || ""}
                      onChange={(e) =>
                        setEditingMember({ ...editingMember, twitter: e.target.value })
                      }
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">Short Note (optional)</label>
                  <Textarea
                    placeholder="Team member note..."
                    value={editingMember.bio || ""}
                    onChange={(e) =>
                      setEditingMember({ ...editingMember, bio: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    className="gold-glow flex-1"
                    onClick={() => saveMember(editingMember)}
                    disabled={saving}
                  >
                    Save Profile
                  </Button>
                  <Button variant="ghost" onClick={() => setEditingMember(null)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {teamMembers.length === 0 ? (
            <div className="p-10 rounded-2xl border border-dashed border-white/15 text-center space-y-4">
              <p className="text-sm text-zinc-400">
                No custom team profiles stored in the database yet.
              </p>
              <Button
                variant="outline"
                onClick={seedData}
                disabled={saving}
                className="border-primary/35 text-primary"
              >
                Load Default Team Profiles to Edit
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {teamMembers.map((member) => {
                const founder = isFounderMember(member);
                const location = getMemberLocation(member);
                const memberPhoto = founder
                  ? sanitizeImageSrc(member.image || getDefaultMemberPortrait(member))
                  : "";
                return (
                  <Card key={member.id} className="surface-card border-white/10">
                    <CardContent className="p-5 flex items-center gap-4">
                      {memberPhoto ? (
                        <img
                          src={memberPhoto}
                          alt={member.name}
                          className="w-12 h-12 rounded-xl border border-primary/40 object-cover object-top shrink-0"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div
                          className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${
                            founder
                              ? "border-primary/40 bg-primary/10 text-primary"
                              : "border-white/15 bg-white/[0.03] text-zinc-200"
                          }`}
                        >
                          <span className="font-heading text-sm font-semibold">
                            {getMemberInitials(member)}
                          </span>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-zinc-100 truncate">{member.name}</p>
                        <p className={`text-xs truncate ${founder || member.role === "Operations Team" ? "text-primary" : "text-zinc-400"}`}>
                          {founder ? "Founder" : member.role || "Team Member"}
                          {location ? ` · ${location}` : ""}
                        </p>
                        {member.bio && (
                          <p className="text-xs text-zinc-500 mt-1 truncate">{member.bio}</p>
                        )}
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-zinc-400 hover:text-primary"
                          onClick={() => setEditingMember(member)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8 text-zinc-400 hover:text-red-400"
                          onClick={() => handleDeleteMember(member.id)}
                          disabled={saving}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        {/* 5. Ventures / Brands Tab */}
        <TabsContent value="brands" className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="font-heading text-2xl font-semibold">Core Ventures</h3>
              <p className="text-sm text-zinc-400">
                Manage operating brands displayed on the homepage.
              </p>
            </div>
            <Button
              size="sm"
              className="gold-glow"
              onClick={() =>
                setEditingBrand({
                  name: "",
                  tagline: "",
                  image: "",
                  link: "/vision",
                  desc: "",
                  order: brands.length + 1,
                })
              }
            >
              <Plus className="w-4 h-4 mr-2" /> Add Venture
            </Button>
          </div>

          {editingBrand && (
            <Card className="surface-card border-primary/35">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  {editingBrand.id ? "Edit Venture" : "New Venture"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ImageField
                  label="Venture Cover Image"
                  value={editingBrand.image || ""}
                  onChange={(val) => setEditingBrand({ ...editingBrand, image: val })}
                  onErrorMsg={(msg) => showStatus("error", msg)}
                  aspectClass="w-28 h-20"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Brand Name"
                    value={editingBrand.name}
                    onChange={(e) => setEditingBrand({ ...editingBrand, name: e.target.value })}
                  />
                  <Input
                    placeholder="Category / Tagline"
                    value={editingBrand.tagline}
                    onChange={(e) => setEditingBrand({ ...editingBrand, tagline: e.target.value })}
                  />
                  <Input
                    placeholder="Destination Route (e.g. /vision)"
                    value={editingBrand.link || ""}
                    onChange={(e) => setEditingBrand({ ...editingBrand, link: e.target.value })}
                  />
                  <Input
                    type="number"
                    placeholder="Order"
                    value={editingBrand.order}
                    onChange={(e) =>
                      setEditingBrand({
                        ...editingBrand,
                        order: parseInt(e.target.value, 10) || 1,
                      })
                    }
                  />
                </div>
                <Textarea
                  placeholder="Description"
                  value={editingBrand.desc}
                  onChange={(e) => setEditingBrand({ ...editingBrand, desc: e.target.value })}
                />
                <div className="flex gap-3">
                  <Button
                    className="gold-glow flex-1"
                    onClick={() => saveBrand(editingBrand)}
                    disabled={saving}
                  >
                    Save Venture
                  </Button>
                  <Button variant="ghost" onClick={() => setEditingBrand(null)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-3 gap-6">
            {brands.map((brand) => (
              <Card key={brand.id} className="surface-card border-white/10 overflow-hidden">
                <img
                  src={sanitizeImageSrc(brand.image, LOCAL_ASSETS.corporateHq)}
                  className="w-full h-36 object-cover"
                  alt={brand.name}
                  referrerPolicy="no-referrer"
                />
                <CardContent className="p-5 space-y-2">
                  <p className="text-xs text-primary font-medium">{brand.tagline}</p>
                  <p className="font-heading text-xl font-semibold">{brand.name}</p>
                  <div className="flex justify-end gap-2 pt-3 border-t border-white/10">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-zinc-400 hover:text-primary"
                      onClick={() => setEditingBrand(brand)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-zinc-400 hover:text-red-400"
                      onClick={() => handleDeleteBrand(brand.id)}
                      disabled={saving}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* 6. Financials, Milestones & Ledger Tab */}
        <TabsContent value="progress" className="space-y-10">
          {/* Revenue Growth Points */}
          <div className="space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h3 className="font-heading text-2xl font-semibold">Monthly Revenue Chart</h3>
                <p className="text-sm text-zinc-400">
                  Edit historical monthly data points displayed on the Progress Dashboard.
                </p>
              </div>
              <Button
                size="sm"
                className="gold-glow"
                onClick={() =>
                  setEditingGrowth({ month: "", amount: 0, order: growthPoints.length + 1 })
                }
              >
                <Plus className="w-4 h-4 mr-2" /> Add Month
              </Button>
            </div>

            {editingGrowth && (
              <Card className="surface-card border-primary/35">
                <CardContent className="p-6 space-y-4">
                  <div className="grid sm:grid-cols-3 gap-4">
                    <Input
                      placeholder="Month (e.g. Aug)"
                      value={editingGrowth.month}
                      onChange={(e) =>
                        setEditingGrowth({ ...editingGrowth, month: e.target.value })
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Revenue ($)"
                      value={editingGrowth.amount}
                      onChange={(e) =>
                        setEditingGrowth({
                          ...editingGrowth,
                          amount: parseFloat(e.target.value) || 0,
                        })
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Order"
                      value={editingGrowth.order}
                      onChange={(e) =>
                        setEditingGrowth({
                          ...editingGrowth,
                          order: parseInt(e.target.value, 10) || 1,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button
                      className="gold-glow flex-1"
                      onClick={() => handleSaveGrowth(editingGrowth)}
                      disabled={saving}
                    >
                      Save Entry
                    </Button>
                    <Button variant="ghost" onClick={() => setEditingGrowth(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
              {growthPoints.map((pt) => (
                <Card key={pt.id} className="surface-card border-white/10">
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <p className="text-xs text-zinc-400">{pt.month}</p>
                      <p className="font-mono text-lg font-semibold text-primary tabular-nums">
                        ${pt.amount}
                      </p>
                    </div>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => setEditingGrowth(pt)}
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-400"
                        onClick={() => handleDeleteGrowth(pt.id)}
                        disabled={saving}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h3 className="font-heading text-2xl font-semibold">Operational Milestones</h3>
                <p className="text-sm text-zinc-400">
                  Click any milestone to toggle completion status.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="border-primary/35 text-primary"
                onClick={() =>
                  setEditingMilestone({
                    title: "",
                    description: "",
                    date: "",
                    completed: false,
                    order: milestones.length + 1,
                  })
                }
              >
                <Plus className="w-4 h-4 mr-2" /> Add Milestone
              </Button>
            </div>

            {editingMilestone && (
              <Card className="surface-card border-primary/35">
                <CardContent className="p-6 space-y-4">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Input
                      placeholder="Milestone Title"
                      value={editingMilestone.title}
                      onChange={(e) =>
                        setEditingMilestone({ ...editingMilestone, title: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Date (e.g. Q4 2026)"
                      value={editingMilestone.date}
                      onChange={(e) =>
                        setEditingMilestone({ ...editingMilestone, date: e.target.value })
                      }
                    />
                    <Input
                      type="number"
                      placeholder="Order"
                      value={editingMilestone.order}
                      onChange={(e) =>
                        setEditingMilestone({
                          ...editingMilestone,
                          order: parseInt(e.target.value, 10) || 1,
                        })
                      }
                    />
                  </div>
                  <Textarea
                    placeholder="Description"
                    value={editingMilestone.description}
                    onChange={(e) =>
                      setEditingMilestone({ ...editingMilestone, description: e.target.value })
                    }
                  />
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(editingMilestone.completed)}
                      onChange={(e) =>
                        setEditingMilestone({ ...editingMilestone, completed: e.target.checked })
                      }
                    />
                    <span>Completed</span>
                  </label>
                  <div className="flex gap-3">
                    <Button
                      className="gold-glow flex-1"
                      onClick={() => handleSaveMilestone(editingMilestone)}
                      disabled={saving}
                    >
                      Save Milestone
                    </Button>
                    <Button variant="ghost" onClick={() => setEditingMilestone(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {milestones.map((ms) => (
                <Card key={ms.id} className="surface-card border-white/10">
                  <CardContent className="p-5 flex items-center justify-between gap-4">
                    <button
                      onClick={() => toggleMilestoneStatus(ms)}
                      className="flex items-center gap-3.5 text-left flex-1 group cursor-pointer"
                      disabled={saving}
                    >
                      {ms.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-zinc-500 group-hover:text-primary shrink-0" />
                      )}
                      <div>
                        <p className="font-semibold text-sm">{ms.title}</p>
                        <p className="text-xs text-zinc-400">{ms.description}</p>
                        {ms.date && (
                          <p className="text-[11px] font-mono text-primary mt-0.5">{ms.date}</p>
                        )}
                      </div>
                    </button>
                    <div className="flex gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditingMilestone(ms)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-red-400"
                        onClick={() => handleDeleteMilestone(ms.id)}
                        disabled={saving}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Verified Trading Ledger */}
          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex flex-wrap justify-between items-center gap-4">
              <div>
                <h3 className="font-heading text-2xl font-semibold">
                  Verified Trading Performance Ledger
                </h3>
                <p className="text-sm text-zinc-400">
                  Log verified deposits, withdrawals, or individual closed trades shown transparently on the Progress Dashboard.
                </p>
              </div>
              <Button
                size="sm"
                variant="outline"
                className="border-primary/35 text-primary"
                onClick={() =>
                  setEditingTrade({
                    date: new Date().toISOString().slice(0, 10),
                    entryType: "trade",
                    symbol: "",
                    pnl: 0,
                    amount: 0,
                    notes: "",
                    order: trades.length + 1,
                  })
                }
              >
                <Plus className="w-4 h-4 mr-2" /> Add Ledger Entry
              </Button>
            </div>

            {editingTrade && (
              <Card className="surface-card border-primary/35">
                <CardContent className="p-6 space-y-4">
                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <Input
                      placeholder="Date (YYYY-MM-DD)"
                      value={editingTrade.date || ""}
                      onChange={(e) => setEditingTrade({ ...editingTrade, date: e.target.value })}
                    />
                    <select
                      className="flex h-10 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-sm text-zinc-100"
                      value={editingTrade.entryType || "trade"}
                      onChange={(e) =>
                        setEditingTrade({
                          ...editingTrade,
                          entryType: e.target.value as TradeRecord["entryType"],
                        })
                      }
                    >
                      <option value="trade">Trade</option>
                      <option value="deposit">Deposit</option>
                      <option value="withdrawal">Withdrawal</option>
                    </select>
                    <Input
                      placeholder="Instrument / Reference"
                      value={editingTrade.symbol || ""}
                      onChange={(e) => setEditingTrade({ ...editingTrade, symbol: e.target.value })}
                    />
                    {editingTrade.entryType === "trade" ? (
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="P&L ($)"
                        value={editingTrade.pnl ?? 0}
                        onChange={(e) =>
                          setEditingTrade({
                            ...editingTrade,
                            pnl: parseFloat(e.target.value) || 0,
                          })
                        }
                      />
                    ) : (
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="Amount ($)"
                        value={editingTrade.amount ?? 0}
                        onChange={(e) =>
                          setEditingTrade({
                            ...editingTrade,
                            amount: parseFloat(e.target.value) || 0,
                          })
                        }
                      />
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Input
                      placeholder="Notes (optional)"
                      value={editingTrade.notes || ""}
                      onChange={(e) => setEditingTrade({ ...editingTrade, notes: e.target.value })}
                    />
                    <Input
                      type="number"
                      placeholder="Order"
                      value={editingTrade.order ?? 1}
                      onChange={(e) =>
                        setEditingTrade({
                          ...editingTrade,
                          order: parseInt(e.target.value, 10) || 1,
                        })
                      }
                    />
                  </div>
                  <div className="flex gap-3">
                    <Button
                      className="gold-glow flex-1"
                      onClick={() => handleSaveTrade(editingTrade)}
                      disabled={saving}
                    >
                      Save Ledger Entry
                    </Button>
                    <Button variant="ghost" onClick={() => setEditingTrade(null)}>
                      Cancel
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              {trades.map((tr) => (
                <Card key={tr.id} className="surface-card border-white/10">
                  <CardContent className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-primary">
                        {tr.date} · {tr.entryType.toUpperCase()}
                      </p>
                      <p className="text-sm font-semibold text-zinc-100 truncate">
                        {tr.symbol || "Ledger Record"} — $
                        {tr.entryType === "trade" ? Number(tr.pnl ?? 0) : Number(tr.amount ?? 0)}
                      </p>
                      {tr.notes && <p className="text-xs text-zinc-400 truncate">{tr.notes}</p>}
                    </div>
                    <div className="flex gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8"
                        onClick={() => setEditingTrade(tr)}
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-400"
                        onClick={() => handleDeleteTrade(tr.id)}
                        disabled={saving}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* 7. Roadmap Tab */}
        <TabsContent value="timeline" className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="font-heading text-2xl font-semibold">Corporate Roadmap</h3>
              <p className="text-sm text-zinc-400">
                Manage multi-year phases displayed on the Timeline page.
              </p>
            </div>
            <Button
              size="sm"
              className="gold-glow"
              onClick={() =>
                setEditingTimeline({
                  year: "",
                  title: "",
                  desc: "",
                  status: "upcoming",
                  icon: "Milestone",
                  order: timeline.length + 1,
                })
              }
            >
              <Plus className="w-4 h-4 mr-2" /> Add Phase
            </Button>
          </div>

          {editingTimeline && (
            <Card className="surface-card border-primary/35">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  {editingTimeline.id ? "Edit Phase" : "New Roadmap Phase"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Year (e.g. 2027)"
                    value={editingTimeline.year}
                    onChange={(e) =>
                      setEditingTimeline({ ...editingTimeline, year: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Phase Title"
                    value={editingTimeline.title}
                    onChange={(e) =>
                      setEditingTimeline({ ...editingTimeline, title: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Icon (Rocket, Shield, Milestone, Flag, Crown)"
                    value={editingTimeline.icon}
                    onChange={(e) =>
                      setEditingTimeline({ ...editingTimeline, icon: e.target.value })
                    }
                  />
                  <select
                    className="flex h-10 w-full rounded-md border border-white/10 bg-zinc-900 px-3 py-2 text-sm text-zinc-100"
                    value={editingTimeline.status}
                    onChange={(e) =>
                      setEditingTimeline({ ...editingTimeline, status: e.target.value })
                    }
                  >
                    <option value="completed">Completed</option>
                    <option value="current">Current</option>
                    <option value="upcoming">Upcoming</option>
                  </select>
                </div>
                <Textarea
                  placeholder="Description"
                  value={editingTimeline.desc}
                  onChange={(e) =>
                    setEditingTimeline({ ...editingTimeline, desc: e.target.value })
                  }
                />
                <div className="flex gap-3">
                  <Button
                    className="gold-glow flex-1"
                    onClick={() => saveTimeline(editingTimeline)}
                    disabled={saving}
                  >
                    Save Phase
                  </Button>
                  <Button variant="ghost" onClick={() => setEditingTimeline(null)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid md:grid-cols-2 gap-5">
            {timeline
              .slice()
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((ev) => (
                <Card key={ev.id} className="surface-card border-white/10">
                  <CardContent className="p-5 flex justify-between items-center gap-4">
                    <div>
                      <span className="font-mono text-xs font-semibold text-primary">
                        {ev.year}
                      </span>
                      <h4 className="font-semibold text-base mt-0.5">{ev.title}</h4>
                      <p className="text-xs text-zinc-400 capitalize mt-0.5">{ev.status}</p>
                    </div>
                    <div className="flex gap-1.5">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => setEditingTimeline(ev)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="text-red-400"
                        onClick={() => handleDeleteTimeline(ev.id)}
                        disabled={saving}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        </TabsContent>

        {/* 8. Gallery Tab */}
        <TabsContent value="gallery" className="space-y-6">
          <div className="flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="font-heading text-2xl font-semibold">Corporate Gallery</h3>
              <p className="text-sm text-zinc-400">
                Upload or update photos displayed in the visual archive.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                  placeholder="Filter gallery..."
                  value={galleryFilter}
                  onChange={(e) => setGalleryFilter(e.target.value)}
                  className="pl-8 h-9 w-48 text-xs"
                />
              </div>
              <Button
                size="sm"
                className="gold-glow"
                onClick={() =>
                  setEditingGallery({
                    title: "",
                    category: "Leadership",
                    url: "",
                  })
                }
              >
                <Plus className="w-4 h-4 mr-2" /> Add Photo
              </Button>
            </div>
          </div>

          {editingGallery && (
            <Card className="surface-card border-primary/35">
              <CardHeader>
                <CardTitle className="font-heading text-xl">
                  {editingGallery.id ? "Edit Gallery Photo" : "Add Gallery Photo"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <ImageField
                  label="Gallery Photo"
                  value={editingGallery.url || ""}
                  onChange={(val) => setEditingGallery({ ...editingGallery, url: val })}
                  onErrorMsg={(msg) => showStatus("error", msg)}
                  aspectClass="w-28 h-20"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    placeholder="Photo Title"
                    value={editingGallery.title}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, title: e.target.value })
                    }
                  />
                  <Input
                    placeholder="Category (e.g. Leadership, Series 01, Ventures)"
                    value={editingGallery.category}
                    onChange={(e) =>
                      setEditingGallery({ ...editingGallery, category: e.target.value })
                    }
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    className="gold-glow flex-1"
                    onClick={() => handleSaveGallery(editingGallery)}
                    disabled={saving}
                  >
                    Save Photo
                  </Button>
                  <Button variant="ghost" onClick={() => setEditingGallery(null)}>
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <Card key={item.id} className="surface-card border-white/10 overflow-hidden">
                <img
                  src={sanitizeImageSrc(item.url, LOCAL_ASSETS.corporateHq)}
                  alt={item.title}
                  className="w-full h-40 object-cover"
                  referrerPolicy="no-referrer"
                />
                <CardContent className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs text-primary font-medium">{item.category}</p>
                    <p className="font-semibold text-sm truncate">{item.title}</p>
                  </div>
                  <div className="flex gap-1 shrink-0">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8"
                      onClick={() => setEditingGallery(item)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-red-400"
                      onClick={() => handleDeleteGallery(item.id)}
                      disabled={saving}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
