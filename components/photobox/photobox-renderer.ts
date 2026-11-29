import type { MajorCode } from "@/lib/types";

export type PhotoboxFrameId =
  | "classic-white"
  | "royal-blue"
  | "emerald-teal"
  | "dark-slate";

export type PhotoboxColorFilterId =
  | "original"
  | "bright"
  | "soft-warm"
  | "vintage"
  | "bw";

export type PhotoboxStickerId =
  | "logo"
  | "smk-pk"
  | "skanic-27"
  | "major-badge"
  | "sparkle"
  | "date-ribbon";

export const PHOTOBOX_FRAMES: {
  id: PhotoboxFrameId;
  label: string;
  bg: string;
  border: string;
  slotBg: string;
  titleColor: string;
  subColor: string;
  accent: string;
}[] = [
  {
    id: "classic-white",
    label: "SKANIC Classic White",
    bg: "#FFFFFF",
    border: "#E2E8F0",
    slotBg: "#F1F5F9",
    titleColor: "#0F172A",
    subColor: "#2563EB",
    accent: "#2563EB",
  },
  {
    id: "royal-blue",
    label: "Royal Blue Edition",
    bg: "#1D4ED8",
    border: "#1E40AF",
    slotBg: "#1E3A8A",
    titleColor: "#FFFFFF",
    subColor: "#BFDBFE",
    accent: "#FBBF24",
  },
  {
    id: "emerald-teal",
    label: "Emerald Teal Strip",
    bg: "#0F766E",
    border: "#115E59",
    slotBg: "#134E4A",
    titleColor: "#FFFFFF",
    subColor: "#CCFBF1",
    accent: "#FBBF24",
  },
  {
    id: "dark-slate",
    label: "Minimalist Dark Slate",
    bg: "#0F172A",
    border: "#1E293B",
    slotBg: "#1E293B",
    titleColor: "#F8FAFC",
    subColor: "#93C5FD",
    accent: "#3B82F6",
  },
];

export const PHOTOBOX_COLOR_FILTERS: {
  id: PhotoboxColorFilterId;
  label: string;
  cssFilter: string;
}[] = [
  { id: "original", label: "Original", cssFilter: "none" },
  {
    id: "bright",
    label: "Cerah",
    cssFilter: "brightness(1.12) saturate(1.06)",
  },
  {
    id: "soft-warm",
    label: "Soft Warm",
    cssFilter: "sepia(0.16) saturate(1.15) brightness(1.05)",
  },
  {
    id: "vintage",
    label: "Film Vintage",
    cssFilter: "sepia(0.28) contrast(1.08) brightness(0.96)",
  },
  {
    id: "bw",
    label: "B&W",
    cssFilter: "grayscale(1) contrast(1.12)",
  },
];

export const PHOTOBOX_STICKERS: {
  id: PhotoboxStickerId;
  label: string;
}[] = [
  { id: "logo", label: "Logo SKANIC" },
  { id: "smk-pk", label: "Badge SMK PK" },
  { id: "skanic-27", label: "SKANIC 27" },
  { id: "major-badge", label: "Badge Jurusan" },
  { id: "sparkle", label: "Sparkle Vektor" },
  { id: "date-ribbon", label: "Pita 2027" },
];

export const FOOTER_TEXT_PRESETS = [
  "Selamat Datang di SKANIC",
  "SKANIC Open House 2027",
  "Siap Berkarya di SMKN 1 Ciomas",
];

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

function getLayoutSpec(count: number): {
  width: number;
  height: number;
  slots: Rect[];
  footerY: number;
} {
  const pad = 64;
  const topHeader = 110;
  const gap = 28;
  const footerHeight = 190;

  // 1 photo: classic polaroid card
  if (count === 1) {
    const width = 1200;
    const slotW = width - pad * 2;
    const slotH = 1040;
    const height = topHeader + slotH + footerHeight;
    return {
      width,
      height,
      slots: [{ x: pad, y: topHeader, w: slotW, h: slotH }],
      footerY: topHeader + slotH + 46,
    };
  }

  // 2-3 photos: vertical classic photo strip
  if (count === 2 || count === 3) {
    const width = 1040;
    const slotW = width - pad * 2;
    const slotH = count === 2 ? 640 : 540;
    const slots: Rect[] = [];
    for (let i = 0; i < count; i++) {
      slots.push({
        x: pad,
        y: topHeader + i * (slotH + gap),
        w: slotW,
        h: slotH,
      });
    }
    const lastBottom = topHeader + count * slotH + (count - 1) * gap;
    return {
      width,
      height: lastBottom + footerHeight,
      slots,
      footerY: lastBottom + 44,
    };
  }

  // 4 photos: balanced 2x2 modern collage grid
  if (count === 4) {
    const width = 1480;
    const colW = (width - pad * 2 - gap) / 2;
    const slotH = 740;
    const slots: Rect[] = [];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        slots.push({
          x: pad + c * (colW + gap),
          y: topHeader + r * (slotH + gap),
          w: colW,
          h: slotH,
        });
      }
    }
    const lastBottom = topHeader + 2 * slotH + gap;
    return {
      width,
      height: lastBottom + footerHeight,
      slots,
      footerY: lastBottom + 44,
    };
  }

  // 5 photos: 1 wide hero top + 2x2 grid below
  const width = 1480;
  const fullW = width - pad * 2;
  const heroH = 620;
  const colW = (fullW - gap) / 2;
  const cellH = 520;
  const slots: Rect[] = [{ x: pad, y: topHeader, w: fullW, h: heroH }];
  const gridStartY = topHeader + heroH + gap;
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 2; c++) {
      slots.push({
        x: pad + c * (colW + gap),
        y: gridStartY + r * (cellH + gap),
        w: colW,
        h: cellH,
      });
    }
  }
  const lastBottom = gridStartY + 2 * cellH + gap;
  return {
    width,
    height: lastBottom + footerHeight,
    slots,
    footerY: lastBottom + 44,
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPillSticker(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  text: string,
  bgColor: string,
  textColor: string,
  borderColor?: string
) {
  ctx.save();
  ctx.font = "700 26px 'Plus Jakarta Sans', Inter, sans-serif";
  const metrics = ctx.measureText(text);
  const pillW = metrics.width + 44;
  const pillH = 52;

  ctx.fillStyle = bgColor;
  drawRoundedRect(ctx, x, y, pillW, pillH, 26);
  ctx.fill();

  if (borderColor) {
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = borderColor;
    ctx.stroke();
  }

  ctx.fillStyle = textColor;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, x + pillW / 2, y + pillH / 2 + 1);
  ctx.restore();
  return pillW;
}

function drawSparkleVector(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - size);
  ctx.quadraticCurveTo(cx, cy, cx + size, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy + size);
  ctx.quadraticCurveTo(cx, cy, cx - size, cy);
  ctx.quadraticCurveTo(cx, cy, cx, cy - size);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

export interface RenderPhotoboxParams {
  photoDataUrls: string[];
  frameId: PhotoboxFrameId;
  filterId: PhotoboxColorFilterId;
  stickers: PhotoboxStickerId[];
  footerText: string;
  visitorName?: string;
  desiredMajor?: MajorCode;
}

export async function renderPhotoboxDataUrl(
  params: RenderPhotoboxParams
): Promise<string> {
  const {
    photoDataUrls,
    frameId,
    filterId,
    stickers,
    footerText,
    visitorName,
    desiredMajor,
  } = params;

  const count = Math.min(Math.max(photoDataUrls.length, 1), 5);
  const layout = getLayoutSpec(count);
  const frame =
    PHOTOBOX_FRAMES.find((f) => f.id === frameId) ?? PHOTOBOX_FRAMES[0];
  const filter =
    PHOTOBOX_COLOR_FILTERS.find((f) => f.id === filterId) ??
    PHOTOBOX_COLOR_FILTERS[0];

  const canvas = document.createElement("canvas");
  canvas.width = layout.width;
  canvas.height = layout.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Frame background
  ctx.fillStyle = frame.bg;
  ctx.fillRect(0, 0, layout.width, layout.height);

  // Subtle top bar brand label
  ctx.fillStyle = frame.subColor;
  ctx.font = "700 26px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("SMKN 1 CIOMAS  |  PHOTOBOX", 64, 58);

  // Load and draw each photo slot with cover scaling
  const loadedPhotos = await Promise.all(
    photoDataUrls.slice(0, count).map((url) => loadImage(url))
  );

  layout.slots.forEach((slot, idx) => {
    const img = loadedPhotos[idx];
    ctx.save();
    drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 24);
    ctx.clip();

    ctx.fillStyle = frame.slotBg;
    ctx.fillRect(slot.x, slot.y, slot.w, slot.h);

    if (img) {
      ctx.filter = filter.cssFilter;
      const scale = Math.max(
        slot.w / img.naturalWidth,
        slot.h / img.naturalHeight
      );
      const drawW = img.naturalWidth * scale;
      const drawH = img.naturalHeight * scale;
      const dx = slot.x + (slot.w - drawW) / 2;
      const dy = slot.y + (slot.h - drawH) / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
    }
    ctx.restore();
  });

  // Footer Typography
  ctx.fillStyle = frame.titleColor;
  ctx.font = "800 42px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(footerText, 64, layout.footerY, layout.width - 360);

  if (visitorName) {
    ctx.fillStyle = frame.subColor;
    ctx.font = "600 26px Inter, sans-serif";
    ctx.fillText(
      `${visitorName}  •  SKANIC Open House 2027`,
      64,
      layout.footerY + 58,
      layout.width - 360
    );
  } else {
    ctx.fillStyle = frame.subColor;
    ctx.font = "600 24px Inter, sans-serif";
    ctx.fillText(
      "SKANIC Open House 2027  •  SMK Pusat Keunggulan",
      64,
      layout.footerY + 58,
      layout.width - 360
    );
  }

  // Exclusive SKANIC Stickers placed cleanly on margins (never covering faces)
  if (stickers.includes("logo")) {
    try {
      const logo = await loadImage("/assets/logo-skanic.png");
      const logoH = 74;
      const logoW = logoH * (logo.naturalWidth / Math.max(logo.naturalHeight, 1));
      ctx.drawImage(logo, layout.width - 64 - logoW, 20, logoW, logoH);
    } catch {
      // Ignore if logo fails
    }
  }

  let badgeCursorX = layout.width - 64;
  const badgeRowY = layout.footerY + 10;

  if (stickers.includes("date-ribbon")) {
    const w = drawPillSticker(
      ctx,
      badgeCursorX - 110,
      badgeRowY,
      "2027",
      "#F59E0B",
      "#FFFFFF"
    );
    badgeCursorX -= w + 12;
  }

  if (stickers.includes("smk-pk")) {
    const w = drawPillSticker(
      ctx,
      badgeCursorX - 150,
      badgeRowY,
      "SMK PK",
      frameId === "classic-white" ? "#EFF6FF" : "#FFFFFF",
      "#1D4ED8",
      "#BFDBFE"
    );
    badgeCursorX -= w + 12;
  }

  if (stickers.includes("major-badge") && desiredMajor) {
    drawPillSticker(
      ctx,
      64,
      layout.footerY + 98,
      `JURUSAN ${desiredMajor}`,
      frameId === "classic-white" ? "#2563EB" : "#FBBF24",
      frameId === "classic-white" ? "#FFFFFF" : "#0F172A"
    );
  }

  if (stickers.includes("skanic-27")) {
    drawPillSticker(
      ctx,
      layout.width - 240,
      layout.footerY + 84,
      "SKANIC 27",
      frame.accent,
      frameId === "royal-blue" || frameId === "emerald-teal"
        ? "#0F172A"
        : "#FFFFFF"
    );
  }

  if (stickers.includes("sparkle")) {
    drawSparkleVector(ctx, layout.width - 285, 58, 22, "#FBBF24");
    drawSparkleVector(ctx, 44, layout.footerY + 20, 16, frame.accent);
  }

  return canvas.toDataURL("image/png", 1.0);
}
