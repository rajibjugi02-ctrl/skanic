"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSession } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FlipHorizontal2,
  ImagePlus,
  Loader2,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  SwitchCamera,
  Timer,
  X,
} from "lucide-react";
import {
  EXPORT_HEIGHT,
  EXPORT_WIDTH,
  exportTwibbon4kBlob,
  LOGO_SRC,
  OVERLAY_SRC,
  PHOTOBOX_FILTERS,
  TWIBBON_LOGO_BOX,
  type PhotoboxFilterId,
} from "@/components/twibbon/exportTwibbon4k";

type TimerDuration = 0 | 3 | 5;

export function PhotoboxStudio() {
  const { data: session } = useSession();
  const profile = session?.user?.profile;

  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const countdownTimerRef = useRef<number | null>(null);

  const dragRef = useRef<{
    dragging: boolean;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startZoom: number;
  }>({
    active: false,
    startDist: 0,
    startZoom: 1,
  });

  // Track stage pixel width so preview CSS transforms match 4K export 1:1
  const [stageWidth, setStageWidth] = useState(440);

  // Photo state (coordinates stored in 4K canvas space: 2160x2700)
  const [photoSrc, setPhotoSrc] = useState<string | null>(null);
  const [photoImg, setPhotoImg] = useState<HTMLImageElement | null>(null);
  const [photoKey, setPhotoKey] = useState(0);
  const [offsetX, setOffsetX] = useState(0);
  const [offsetY, setOffsetY] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [flipX, setFlipX] = useState(false);
  const [filterId, setFilterId] = useState<PhotoboxFilterId>("original");

  // Camera & Photobox state
  const [cameraOpen, setCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState<"user" | "environment">("user");
  const [mirrorCamera, setMirrorCamera] = useState(true);
  const [timerSeconds, setTimerSeconds] = useState<TimerDuration>(3);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Export & Feedback state
  const [exportState, setExportState] = useState<"idle" | "loading" | "done">(
    "idle"
  );
  const [copiedCaption, setCopiedCaption] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;
      if (width && width > 0) {
        setStageWidth(width);
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stopCamera = useCallback(() => {
    if (countdownTimerRef.current !== null) {
      window.clearInterval(countdownTimerRef.current);
      countdownTimerRef.current = null;
    }
    setCountdown(null);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraOpen(false);
  }, []);

  // Attach MediaStream to <video> once cameraOpen mounts it in the DOM
  useEffect(() => {
    if (!cameraOpen || !videoRef.current || !streamRef.current) return;
    const video = videoRef.current;
    video.srcObject = streamRef.current;
    void video.play().catch(() => {
      // Ignore autoplay interruption when switching lens quickly
    });
  }, [cameraOpen]);

  // Cleanup camera tracks on unmount
  useEffect(() => {
    return () => {
      if (countdownTimerRef.current !== null) {
        window.clearInterval(countdownTimerRef.current);
      }
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const startCamera = async (mode: "user" | "environment") => {
    setCameraError(null);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: mode,
          width: { ideal: 1920 },
          height: { ideal: 1440 },
        },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setMirrorCamera(mode === "user");

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        void videoRef.current.play().catch(() => {});
      }
    } catch {
      setCameraError(
        "Akses kamera tidak tersedia atau ditolak. Silakan gunakan tombol Unggah dari Galeri."
      );
      setCameraOpen(false);
    }
  };

  const handleFlipCameraFacing = () => {
    const nextMode = facingMode === "user" ? "environment" : "user";
    setFacingMode(nextMode);
    void startCamera(nextMode);
  };

  const executeCapture = useCallback(() => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return;

    // Trigger 250ms camera flash
    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 250);

    const captureCanvas = document.createElement("canvas");
    captureCanvas.width = video.videoWidth;
    captureCanvas.height = video.videoHeight;
    const ctx = captureCanvas.getContext("2d");
    if (!ctx) return;

    if (mirrorCamera) {
      ctx.translate(captureCanvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);

    const dataUrl = captureCanvas.toDataURL("image/png", 1.0);
    const img = new Image();
    img.onload = () => {
      setPhotoImg(img);
      setPhotoSrc(dataUrl);
      setPhotoKey((k) => k + 1);
      setOffsetX(0);
      setOffsetY(0);
      setZoom(1);
      setRotation(0);
      setFlipX(false);
      stopCamera();
      showToast("Foto Photobox berhasil diambil.");
    };
    img.src = dataUrl;
  }, [mirrorCamera, showToast, stopCamera]);

  const handleTriggerShutter = () => {
    if (countdown !== null) return;
    if (timerSeconds === 0) {
      executeCapture();
      return;
    }

    let remaining: number = timerSeconds;
    setCountdown(remaining);
    countdownTimerRef.current = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        if (countdownTimerRef.current !== null) {
          window.clearInterval(countdownTimerRef.current);
          countdownTimerRef.current = null;
        }
        setCountdown(null);
        executeCapture();
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    stopCamera();
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onload = () => {
        setPhotoImg(img);
        setPhotoSrc(dataUrl);
        setPhotoKey((k) => k + 1);
        setOffsetX(0);
        setOffsetY(0);
        setZoom(1);
        setRotation(0);
        setFlipX(false);
        showToast("Foto galeri berhasil dimuat.");
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Pointer drag on preview stage mapped to 4K coordinates
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!photoImg || cameraOpen) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offsetX,
      origY: offsetY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.dragging || pinchRef.current.active) return;
    const scaleTo4k = EXPORT_WIDTH / Math.max(stageWidth, 1);
    const dx = (e.clientX - dragRef.current.startX) * scaleTo4k;
    const dy = (e.clientY - dragRef.current.startY) * scaleTo4k;
    setOffsetX(dragRef.current.origX + dx);
    setOffsetY(dragRef.current.origY + dy);
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  // Non-passive wheel zoom on desktop stage
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!photoImg || cameraOpen) return;
      e.preventDefault();
      const delta = -e.deltaY * 0.0012;
      setZoom((prev) =>
        Math.min(3, Math.max(0.5, Number((prev + delta).toFixed(2))))
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [photoImg, cameraOpen]);

  // Two-finger pinch-to-zoom on mobile stage
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && photoImg && !cameraOpen) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      pinchRef.current = {
        active: true,
        startDist: Math.hypot(dx, dy),
        startZoom: zoom,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchRef.current.active) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      const ratio = dist / Math.max(pinchRef.current.startDist, 1);
      const nextZoom = Math.min(3, Math.max(0.5, pinchRef.current.startZoom * ratio));
      setZoom(Number(nextZoom.toFixed(2)));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      pinchRef.current.active = false;
    }
  };

  const handleResetPosition = () => {
    setOffsetX(0);
    setOffsetY(0);
    setZoom(1);
    setRotation(0);
    setFlipX(false);
    setFilterId("original");
  };

  const handleDownload4k = async () => {
    if (exportState === "loading") return;
    setExportState("loading");
    try {
      const blob = await exportTwibbon4kBlob({
        photo: photoImg,
        offsetX,
        offsetY,
        zoom,
        rotation,
        flipX,
        filterId,
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.download = `twibbon-skanic-2027-4k-${Date.now()}.png`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);

      setExportState("done");
      showToast("Foto Twibbon 4K (2160x2700) berhasil diunduh.");
      window.setTimeout(() => setExportState("idle"), 2200);
    } catch {
      setExportState("idle");
      showToast("Gagal mengekspor foto 4K. Silakan coba lagi.");
    }
  };

  const readyCaption = useMemo(() => {
    const name = profile?.fullName || session?.user?.name || "Calon Siswa";
    const school = profile?.schoolOrigin || "SMP/MTs";
    const major = profile?.desiredMajor || "SMKN 1 Ciomas";
    return `Siap berkarya menuju SKANIC 2027! Saya ${name} dari ${school} siap mengikuti SKANIC Open House 2027 dan mengeksplorasi jurusan ${major} di SMKN 1 Ciomas. #SKANICOpenHouse2027 #SMKN1Ciomas`;
  }, [profile?.desiredMajor, profile?.fullName, profile?.schoolOrigin, session?.user?.name]);

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(readyCaption);
      setCopiedCaption(true);
      showToast("Caption berhasil disalin ke clipboard.");
      window.setTimeout(() => setCopiedCaption(false), 2000);
    } catch {
      showToast("Gagal menyalin caption secara otomatis.");
    }
  };

  const activeFilterCss =
    PHOTOBOX_FILTERS.find((f) => f.id === filterId)?.cssFilter ?? "none";

  // Preview photo geometry matching 4K canvas cover scale
  const previewPhotoStyle = useMemo(() => {
    if (!photoImg) return undefined;
    const previewScale = stageWidth / EXPORT_WIDTH;
    const coverScale = Math.max(
      EXPORT_WIDTH / photoImg.naturalWidth,
      EXPORT_HEIGHT / photoImg.naturalHeight
    );
    const widthPct = ((photoImg.naturalWidth * coverScale) / EXPORT_WIDTH) * 100;
    const heightPct = ((photoImg.naturalHeight * coverScale) / EXPORT_HEIGHT) * 100;

    return {
      width: `${widthPct}%`,
      height: `${heightPct}%`,
      left: "50%",
      top: "50%",
      filter: activeFilterCss,
      transform: `translate(calc(-50% + ${offsetX * previewScale}px), calc(-50% + ${
        offsetY * previewScale
      }px)) rotate(${rotation}deg) scale(${flipX ? -zoom : zoom}, ${zoom})`,
    } as React.CSSProperties;
  }, [activeFilterCss, flipX, offsetX, offsetY, photoImg, rotation, stageWidth, zoom]);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Animated Toast Notification */}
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

      {/* 2-Column Photobox Layout: Mobile puts Stage on top (order-1), Desktop puts Controls Left (lg:order-1) & Stage Right (lg:order-2) */}
      <div className="-mt-10 relative z-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (Desktop): Panel Perintilan & Kontrol */}
        <div className="relative z-30 order-2 space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-6 lg:order-1 lg:col-span-5">
          {/* 1. Sumber Foto */}
          <div>
            <h2 className="font-heading text-sm font-bold text-slate-900">
              Sumber Foto Photobox
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-3 text-xs font-bold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8] sm:text-sm"
              >
                <ImagePlus className="h-4 w-4 shrink-0" />
                <span>Unggah Galeri</span>
              </motion.button>

              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={() => void startCamera(facingMode)}
                className={`flex items-center justify-center gap-2 rounded-2xl border px-3.5 py-3 text-xs font-bold transition-colors sm:text-sm ${
                  cameraOpen
                    ? "border-[#1D4ED8] bg-[#1D4ED8] text-white"
                    : "border-slate-200 bg-[#F8FAFC] text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-[#1D4ED8]"
                }`}
              >
                <Camera className="h-4 w-4 shrink-0" />
                <span>Buka Kamera</span>
              </motion.button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            {cameraError && (
              <p className="mt-2 text-xs font-medium text-rose-600">
                {cameraError}
              </p>
            )}
          </div>

          {/* 2. Kontrol Kamera (muncul saat mode kamera aktif) */}
          <AnimatePresence>
            {cameraOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-3 rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1D4ED8]">
                      <Timer className="h-3.5 w-3.5" />
                      <span>Timer Photobox</span>
                    </span>
                    <button
                      type="button"
                      onClick={stopCamera}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-rose-600"
                    >
                      <X className="h-3.5 w-3.5" />
                      <span>Tutup</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {([0, 3, 5] as TimerDuration[]).map((sec) => (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => setTimerSeconds(sec)}
                        className={`rounded-xl border py-1.5 text-xs font-semibold transition-all ${
                          timerSeconds === sec
                            ? "border-[#2563EB] bg-[#2563EB] text-white"
                            : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                        }`}
                      >
                        {sec === 0 ? "Langsung" : `${sec} Detik`}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={handleFlipCameraFacing}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <SwitchCamera className="h-3.5 w-3.5" />
                      <span>Ganti Lensa</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMirrorCamera((m) => !m)}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    >
                      <FlipHorizontal2 className="h-3.5 w-3.5" />
                      <span>Mirror: {mirrorCamera ? "On" : "Off"}</span>
                    </button>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    disabled={countdown !== null}
                    onClick={handleTriggerShutter}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-[#1D4ED8] disabled:opacity-60"
                  >
                    <Camera className="h-4 w-4" />
                    <span>
                      {countdown !== null
                        ? `Bersiap (${countdown})...`
                        : "Jepret Foto"}
                    </span>
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <hr className="border-slate-100" />

          {/* 3. Penyesuaian Foto */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-heading text-sm font-bold text-slate-900">
                <SlidersHorizontal className="h-4 w-4 text-[#1D4ED8]" />
                <span>Penyesuaian Foto</span>
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setFlipX((prev) => !prev)}
                  className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    flipX
                      ? "border-[#1D4ED8] bg-blue-50 text-[#1D4ED8]"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <FlipHorizontal2 className="h-3.5 w-3.5" />
                  <span>Flip</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetPosition}
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            <div className="mt-3.5 space-y-3">
              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-600">
                  <span>Zoom</span>
                  <span className="font-semibold text-slate-900">
                    {zoom.toFixed(2)}x
                  </span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="3"
                  step="0.02"
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-[#1D4ED8]"
                />
              </div>

              <div>
                <div className="mb-1 flex justify-between text-xs text-slate-600">
                  <span>Rotasi</span>
                  <span className="font-semibold text-slate-900">
                    {rotation} deg
                  </span>
                </div>
                <input
                  type="range"
                  min="-45"
                  max="45"
                  step="1"
                  value={rotation}
                  onChange={(e) => setRotation(parseInt(e.target.value, 10))}
                  className="w-full accent-[#1D4ED8]"
                />
              </div>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 4. Filter Warna Photobox */}
          <div>
            <h2 className="font-heading text-sm font-bold text-slate-900">
              Filter Warna Photobox
            </h2>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {PHOTOBOX_FILTERS.map((f) => {
                const active = f.id === filterId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterId(f.id)}
                    className={`relative rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-transparent text-white"
                        : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="photobox-filter-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-[#2563EB]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 5. Aksi Akhir: Unduh 4K & Caption Siap Pakai */}
          <div className="space-y-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              disabled={exportState === "loading"}
              onClick={() => void handleDownload4k()}
              className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-[#2563EB] px-4 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1D4ED8] disabled:opacity-75"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[320%]"
              />
              {exportState === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Merender PNG 4K...</span>
                </>
              ) : exportState === "done" ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Berhasil Diunduh (4K)</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Unduh Foto 4K (PNG)</span>
                </>
              )}
            </motion.button>

            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Sparkles className="h-3.5 w-3.5 text-[#1D4ED8]" />
                  <span>Caption Siap Pakai</span>
                </span>
                <button
                  type="button"
                  onClick={() => void handleCopyCaption()}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {copiedCaption ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin Caption</span>
                    </>
                  )}
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {readyCaption}
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (Desktop) / TOP (Mobile): Photobox Photo Stage */}
        <div
          style={{
            backgroundImage:
              "radial-gradient(#CBD5E1 1.15px, transparent 1.15px)",
            backgroundSize: "18px 18px",
          }}
          className="order-1 relative flex flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200 bg-slate-50/95 p-5 shadow-lg shadow-slate-900/5 sm:p-8 lg:order-2 lg:col-span-7"
        >
          {/* Ambient studio glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-blue-400/15 blur-3xl"
          />

          {/* 4:5 Photobox Stage */}
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            style={{
              backgroundColor: "#f8fafc",
              backgroundImage:
                "linear-gradient(45deg, #e2e8f0 25%, transparent 25%), linear-gradient(-45deg, #e2e8f0 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #e2e8f0 75%), linear-gradient(-45deg, transparent 75%, #e2e8f0 75%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0",
            }}
            className={`relative z-10 aspect-[4/5] w-full max-w-[440px] select-none overflow-hidden rounded-2xl border border-slate-200 shadow-xl ${
              photoImg && !cameraOpen
                ? "cursor-grab touch-none active:cursor-grabbing"
                : "cursor-default"
            }`}
          >
            {/* Layer 1 (z-10): Live Camera Video OR Uploaded/Captured Photo */}
            {cameraOpen ? (
              <video
                ref={videoRef}
                playsInline
                muted
                style={{ filter: activeFilterCss }}
                className={`absolute inset-0 z-10 h-full w-full object-cover ${
                  mirrorCamera ? "-scale-x-100" : ""
                }`}
              />
            ) : photoSrc && photoImg ? (
              <motion.div
                key={photoKey}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 z-10"
              >
                {/* Plain <img> so Framer Motion does not overwrite inline transform */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photoSrc}
                  alt="Foto Pengunjung Twibbon"
                  draggable={false}
                  style={previewPhotoStyle}
                  className="pointer-events-none absolute max-w-none select-none"
                />
              </motion.div>
            ) : (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-100/75 px-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-slate-400 shadow-xs">
                  <Camera className="h-6 w-6" />
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-600 sm:text-sm">
                  Unggah foto atau buka kamera untuk mulai berpose di dalam frame
                </p>
              </div>
            )}

            {/* Layer 2 (z-20): Official Transparent Twibbon Overlay (never blocks pointer events) */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={OVERLAY_SRC}
              alt="Frame Resmi SKANIC Open House 2027"
              draggable={false}
              className="pointer-events-none absolute inset-0 z-20 h-full w-full object-cover select-none"
            />

            {/* Layer 3 (z-30): Official Transparent SKANIC Shield Logo */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={LOGO_SRC}
              alt="Logo Resmi SMKN 1 Ciomas"
              draggable={false}
              style={{
                left: `${TWIBBON_LOGO_BOX.leftPct}%`,
                top: `${TWIBBON_LOGO_BOX.topPct}%`,
                width: `${TWIBBON_LOGO_BOX.widthPct}%`,
              }}
              className="pointer-events-none absolute z-30 h-auto select-none object-contain drop-shadow-sm"
            />

            {/* Countdown Spring Overlay */}
            <AnimatePresence>
              {countdown !== null && (
                <motion.div
                  key={countdown}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.35 }}
                  transition={{ type: "spring", stiffness: 360, damping: 22 }}
                  className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-slate-900/20"
                >
                  <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/90 font-heading text-5xl font-extrabold text-[#1D4ED8] shadow-2xl">
                    {countdown}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Camera Shutter Flash Effect (250ms) */}
            <AnimatePresence>
              {flashActive && (
                <motion.div
                  initial={{ opacity: 0.95 }}
                  animate={{ opacity: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 z-50 bg-white"
                />
              )}
            </AnimatePresence>
          </div>

          <p className="relative z-10 mt-4 text-center text-xs font-medium text-slate-500">
            {cameraOpen
              ? "Posisikan wajah di tengah bingkai, lalu tekan Jepret Foto."
              : photoImg
              ? "Geser foto langsung di stage atau gunakan scroll / cubit layar untuk zoom."
              : "Resolusi ekspor otomatis: 4K (2160 x 2700 px) PNG tajam."}
          </p>
        </div>
      </div>
    </main>
  );
}
