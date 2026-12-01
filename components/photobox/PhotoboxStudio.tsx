"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Check,
  CheckCircle2,
  Download,
  FlipHorizontal2,
  Layers,
  Loader2,
  Minus,
  Palette,
  Plus,
  RotateCcw,
  RotateCw,
  Sliders,
  Sparkles,
  SwitchCamera,
  Trash2,
  Type,
  X,
} from "lucide-react";
import {
  FOOTER_TEXT_PRESETS,
  PHOTOBOX_COLOR_FILTERS,
  PHOTOBOX_FRAMES,
  PHOTOBOX_STICKERS,
  renderPhotoboxBlob,
  renderPhotoboxDataUrl,
  type PhotoboxColorFilterId,
  type PhotoboxFrameId,
  type PhotoboxStickerId,
} from "@/components/photobox/photobox-renderer";
import {
  ACCESSORY_SVG_DATA,
  PHOTOBOX_ACCESSORY_CATALOG,
  getAccessoryMeta,
  type PhotoboxAccessoryType,
  type PhotoboxPlacedAccessory,
} from "@/components/photobox/PhotoboxAccessories";

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export function PhotoboxStudio() {
  const { data: session } = useSession();
  const profile = session?.user?.profile;

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const cancelledRef = useRef(false);
  const previewContainerRef = useRef<HTMLDivElement>(null);

  // Active control tabs in sidebar
  const [activeTab, setActiveTab] = useState<"frame" | "accessories" | "text">(
    "frame"
  );
  const [selectedAccessoryCategory, setSelectedAccessoryCategory] = useState<
    "Semua" | "Sekolah" | "Vokasi" | "Stiker Lucu"
  >("Semua");

  // Customization state
  const [shotCount, setShotCount] = useState<number>(3);
  const [frameId, setFrameId] = useState<PhotoboxFrameId>("classic-white");
  const [filterId, setFilterId] = useState<PhotoboxColorFilterId>("original");
  const [stickers, setStickers] = useState<PhotoboxStickerId[]>([
    "logo",
    "smk-pk",
    "date-ribbon",
  ]);

  // Placed accessories with numeric scale (0.4 .. 2.2, default 0.9–1.0)
  const [placedAccessories, setPlacedAccessories] = useState<
    PhotoboxPlacedAccessory[]
  >([
    {
      instanceId: "initial-lanyard",
      type: "lanyard",
      x: 24,
      y: 72,
      scale: 0.9,
      rotation: 0,
    },
    {
      instanceId: "initial-bubble",
      type: "bubble-otw",
      x: 75,
      y: 20,
      scale: 0.9,
      rotation: -4,
    },
  ]);
  const [selectedAccessoryId, setSelectedAccessoryId] = useState<string | null>(
    "initial-lanyard"
  );

  const [footerText, setFooterText] = useState<string>(FOOTER_TEXT_PRESETS[0]);
  const [customFooterText, setCustomFooterText] = useState<string>("");
  const [isUsingCustomFooter, setIsUsingCustomFooter] = useState(false);
  const [includeVisitorName, setIncludeVisitorName] = useState<boolean>(true);

  // Camera & multi-shot capture state
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [mirrorCamera, setMirrorCamera] = useState(true);
  const [isCapturing, setIsCapturing] = useState(false);
  const [currentShotIndex, setCurrentShotIndex] = useState(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [isRenderingHD, setIsRenderingHD] = useState(false);

  // Captured photos & rendered result
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [resultDataUrl, setResultDataUrl] = useState<string | null>(null);
  const [fallbackPreviewUrl, setFallbackPreviewUrl] = useState<string | null>(
    null
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Drag tracking state
  const dragRef = useRef<{
    pointerId: number;
    instanceId: string;
    startX: number;
    startY: number;
    origPctX: number;
    origPctY: number;
  } | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  }, []);

  const startCamera = useCallback(async (mode: "user" | "environment") => {
    setCameraError(null);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setMirrorCamera(mode === "user");
      setCameraReady(true);

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        void videoRef.current.play().catch(() => {});
      }
    } catch {
      setCameraReady(false);
      setCameraError(
        "Kamera tidak dapat diakses. Pastikan izin kamera di browser diaktifkan."
      );
    }
  }, []);

  // Start camera on mount & clean up MediaStream tracks on unmount
  useEffect(() => {
    cancelledRef.current = false;
    let active = true;

    navigator.mediaDevices
      ?.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1280 },
          height: { ideal: 960 },
        },
        audio: false,
      })
      .then((stream) => {
        if (!active) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        setCameraReady(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play().catch(() => {});
        }
      })
      .catch(() => {
        if (active) {
          setCameraReady(false);
          setCameraError(
            "Kamera tidak dapat diakses. Pastikan izin kamera telah diberikan."
          );
        }
      });

    return () => {
      active = false;
      cancelledRef.current = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  // Effective footer text
  const effectiveFooterText = isUsingCustomFooter
    ? customFooterText.trim() || FOOTER_TEXT_PRESETS[0]
    : footerText;

  // Re-render photobox result whenever photos, frame, filter, stickers, or placed accessories change
  useEffect(() => {
    if (capturedPhotos.length === 0 || isCapturing) {
      return;
    }

    let active = true;
    const finalName = includeVisitorName
      ? profile?.fullName || session?.user?.name || undefined
      : undefined;

    renderPhotoboxDataUrl({
      photoDataUrls: capturedPhotos,
      frameId,
      filterId,
      stickers,
      placedAccessories,
      footerText: effectiveFooterText,
      visitorName: finalName,
      desiredMajor: profile?.desiredMajor,
    })
      .then((dataUrl) => {
        if (active) {
          setResultDataUrl(dataUrl);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [
    capturedPhotos,
    isCapturing,
    frameId,
    filterId,
    stickers,
    placedAccessories,
    effectiveFooterText,
    includeVisitorName,
    profile?.fullName,
    profile?.desiredMajor,
    session?.user?.name,
  ]);

  const captureSingleFrame = useCallback((): string | null => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return null;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;

    if (mirrorCamera) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    return canvas.toDataURL("image/png", 1.0);
  }, [mirrorCamera]);

  // Automated 1-5 photo multi-capture sequence with 3-2-1 countdown & flash
  const handleStartPhotoboxSession = async () => {
    if (!cameraReady || isCapturing) return;
    setIsCapturing(true);
    setCapturedPhotos([]);
    setResultDataUrl(null);

    const shots: string[] = [];
    for (let i = 1; i <= shotCount; i++) {
      if (cancelledRef.current) break;
      setCurrentShotIndex(i);

      for (let sec = 3; sec >= 1; sec--) {
        if (cancelledRef.current) break;
        setCountdown(sec);
        await sleep(850);
      }

      if (cancelledRef.current) break;
      setCountdown(null);

      // Shutter flash effect
      setFlashActive(true);
      const frameUrl = captureSingleFrame();
      if (frameUrl) shots.push(frameUrl);
      await sleep(240);
      setFlashActive(false);

      if (i < shotCount) {
        await sleep(450);
      }
    }

    if (!cancelledRef.current && shots.length > 0) {
      setCapturedPhotos(shots);
      showToast(`${shots.length} foto berhasil diambil. Atur stiker di bawah!`);
      setActiveTab("accessories");
    }
    setCountdown(null);
    setIsCapturing(false);
  };

  const handleRetake = () => {
    setCapturedPhotos([]);
    setResultDataUrl(null);
    setCurrentShotIndex(0);
    if (!streamRef.current) {
      void startCamera(facingMode);
    }
  };

  const handleFlipFacing = () => {
    const next = facingMode === "user" ? "environment" : "user";
    setFacingMode(next);
    void startCamera(next);
  };

  const toggleSticker = (id: PhotoboxStickerId) => {
    setStickers((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Accessories management
  const handleAddAccessory = (type: PhotoboxAccessoryType) => {
    const offsetSeed = (placedAccessories.length % 5) * 6;
    const newId = `acc-${type}-${Date.now()}`;
    const newAccessory: PhotoboxPlacedAccessory = {
      instanceId: newId,
      type,
      x: 35 + offsetSeed,
      y: 40 + offsetSeed,
      scale: 0.95,
      rotation: 0,
    };
    setPlacedAccessories((prev) => [...prev, newAccessory]);
    setSelectedAccessoryId(newId);
    showToast("Stiker ditambahkan. Geser, ubah ukuran, atau putar di foto.");
  };

  const handleRemoveAccessory = (instanceId: string) => {
    setPlacedAccessories((prev) =>
      prev.filter((a) => a.instanceId !== instanceId)
    );
    if (selectedAccessoryId === instanceId) {
      setSelectedAccessoryId(null);
    }
  };

  const handleSetScale = (instanceId: string, nextScale: number) => {
    const clamped = Math.max(0.4, Math.min(2.2, Number(nextScale.toFixed(1))));
    setPlacedAccessories((prev) =>
      prev.map((a) =>
        a.instanceId === instanceId ? { ...a, scale: clamped } : a
      )
    );
  };

  const handleStepScale = (instanceId: string, delta: number) => {
    const target = placedAccessories.find((a) => a.instanceId === instanceId);
    if (!target) return;
    handleSetScale(instanceId, target.scale + delta);
  };

  const handleSetRotation = (instanceId: string, nextDeg: number) => {
    const clamped = Math.max(-180, Math.min(180, Math.round(nextDeg)));
    setPlacedAccessories((prev) =>
      prev.map((a) =>
        a.instanceId === instanceId ? { ...a, rotation: clamped } : a
      )
    );
  };

  const handleStepRotation = (instanceId: string, delta: number) => {
    const target = placedAccessories.find((a) => a.instanceId === instanceId);
    if (!target) return;
    handleSetRotation(instanceId, (target.rotation ?? 0) + delta);
  };

  const handleUpdatePosition = (instanceId: string, x: number, y: number) => {
    setPlacedAccessories((prev) =>
      prev.map((a) => (a.instanceId === instanceId ? { ...a, x, y } : a))
    );
  };

  // Pointer drag tracking for accessories
  const onStickerPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    instanceId: string,
    origX: number,
    origY: number
  ) => {
    e.stopPropagation();
    setSelectedAccessoryId(instanceId);
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    dragRef.current = {
      pointerId: e.pointerId,
      instanceId,
      startX: e.clientX,
      startY: e.clientY,
      origPctX: origX,
      origPctY: origY,
    };
  };

  const onStickerPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== e.pointerId) return;
    const container = previewContainerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const deltaX = e.clientX - dragRef.current.startX;
    const deltaY = e.clientY - dragRef.current.startY;
    const deltaPctX = (deltaX / rect.width) * 100;
    const deltaPctY = (deltaY / rect.height) * 100;

    const nextX = Math.max(6, Math.min(94, dragRef.current.origPctX + deltaPctX));
    const nextY = Math.max(6, Math.min(94, dragRef.current.origPctY + deltaPctY));

    handleUpdatePosition(dragRef.current.instanceId, nextX, nextY);
  };

  const onStickerPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragRef.current && dragRef.current.pointerId === e.pointerId) {
      dragRef.current = null;
    }
  };

  const handleDownloadResult = async () => {
    if (!resultDataUrl || isRenderingHD) return;
    setIsRenderingHD(true);
    try {
      const finalName = includeVisitorName
        ? profile?.fullName || session?.user?.name || undefined
        : undefined;

      const { blob, dataUrl } = await renderPhotoboxBlob({
        photoDataUrls: capturedPhotos,
        frameId,
        filterId,
        stickers,
        placedAccessories,
        footerText: effectiveFooterText,
        visitorName: finalName,
        desiredMajor: profile?.desiredMajor,
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `skanic-photobox-2027-${Date.now()}.png`;
      link.rel = "noopener noreferrer";
      link.style.display = "none";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 1500);

      // Detect iOS Safari or in-app WebView (WhatsApp/Instagram) where programmatic download may be blocked
      const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
      const isIosOrInApp =
        /iPhone|iPad|iPod/i.test(ua) ||
        /WhatsApp|Instagram|FBAN|FBAV|Line/i.test(ua);

      if (isIosOrInApp) {
        setFallbackPreviewUrl(dataUrl);
        showToast("Tekan dan tahan gambar untuk menyimpan ke Galeri HP.");
      } else {
        showToast("Hasil SKANIC Photobox HD berhasil diunduh.");
      }
    } catch {
      if (resultDataUrl) {
        setFallbackPreviewUrl(resultDataUrl);
      }
      showToast("Browser membatasi unduhan otomatis. Silakan simpan manual.");
    } finally {
      setIsRenderingHD(false);
    }
  };

  const activeFilterCss =
    PHOTOBOX_COLOR_FILTERS.find((f) => f.id === filterId)?.cssFilter ?? "none";

  const filteredCatalog =
    selectedAccessoryCategory === "Semua"
      ? PHOTOBOX_ACCESSORY_CATALOG
      : PHOTOBOX_ACCESSORY_CATALOG.filter(
          (item) => item.category === selectedAccessoryCategory
        );

  const selectedAccessory = placedAccessories.find(
    (a) => a.instanceId === selectedAccessoryId
  );

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-28 sm:px-6 sm:py-8">
      {/* Fallback Modal for iOS Safari / In-App Browsers where auto-download is blocked */}
      <AnimatePresence>
        {fallbackPreviewUrl && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFallbackPreviewUrl(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-2xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-heading text-sm font-extrabold text-[#0F172A]">
                  Simpan Foto HD ke Perangkat
                </h3>
                <button
                  type="button"
                  onClick={() => setFallbackPreviewUrl(null)}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
                  aria-label="Tutup"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mb-3 text-xs leading-relaxed text-[#64748B]">
                Tekan dan tahan gambar di bawah ini, lalu pilih{" "}
                <strong className="text-[#0F172A]">Simpan ke Foto</strong> atau{" "}
                <strong className="text-[#0F172A]">Download Image</strong>.
              </p>
              <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={fallbackPreviewUrl}
                  alt="Simpan SKANIC Photobox HD"
                  className="h-auto w-full rounded-xl object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setFallbackPreviewUrl(null)}
                className="mt-4 w-full rounded-2xl bg-[#2563EB] py-2.5 text-xs font-bold text-white"
              >
                Selesai
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 26 }}
            className="fixed bottom-24 right-6 z-50 flex items-center gap-2.5 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-xl"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2-Column Responsive Grid */}
      <div className="-mt-10 relative z-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Controls & Customization Panel */}
        <div className="relative z-30 order-2 space-y-5 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-6 lg:order-1 lg:col-span-5">
          {/* Top Control Tabs */}
          <div className="grid grid-cols-3 rounded-2xl bg-[#F8FAFC] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setActiveTab("frame")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 transition-all ${
                activeTab === "frame"
                  ? "bg-white text-[#2563EB] shadow-2xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              <Palette className="h-3.5 w-3.5" />
              <span>Frame</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("accessories")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 transition-all ${
                activeTab === "accessories"
                  ? "bg-white text-[#2563EB] shadow-2xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>Stiker ({placedAccessories.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("text")}
              className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 transition-all ${
                activeTab === "text"
                  ? "bg-white text-[#2563EB] shadow-2xs"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              <Type className="h-3.5 w-3.5" />
              <span>Teks & Filter</span>
            </button>
          </div>

          {/* TAB 1: FRAME & SHOT SETTINGS */}
          {activeTab === "frame" && (
            <div className="space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-heading text-sm font-bold text-[#0F172A]">
                    Jumlah Jepretan Foto
                  </h2>
                  <span className="text-xs font-semibold text-[#2563EB]">
                    {shotCount} Foto Berurutan
                  </span>
                </div>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {[1, 2, 3, 4, 5].map((count) => {
                    const active = shotCount === count;
                    return (
                      <button
                        key={count}
                        type="button"
                        disabled={isCapturing}
                        onClick={() => setShotCount(count)}
                        className={`relative rounded-xl border py-2 text-xs font-bold transition-all disabled:opacity-50 ${
                          active
                            ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-slate-300"
                        }`}
                      >
                        {count} Shot
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-slate-100" />

              <div>
                <h2 className="font-heading text-sm font-bold text-[#0F172A]">
                  Pilih Tema Frame Background ({PHOTOBOX_FRAMES.length} Pilihan)
                </h2>
                <div className="no-scrollbar mt-2.5 flex flex-nowrap gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-2 sm:overflow-visible sm:pb-0">
                  {PHOTOBOX_FRAMES.map((frame) => {
                    const active = frame.id === frameId;
                    return (
                      <button
                        key={frame.id}
                        type="button"
                        onClick={() => setFrameId(frame.id)}
                        className={`group relative flex w-[200px] shrink-0 flex-col rounded-2xl border p-3 text-left transition-all sm:w-auto ${
                          active
                            ? "border-[#2563EB] bg-blue-50/60 shadow-xs"
                            : "border-[#E2E8F0] bg-white hover:border-slate-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span
                              className="h-4 w-4 shrink-0 rounded-full border border-black/10 shadow-2xs"
                              style={{ backgroundColor: frame.bg }}
                            />
                            <span
                              className={`text-xs font-bold leading-tight ${
                                active ? "text-[#2563EB]" : "text-[#0F172A]"
                              }`}
                            >
                              {frame.label}
                            </span>
                          </div>
                          {active && (
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                          )}
                        </div>
                        <p className="mt-1 text-[11px] text-[#64748B]">
                          {frame.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-slate-100" />

              <div>
                <div className="flex items-center justify-between">
                  <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
                    <Layers className="h-4 w-4 text-[#2563EB]" />
                    <span>Lencana Header & Footer</span>
                  </h2>
                  <span className="text-[11px] font-semibold text-[#64748B]">
                    {stickers.length} aktif
                  </span>
                </div>
                <div className="no-scrollbar mt-2.5 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
                  {PHOTOBOX_STICKERS.map((st) => {
                    const active = stickers.includes(st.id);
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => toggleSticker(st.id)}
                        className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] hover:border-slate-300"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        <span>{st.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: AKSESORIS & STIKER LUCU (ANTI-MELUBER DENGAN RESIZE SLIDER) */}
          {activeTab === "accessories" && (
            <div className="space-y-4">
              <div>
                <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  <span>Koleksi Stiker & Aksesoris SKANIC</span>
                </h2>
                <p className="mt-0.5 text-xs text-[#64748B]">
                  Pilih stiker, geser di atas foto, lalu atur ukurannya dengan tombol (- / +) atau slider.
                </p>
              </div>

              {/* Kategori Filter Tabs */}
              <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 text-xs">
                {(
                  ["Semua", "Sekolah", "Vokasi", "Stiker Lucu"] as const
                ).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedAccessoryCategory(cat)}
                    className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg px-3 py-1 font-semibold transition-all ${
                      selectedAccessoryCategory === cat
                        ? "bg-[#2563EB] text-white"
                        : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B] hover:text-[#0F172A]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid Picker Aksesoris (Bungkus Rapi, Anti-Meluber) */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 max-h-[320px] overflow-y-auto pr-1">
                {filteredCatalog.map((acc) => (
                  <motion.button
                    key={acc.type}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAddAccessory(acc.type)}
                    className="group relative flex flex-col items-center justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-2.5 text-center transition-all hover:border-blue-300 hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex h-14 w-full items-center justify-center overflow-hidden">
                      <div
                        className="flex h-full max-h-12 w-full max-w-[110px] items-center justify-center object-contain"
                        dangerouslySetInnerHTML={{
                          __html: ACCESSORY_SVG_DATA[acc.type],
                        }}
                      />
                    </div>
                    <span className="mt-1.5 w-full truncate text-[11px] font-bold text-[#0F172A]">
                      {acc.label}
                    </span>
                    <span className="mt-1 rounded bg-blue-100/60 px-1.5 py-0.5 text-[9px] font-semibold text-[#2563EB]">
                      + Pasang
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Kontrol Ukuran Real-Time untuk Stiker Terpilih */}
              {selectedAccessory && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50/60 p-3.5 space-y-2.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A] truncate max-w-[200px]">
                      Ubah Ukuran: {getAccessoryMeta(selectedAccessory.type).label}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleRemoveAccessory(selectedAccessory.instanceId)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-600 hover:text-rose-700"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Hapus</span>
                    </button>
                  </div>

                  {/* Tombol - dan + serta Slider */}
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleStepScale(selectedAccessory.instanceId, -0.1)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-white font-bold text-blue-700 hover:bg-blue-100 active:scale-95 shadow-2xs"
                      title="Kecilkan Stiker"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>

                    <input
                      type="range"
                      min="0.4"
                      max="2.2"
                      step="0.1"
                      value={selectedAccessory.scale}
                      onChange={(e) =>
                        handleSetScale(
                          selectedAccessory.instanceId,
                          parseFloat(e.target.value)
                        )
                      }
                      className="h-2 flex-1 accent-[#2563EB] cursor-pointer"
                    />

                    <button
                      type="button"
                      onClick={() => handleStepScale(selectedAccessory.instanceId, 0.1)}
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-white font-bold text-blue-700 hover:bg-blue-100 active:scale-95 shadow-2xs"
                      title="Besarkan Stiker"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>

                    <span className="w-12 text-right font-mono text-xs font-bold text-[#2563EB]">
                      {selectedAccessory.scale.toFixed(1)}x
                    </span>
                  </div>

                  {/* Kontrol Rotasi Stiker */}
                  <div className="flex items-center gap-2 pt-1 border-t border-blue-200/70">
                    <button
                      type="button"
                      onClick={() =>
                        handleStepRotation(selectedAccessory.instanceId, -15)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-white font-bold text-blue-700 hover:bg-blue-100 active:scale-95 shadow-2xs"
                      title="Putar Kiri 15°"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>

                    <input
                      type="range"
                      min="-180"
                      max="180"
                      step="5"
                      value={selectedAccessory.rotation ?? 0}
                      onChange={(e) =>
                        handleSetRotation(
                          selectedAccessory.instanceId,
                          parseInt(e.target.value, 10)
                        )
                      }
                      className="h-2 flex-1 accent-[#2563EB] cursor-pointer"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        handleStepRotation(selectedAccessory.instanceId, 15)
                      }
                      className="flex h-8 w-8 items-center justify-center rounded-xl border border-blue-200 bg-white font-bold text-blue-700 hover:bg-blue-100 active:scale-95 shadow-2xs"
                      title="Putar Kanan 15°"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleSetRotation(selectedAccessory.instanceId, 0)
                      }
                      className="w-12 text-right font-mono text-xs font-bold text-[#2563EB] hover:underline"
                      title="Reset Rotasi"
                    >
                      {selectedAccessory.rotation ?? 0}°
                    </button>
                  </div>
                </div>
              )}

              {/* Daftar Stiker yang Sedang Terpasang */}
              {placedAccessories.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0F172A]">
                      Terpasang di Foto ({placedAccessories.length}):
                    </span>
                    <button
                      type="button"
                      onClick={() => setPlacedAccessories([])}
                      className="text-[11px] font-semibold text-rose-600 hover:underline"
                    >
                      Hapus Semua
                    </button>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {placedAccessories.map((p) => {
                      const meta = getAccessoryMeta(p.type);
                      const isSelected = selectedAccessoryId === p.instanceId;
                      return (
                        <div
                          key={p.instanceId}
                          onClick={() => setSelectedAccessoryId(p.instanceId)}
                          className={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] font-semibold transition-all ${
                            isSelected
                              ? "border-[#2563EB] bg-blue-100/70 text-[#1D4ED8]"
                              : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-slate-300"
                          }`}
                        >
                          <span className="max-w-[120px] truncate">{meta.label}</span>
                          <span className="text-[10px] text-[#2563EB] font-mono">
                            {p.scale.toFixed(1)}x
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleRemoveAccessory(p.instanceId);
                            }}
                            className="text-slate-400 hover:text-rose-500 ml-0.5"
                            title="Hapus"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: TEKS & FILTER */}
          {activeTab === "text" && (
            <div className="space-y-5">
              <div>
                <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
                  <Type className="h-4 w-4 text-[#2563EB]" />
                  <span>Preset Kalimat Footer</span>
                </h2>
                <div className="mt-2.5 space-y-2">
                  {FOOTER_TEXT_PRESETS.map((preset) => {
                    const active = !isUsingCustomFooter && footerText === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setIsUsingCustomFooter(false);
                          setFooterText(preset);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                          active
                            ? "border-[#2563EB] bg-blue-50/60 text-[#2563EB]"
                            : "border-[#E2E8F0] bg-white text-[#475569] hover:border-slate-300"
                        }`}
                      >
                        <span>{preset}</span>
                        {active && <Check className="h-3.5 w-3.5" />}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3">
                  <label className="text-xs font-bold text-[#0F172A]">
                    Atau Tulis Kalimat Sendiri:
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Kenangan Bersama Teman di SKANIC"
                    maxLength={48}
                    value={customFooterText}
                    onChange={(e) => {
                      setCustomFooterText(e.target.value);
                      setIsUsingCustomFooter(true);
                    }}
                    onFocus={() => setIsUsingCustomFooter(true)}
                    className="mt-1.5 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs text-[#0F172A] placeholder:text-slate-400 focus:border-[#2563EB] focus:outline-none"
                  />
                </div>

                <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-medium text-[#475569]">
                  <input
                    type="checkbox"
                    checked={includeVisitorName}
                    onChange={(e) => setIncludeVisitorName(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#2563EB]"
                  />
                  <span>Tampilkan nama saya dari profil pengunjung di footer</span>
                </label>
              </div>

              <hr className="border-slate-100" />

              <div>
                <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
                  <Sliders className="h-4 w-4 text-[#2563EB]" />
                  <span>Tone Warna Foto</span>
                </h2>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {PHOTOBOX_COLOR_FILTERS.map((f) => {
                    const active = f.id === filterId;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => {
                          setFilterId(f.id);
                          showToast(`Filter "${f.label}" diterapkan.`);
                        }}
                        className={`min-h-[40px] whitespace-nowrap rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#2563EB] bg-blue-50 text-[#2563EB]"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-slate-300"
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Viewfinder & Result Preview Stage */}
        <div
          style={{
            backgroundImage:
              "radial-gradient(#CBD5E1 1.15px, transparent 1.15px)",
            backgroundSize: "18px 18px",
          }}
          className="order-1 flex flex-col items-center rounded-3xl border border-[#E2E8F0] bg-slate-50/95 p-5 shadow-lg shadow-slate-900/5 sm:p-7 lg:order-2 lg:col-span-7"
        >
          {resultDataUrl ? (
            /* SLIDE-OUT PHOTO STRIP WITH DRAGGABLE RESIZABLE ACCESSORIES */
            <div className="flex w-full flex-col items-center">
              <div className="mb-3 flex w-full max-w-md items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  <span>Hasil Photobox HD Siap</span>
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Geser stiker di foto untuk mengatur posisi
                </span>
              </div>

              {/* Card Container with Drag Boundaries for Placed Accessories */}
              <div
                ref={previewContainerRef}
                onClick={() => setSelectedAccessoryId(null)}
                className="relative w-full max-w-[390px] select-none overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl touch-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resultDataUrl}
                  alt="Hasil SKANIC Photobox"
                  className="pointer-events-none h-auto w-full object-contain"
                />

                {/* Interactive Drag & Scale Overlay for Placed Accessories */}
                {placedAccessories.map((acc) => {
                  const meta = getAccessoryMeta(acc.type);
                  const isSelected = selectedAccessoryId === acc.instanceId;
                  const widthPct = (meta.baseWidthPct || 20) * (acc.scale || 1.0);

                  return (
                    <div
                      key={acc.instanceId}
                      onPointerDown={(e) =>
                        onStickerPointerDown(e, acc.instanceId, acc.x, acc.y)
                      }
                      onPointerMove={onStickerPointerMove}
                      onPointerUp={onStickerPointerUp}
                      onPointerCancel={onStickerPointerUp}
                      style={{
                        position: "absolute",
                        left: `${acc.x}%`,
                        top: `${acc.y}%`,
                        width: `${widthPct}%`,
                        aspectRatio: `${1 / meta.aspectRatio}`,
                        transform: `translate(-50%, -50%) rotate(${acc.rotation ?? 0}deg)`,
                        touchAction: "none",
                        cursor: isSelected ? "grabbing" : "grab",
                      }}
                      className={`group/sticker select-none transition-shadow ${
                        isSelected
                          ? "z-50 ring-2 ring-blue-500 ring-offset-1 rounded-xl"
                          : "z-30 hover:ring-1 hover:ring-blue-300 rounded-xl"
                      }`}
                    >
                      <div
                        className="w-full h-full pointer-events-none drop-shadow-md flex items-center justify-center overflow-hidden"
                        dangerouslySetInnerHTML={{
                          __html: ACCESSORY_SVG_DATA[acc.type],
                        }}
                      />

                      {/* Floating Mini Action Toolbar on Selection */}
                      {isSelected && (
                        <div
                          onPointerDown={(e) => e.stopPropagation()}
                          className="absolute -top-9 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-slate-900/95 px-2 py-0.5 text-white shadow-lg backdrop-blur-xs z-50 text-[10px] font-bold whitespace-nowrap"
                        >
                          <button
                            type="button"
                            onClick={() => handleStepScale(acc.instanceId, -0.1)}
                            className="h-5 w-5 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-90"
                            title="Perkecil"
                          >
                            <Minus className="h-2.5 w-2.5" />
                          </button>
                          <span className="px-0.5 text-blue-300 font-mono">
                            {acc.scale.toFixed(1)}x
                          </span>
                          <button
                            type="button"
                            onClick={() => handleStepScale(acc.instanceId, 0.1)}
                            className="h-5 w-5 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-90"
                            title="Perbesar"
                          >
                            <Plus className="h-2.5 w-2.5" />
                          </button>
                          <div className="h-3 w-px bg-white/20 mx-0.5" />
                          <button
                            type="button"
                            onClick={() => handleStepRotation(acc.instanceId, -15)}
                            className="h-5 w-5 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-90"
                            title="Putar Kiri"
                          >
                            <RotateCcw className="h-2.5 w-2.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStepRotation(acc.instanceId, 15)}
                            className="h-5 w-5 flex items-center justify-center rounded-full hover:bg-white/20 active:scale-90"
                            title="Putar Kanan"
                          >
                            <RotateCw className="h-2.5 w-2.5" />
                          </button>
                          <div className="h-3 w-px bg-white/20 mx-0.5" />
                          <button
                            type="button"
                            onClick={() => handleRemoveAccessory(acc.instanceId)}
                            className="h-5 w-5 flex items-center justify-center rounded-full text-rose-300 hover:bg-rose-500 hover:text-white"
                            title="Hapus"
                          >
                            <Trash2 className="h-2.5 w-2.5" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="relative z-20 mt-5 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={isRenderingHD}
                  onClick={handleDownloadResult}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-900/15 transition-colors hover:bg-[#2563EB] disabled:opacity-60"
                >
                  {isRenderingHD ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4" />
                  )}
                  <span>Unduh Hasil HD (PNG)</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleRetake}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ambil Foto Ulang</span>
                </motion.button>
              </div>

              <button
                type="button"
                onClick={() => setFallbackPreviewUrl(resultDataUrl)}
                className="relative z-20 mt-3 text-xs font-semibold text-[#64748B] underline-offset-2 hover:text-[#2563EB] hover:underline"
              >
                Tidak terunduh otomatis di HP? Buka tampilan simpan manual
              </button>
            </div>
          ) : (
            /* LIVE CAMERA VIEWFINDER */
            <div className="flex w-full flex-col items-center">
              <div className="mb-3 flex w-full max-w-[500px] items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3 py-1 text-xs font-bold text-[#0F172A] shadow-2xs">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      cameraReady ? "bg-emerald-500" : "bg-slate-300"
                    }`}
                  />
                  {isCapturing
                    ? `Foto ${currentShotIndex} / ${shotCount}`
                    : `Siap Jepret (${shotCount} Foto)`}
                </span>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={isCapturing}
                    onClick={handleFlipFacing}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] shadow-2xs hover:bg-slate-50 disabled:opacity-50"
                  >
                    <SwitchCamera className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Ganti Lensa</span>
                  </button>
                  <button
                    type="button"
                    disabled={isCapturing}
                    onClick={() => setMirrorCamera((m) => !m)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#475569] shadow-2xs hover:bg-slate-50 disabled:opacity-50"
                  >
                    <FlipHorizontal2 className="h-3.5 w-3.5" />
                    <span>Mirror: {mirrorCamera ? "On" : "Off"}</span>
                  </button>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full max-w-[500px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-slate-900 shadow-xl">
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  style={{ filter: activeFilterCss }}
                  className={`h-full w-full object-cover ${
                    mirrorCamera ? "-scale-x-100" : ""
                  }`}
                />

                <AnimatePresence>
                  {flashActive && (
                    <motion.div
                      initial={{ opacity: 0.95 }}
                      animate={{ opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="pointer-events-none absolute inset-0 z-30 bg-white"
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {countdown !== null && (
                    <motion.div
                      key={countdown}
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.6, opacity: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
                    >
                      <span className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-950/75 font-heading text-5xl font-black text-white shadow-2xl backdrop-blur-xs">
                        {countdown}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-white/30" />

                {!cameraReady && !cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-slate-900/90 text-white">
                    <Loader2 className="h-6 w-6 animate-spin text-blue-400" />
                    <span className="text-xs font-semibold">
                      Menghubungkan ke kamera perangkat...
                    </span>
                  </div>
                )}

                {cameraError && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-slate-900/95 p-6 text-center text-white">
                    <p className="max-w-xs text-xs leading-relaxed text-rose-300">
                      {cameraError}
                    </p>
                    <button
                      type="button"
                      onClick={() => void startCamera(facingMode)}
                      className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-900"
                    >
                      Coba Lagi
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 flex w-full max-w-[500px] flex-col items-center">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  disabled={!cameraReady || isCapturing}
                  onClick={handleStartPhotoboxSession}
                  className="btn-glow flex w-full items-center justify-center gap-2.5 rounded-2xl bg-[#2563EB] px-6 py-3.5 font-heading text-sm font-extrabold text-white shadow-lg transition-colors hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Camera className="h-5 w-5" />
                  <span>
                    {isCapturing
                      ? `Mengambil Foto ${currentShotIndex}/${shotCount}...`
                      : `Mulai Photobox (${shotCount} Jepretan)`}
                  </span>
                </motion.button>
                <p className="mt-2 text-center text-xs text-[#64748B]">
                  Hitungan mundur 3 detik tiap foto otomatis berjalan.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
