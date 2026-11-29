import type { MajorCode } from "@/lib/types";
import {
  ACCESSORY_SVG_DATA,
  PHOTOBOX_ACCESSORY_CATALOG,
  type PhotoboxPlacedAccessory,
} from "./PhotoboxAccessories";

export type PhotoboxFrameId =
  | "classic-white"
  | "sky-blue"
  | "emerald-teal"
  | "warm-khaki"
  | "tech-grid"
  | "midnight-studio";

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
  description: string;
  bg: string;
  border: string;
  slotBg: string;
  titleColor: string;
  subColor: string;
  accent: string;
  badgeBg: string;
}[] = [
  {
    id: "classic-white",
    label: "Classic Polaroid White",
    description: "Putih bersih dengan tipografi biru SKANIC dan aksen elegan",
    bg: "#FFFFFF",
    border: "#E2E8F0",
    slotBg: "#F1F5F9",
    titleColor: "#0F172A",
    subColor: "#2563EB",
    accent: "#2563EB",
    badgeBg: "#EFF6FF",
  },
  {
    id: "sky-blue",
    label: "SKANIC Sky Blue",
    description: "Gradasi lembut biru langit khas portal SKANIC dengan watermark SKANIC 27",
    bg: "#E0F2FE",
    border: "#BAE6FD",
    slotBg: "#F0F9FF",
    titleColor: "#0369A1",
    subColor: "#0284C7",
    accent: "#0284C7",
    badgeBg: "#FFFFFF",
  },
  {
    id: "emerald-teal",
    label: "Emerald Teal Edition",
    description: "Senada dengan Twibbon resmi SKANIC & aksen kuning hangat",
    bg: "#064E3B",
    border: "#047857",
    slotBg: "#065F46",
    titleColor: "#FFFFFF",
    subColor: "#A7F3D0",
    accent: "#F59E0B",
    badgeBg: "#047857",
  },
  {
    id: "warm-khaki",
    label: "Warm Khaki Teacher",
    description: "Nuansa hangat seragam guru SKANIC dengan tipografi cokelat estetik",
    bg: "#F5EFE6",
    border: "#E8DFD0",
    slotBg: "#EFE8DC",
    titleColor: "#451A03",
    subColor: "#78350F",
    accent: "#B45309",
    badgeBg: "#FAF6F0",
  },
  {
    id: "tech-grid",
    label: "Vokasi Tech Grid",
    description: "Latar blueprint teknik abu-abu lembut dengan kode 5 jurusan",
    bg: "#F1F5F9",
    border: "#CBD5E1",
    slotBg: "#E2E8F0",
    titleColor: "#0F172A",
    subColor: "#475569",
    accent: "#2563EB",
    badgeBg: "#FFFFFF",
  },
  {
    id: "midnight-studio",
    label: "Midnight Studio",
    description: "Slate gelap matte modern yang memberi kontras tinggi pada foto",
    bg: "#0F172A",
    border: "#1E293B",
    slotBg: "#1E293B",
    titleColor: "#F8FAFC",
    subColor: "#94A3B8",
    accent: "#38BDF8",
    badgeBg: "#1E293B",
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
  "SKANIC Open House 2027 — Siap Berkarya",
  "Calon Siswa SMKN 1 Ciomas 2027",
  "SMK Bisa, SMK Hebat, SKANIC Juara",
];

interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export function getLayoutSpec(count: number): {
  width: number;
  height: number;
  slots: Rect[];
  footerY: number;
} {
  const pad = 64;
  const topHeader = 110;
  const gap = 28;
  const footerHeight = 230;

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
      footerY: topHeader + slotH + 36,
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
      footerY: lastBottom + 36,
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
      footerY: lastBottom + 36,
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
    footerY: lastBottom + 36,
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
  ctx.font = "700 24px 'Plus Jakarta Sans', Inter, sans-serif";
  const metrics = ctx.measureText(text);
  const pillW = metrics.width + 40;
  const pillH = 48;

  ctx.fillStyle = bgColor;
  drawRoundedRect(ctx, x, y, pillW, pillH, 24);
  ctx.fill();

  if (borderColor) {
    ctx.lineWidth = 2;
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
  placedAccessories?: PhotoboxPlacedAccessory[];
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
    placedAccessories = [],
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

  // 1. Frame Background Painting
  if (frameId === "sky-blue") {
    // Soft sky gradient
    const grad = ctx.createLinearGradient(0, 0, 0, layout.height);
    grad.addColorStop(0, "#E0F2FE");
    grad.addColorStop(1, "#BAE6FD");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, layout.width, layout.height);

    // Subtle decorative cloud/watermark in corner
    ctx.save();
    ctx.fillStyle = "rgba(2, 132, 199, 0.08)";
    ctx.font = "900 120px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "right";
    ctx.textBaseline = "bottom";
    ctx.fillText("SKANIC 27", layout.width - 40, layout.height - 20);
    ctx.restore();
  } else if (frameId === "tech-grid") {
    // Technical Blueprint Grid background
    ctx.fillStyle = frame.bg;
    ctx.fillRect(0, 0, layout.width, layout.height);

    ctx.save();
    ctx.strokeStyle = "rgba(71, 85, 105, 0.12)";
    ctx.lineWidth = 1;
    const gridSize = 40;
    for (let x = 0; x < layout.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, layout.height);
      ctx.stroke();
    }
    for (let y = 0; y < layout.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(layout.width, y);
      ctx.stroke();
    }

    // Blueprint corner marks
    ctx.strokeStyle = "rgba(37, 99, 235, 0.4)";
    ctx.lineWidth = 2;
    ctx.strokeRect(20, 20, layout.width - 40, layout.height - 40);
    ctx.restore();
  } else if (frameId === "emerald-teal") {
    // Deep emerald gradient
    const grad = ctx.createLinearGradient(0, 0, layout.width, layout.height);
    grad.addColorStop(0, "#064E3B");
    grad.addColorStop(0.5, "#047857");
    grad.addColorStop(1, "#065F46");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, layout.width, layout.height);
  } else {
    ctx.fillStyle = frame.bg;
    ctx.fillRect(0, 0, layout.width, layout.height);
  }

  // 2. Subtle Top Header Label
  ctx.fillStyle = frame.subColor;
  ctx.font = "700 24px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillText("SMKN 1 CIOMAS  |  PHOTOBOX 2027", 64, 58);

  // 3. Load & Draw Photo Slots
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

    // Subtle outline around slot
    ctx.save();
    ctx.strokeStyle = frame.border;
    ctx.lineWidth = 1.5;
    drawRoundedRect(ctx, slot.x, slot.y, slot.w, slot.h, 24);
    ctx.stroke();
    ctx.restore();
  });

  // 4. Footer Section Typography (Multi-Row Layout - No Overlapping)
  // Row 1: Main Title
  ctx.fillStyle = frame.titleColor;
  ctx.font = "800 36px 'Plus Jakarta Sans', Inter, sans-serif";
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillText(footerText, 64, layout.footerY, layout.width - 128);

  // Row 2: Subtitle / Visitor Name
  ctx.fillStyle = frame.subColor;
  ctx.font = "600 22px Inter, sans-serif";
  const subText = visitorName
    ? `${visitorName}  •  SMKN 1 Ciomas Open House 2027`
    : "SMK Pusat Keunggulan  •  PPLG • Animasi • BCF • TO • TPFL";
  ctx.fillText(subText, 64, layout.footerY + 46, layout.width - 128);

  // 5. Margin Static Stickers & Badges (Row 3: Dedicated Badges Row, Never Colliding with Text)
  if (stickers.includes("logo")) {
    try {
      const logo = await loadImage("/assets/logo-skanic.png");
      const logoH = 72;
      const logoW =
        logoH * (logo.naturalWidth / Math.max(logo.naturalHeight, 1));
      ctx.drawImage(logo, layout.width - 64 - logoW, 22, logoW, logoH);
    } catch {
      // Ignore if logo unavailable
    }
  }

  // Row 3 for Badges at layout.footerY + 92 (distinct vertical line!)
  let badgeCursorX = 64;
  const badgeRowY = layout.footerY + 92;

  if (stickers.includes("smk-pk")) {
    const w = drawPillSticker(
      ctx,
      badgeCursorX,
      badgeRowY,
      "SMK PK",
      frame.id === "midnight-studio" ? "#38BDF8" : "#2563EB",
      "#FFFFFF"
    );
    badgeCursorX += w + 14;
  }

  if (stickers.includes("major-badge") && desiredMajor) {
    const w = drawPillSticker(
      ctx,
      badgeCursorX,
      badgeRowY,
      desiredMajor,
      "#10B981",
      "#FFFFFF"
    );
    badgeCursorX += w + 14;
  }

  if (stickers.includes("date-ribbon")) {
    const w = drawPillSticker(
      ctx,
      badgeCursorX,
      badgeRowY,
      "2027",
      frame.accent,
      "#FFFFFF"
    );
    badgeCursorX += w + 14;
  }

  if (stickers.includes("sparkle")) {
    drawSparkleVector(ctx, badgeCursorX + 16, badgeRowY + 24, 14, frame.accent);
  }

  // 6. Placed Interactive Cute Accessories (Vector SVG HD Die-cut Stickers)
  if (placedAccessories && placedAccessories.length > 0) {
    for (const acc of placedAccessories) {
      try {
        const svgString = ACCESSORY_SVG_DATA[acc.type];
        if (!svgString) continue;

        const meta =
          PHOTOBOX_ACCESSORY_CATALOG.find((m) => m.type === acc.type) ??
          PHOTOBOX_ACCESSORY_CATALOG[0];

        // Proportional scale strictly synced with preview
        const scaleVal = typeof acc.scale === "number" ? acc.scale : 1.0;
        const drawW = (meta.baseWidthPct / 100) * layout.width * scaleVal;
        const drawH = drawW * (meta.aspectRatio || 1);

        // Position from normalized percentage
        const posX = (acc.x / 100) * layout.width;
        const posY = (acc.y / 100) * layout.height;

        const dataUri =
          "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svgString);
        const accImg = await loadImage(dataUri);

        ctx.save();
        ctx.drawImage(
          accImg,
          posX - drawW / 2,
          posY - drawH / 2,
          drawW,
          drawH
        );
        ctx.restore();
      } catch (err) {
        console.error("Failed to render accessory on canvas:", acc.type, err);
      }
    }
  }

  return canvas.toDataURL("image/png");
}
