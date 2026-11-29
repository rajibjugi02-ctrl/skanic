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
  Loader2,
  RotateCcw,
  Sparkles,
  SwitchCamera,
  Type,
} from "lucide-react";
import {
  FOOTER_TEXT_PRESETS,
  PHOTOBOX_COLOR_FILTERS,
  PHOTOBOX_FRAMES,
  PHOTOBOX_STICKERS,
  renderPhotoboxDataUrl,
  type PhotoboxColorFilterId,
  type PhotoboxFrameId,
  type PhotoboxStickerId,
} from "@/components/photobox/photobox-renderer";

function sleep(ms: number) {
  return new Promise<void>((resolve) => window.setTimeout(resolve, ms));
}

export function PhotoboxStudio() {
  const { data: session } = useSession();
  const profile = session?.user?.profile;

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const cancelledRef = useRef(false);

  // Customization state
  const [shotCount, setShotCount] = useState<number>(3);
  const [frameId, setFrameId] = useState<PhotoboxFrameId>("classic-white");
  const [filterId, setFilterId] = useState<PhotoboxColorFilterId>("original");
  const [stickers, setStickers] = useState<PhotoboxStickerId[]>([
    "logo",
    "smk-pk",
    "skanic-27",
  ]);
  const [footerText, setFooterText] = useState<string>(FOOTER_TEXT_PRESETS[0]);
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

  // Captured photos & rendered result
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [resultDataUrl, setResultDataUrl] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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
      .getUserMedia({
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
        setMirrorCamera(true);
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
            "Kamera tidak dapat diakses. Pastikan izin kamera di browser diaktifkan."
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

  // Ensure <video> attaches stream whenever camera view is shown
  useEffect(() => {
    if (!resultDataUrl && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      void videoRef.current.play().catch(() => {});
    }
  }, [resultDataUrl, cameraReady]);

  // Re-render final photobox strip/grid whenever customization changes after capture
  useEffect(() => {
    if (capturedPhotos.length === 0 || isCapturing) return;
    let active = true;

    renderPhotoboxDataUrl({
      photoDataUrls: capturedPhotos,
      frameId,
      filterId,
      stickers,
      footerText,
      visitorName: includeVisitorName
        ? profile?.fullName || session?.user?.name || undefined
        : undefined,
      desiredMajor: profile?.desiredMajor,
    })
      .then((url) => {
        if (active) {
          setResultDataUrl(url);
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
    footerText,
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
      showToast(`${shots.length} foto berhasil diambil.`);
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

  const handleDownloadResult = () => {
    if (!resultDataUrl) return;
    const link = document.createElement("a");
    link.download = `skanic-photobox-2027-${Date.now()}.png`;
    link.href = resultDataUrl;
    link.click();
    showToast("Hasil SKANIC Photobox HD berhasil diunduh.");
  };

  const activeFilterCss =
    PHOTOBOX_COLOR_FILTERS.find((f) => f.id === filterId)?.cssFilter ?? "none";

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 sm:py-8">
      {/* Animated Toast */}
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

      {/* 2-Column Layout: Mobile puts Camera/Result on top (order-1), Desktop puts Controls Left (lg:order-1) */}
      <div className="-mt-10 relative z-20 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (Desktop): Panel Perintilan & Kustomisasi */}
        <div className="relative z-30 order-2 space-y-5 rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-lg shadow-slate-900/5 sm:p-6 lg:order-1 lg:col-span-5">
          {/* 1. Jumlah Foto (1-5) */}
          <div>
            <h2 className="font-heading text-sm font-bold text-[#0F172A]">
              Jumlah Foto (1–5 Kali Jepret)
            </h2>
            <div className="mt-2.5 grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((count) => {
                const active = shotCount === count;
                return (
                  <button
                    key={count}
                    type="button"
                    disabled={isCapturing}
                    onClick={() => setShotCount(count)}
                    className={`relative rounded-xl border py-2 text-xs font-bold transition-colors disabled:opacity-50 ${
                      active
                        ? "border-transparent text-white"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-slate-300"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="photobox-shot-count"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-[#2563EB]"
                      />
                    )}
                    <span className="relative z-10">{count} Foto</span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 2. Pilihan Frame / Kartu Photobox */}
          <div>
            <h2 className="font-heading text-sm font-bold text-[#0F172A]">
              Tema Frame Photobox
            </h2>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              {PHOTOBOX_FRAMES.map((frame) => {
                const active = frame.id === frameId;
                return (
                  <button
                    key={frame.id}
                    type="button"
                    onClick={() => setFrameId(frame.id)}
                    className={`relative flex items-center gap-2.5 rounded-2xl border p-3 text-left text-xs font-semibold transition-colors ${
                      active
                        ? "border-transparent text-[#2563EB]"
                        : "border-[#E2E8F0] bg-white text-[#475569] hover:border-slate-300"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="photobox-frame-ring"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-2xl border-2 border-[#2563EB] bg-blue-50/50"
                      />
                    )}
                    <span
                      className="relative z-10 h-5 w-5 shrink-0 rounded-full border border-slate-300"
                      style={{ backgroundColor: frame.bg }}
                    />
                    <span className="relative z-10 leading-tight">
                      {frame.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* 3. Stiker Eksklusif SKANIC */}
          <div>
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
                <Sparkles className="h-4 w-4 text-[#F59E0B]" />
                <span>Stiker Eksklusif SKANIC</span>
              </h2>
              <span className="text-[11px] font-medium text-[#64748B]">
                {stickers.length} dipilih
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PHOTOBOX_STICKERS.map((st) => {
                const active = stickers.includes(st.id);
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => toggleSticker(st.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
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

          <hr className="border-slate-100" />

          {/* 4. Teks Footer Frame */}
          <div>
            <h2 className="flex items-center gap-1.5 font-heading text-sm font-bold text-[#0F172A]">
              <Type className="h-4 w-4 text-[#2563EB]" />
              <span>Teks Footer Frame</span>
            </h2>
            <div className="mt-2.5 space-y-2">
              {FOOTER_TEXT_PRESETS.map((preset) => {
                const active = footerText === preset;
                return (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setFooterText(preset)}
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
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs font-medium text-[#475569]">
              <input
                type="checkbox"
                checked={includeVisitorName}
                onChange={(e) => setIncludeVisitorName(e.target.checked)}
                className="h-4 w-4 rounded accent-[#2563EB]"
              />
              <span>Tampilkan nama saya dari biodata di footer</span>
            </label>
          </div>

          <hr className="border-slate-100" />

          {/* 5. Filter Kamera */}
          <div>
            <h2 className="font-heading text-sm font-bold text-[#0F172A]">
              Filter Kamera
            </h2>
            <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-5">
              {PHOTOBOX_COLOR_FILTERS.map((f) => {
                const active = f.id === filterId;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterId(f.id)}
                    className={`relative rounded-xl border px-2 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-transparent text-white"
                        : "border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-slate-300"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="photobox-studio-filter"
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
        </div>

        {/* RIGHT COLUMN (Desktop) / TOP (Mobile): Live Camera & Slide-Out Result */}
        <div
          style={{
            backgroundImage:
              "radial-gradient(#CBD5E1 1.15px, transparent 1.15px)",
            backgroundSize: "18px 18px",
          }}
          className="order-1 flex flex-col items-center rounded-3xl border border-[#E2E8F0] bg-slate-50/95 p-5 shadow-lg shadow-slate-900/5 sm:p-7 lg:order-2 lg:col-span-7"
        >
          {resultDataUrl ? (
            /* Slide-out Photo Strip / Collage Result */
            <div className="flex w-full flex-col items-center">
              <div className="mb-3 flex w-full max-w-md items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Hasil Photobox Siap</span>
                </span>
              </div>

              <motion.div
                key={capturedPhotos.length}
                initial={{ opacity: 0, y: -36, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 220, damping: 22 }}
                className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={resultDataUrl}
                  alt="Hasil SKANIC Photobox"
                  className="h-auto w-full object-contain"
                />
              </motion.div>

              <div className="mt-5 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleDownloadResult}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-4 py-3 text-sm font-bold text-white shadow-md shadow-blue-900/15 transition-colors hover:bg-[#2563EB]"
                >
                  <Download className="h-4 w-4" />
                  <span>Unduh Hasil HD (PNG)</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleRetake}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-bold text-[#0F172A] transition-colors hover:bg-slate-50"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulangi Foto</span>
                </motion.button>
              </div>
            </div>
          ) : (
            /* Live Camera Viewfinder */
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

                {!cameraReady && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/90 px-6 text-center text-white">
                    <Camera className="h-8 w-8 text-blue-400" />
                    <p className="mt-2 text-xs font-medium text-slate-300 sm:text-sm">
                      {cameraError || "Menyiapkan kamera photobox..."}
                    </p>
                  </div>
                )}

                {/* 3-2-1 Countdown Overlay */}
                <AnimatePresence>
                  {countdown !== null && (
                    <motion.div
                      key={countdown}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.3 }}
                      transition={{ type: "spring", stiffness: 360, damping: 22 }}
                      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-slate-900/25"
                    >
                      <span className="flex h-24 w-24 items-center justify-center rounded-full bg-white/95 font-heading text-5xl font-extrabold text-[#2563EB] shadow-2xl">
                        {countdown}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Shutter Flash */}
                <AnimatePresence>
                  {flashActive && (
                    <motion.div
                      initial={{ opacity: 0.95 }}
                      animate={{ opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="pointer-events-none absolute inset-0 z-30 bg-white"
                    />
                  )}
                </AnimatePresence>
              </div>

              {/* Action Buttons Below Camera */}
              <div className="mt-5 flex w-full max-w-[500px] flex-col gap-3 sm:flex-row">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={!cameraReady || isCapturing}
                  onClick={() => void handleStartPhotoboxSession()}
                  className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-[#1D4ED8] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-blue-900/15 transition-colors hover:bg-[#2563EB] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isCapturing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>
                        Mengambil Foto {currentShotIndex} dari {shotCount}...
                      </span>
                    </>
                  ) : (
                    <>
                      <Camera className="h-4 w-4" />
                      <span>Mulai Jepret ({shotCount} Foto)</span>
                    </>
                  )}
                </motion.button>

                {cameraError && (
                  <button
                    type="button"
                    onClick={() => void startCamera(facingMode)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-3.5 text-sm font-bold text-[#0F172A] hover:bg-slate-50"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Coba Lagi</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
