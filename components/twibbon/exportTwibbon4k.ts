export type PhotoboxFilterId = "original" | "bright" | "warm" | "vivid" | "bw";

export const EXPORT_WIDTH = 2160;
export const EXPORT_HEIGHT = 2700;
export const OVERLAY_SRC = "/assets/twibbon-skanic-2027.png?v=2";
export const LOGO_SRC = "/assets/logo-skanic.png?v=1";

// Normalized position of the official shield logo on the top-right of the Twibbon
export const TWIBBON_LOGO_BOX = {
  leftPct: 74.8,
  topPct: 3.5,
  widthPct: 16.6,
};

export const PHOTOBOX_FILTERS: {
  id: PhotoboxFilterId;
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
    id: "warm",
    label: "Warm",
    cssFilter: "sepia(0.18) saturate(1.18) brightness(1.04)",
  },
  {
    id: "vivid",
    label: "Vivid",
    cssFilter: "contrast(1.14) saturate(1.28)",
  },
  {
    id: "bw",
    label: "B&W",
    cssFilter: "grayscale(1) contrast(1.1)",
  },
];

export interface ExportTwibbonParams {
  photo: HTMLImageElement | null;
  offsetX: number;
  offsetY: number;
  zoom: number;
  rotation: number;
  flipX: boolean;
  filterId: PhotoboxFilterId;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Gagal memuat gambar: ${src}`));
    img.src = src;
  });
}

export async function exportTwibbon4kBlob(
  params: ExportTwibbonParams
): Promise<Blob> {
  const { photo, offsetX, offsetY, zoom, rotation, flipX, filterId } = params;

  const canvas = document.createElement("canvas");
  canvas.width = EXPORT_WIDTH;
  canvas.height = EXPORT_HEIGHT;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context tidak tersedia");
  }

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  // Layer 1: Solid neutral backdrop behind the transparent cutout
  ctx.fillStyle = "#F1F5F9";
  ctx.fillRect(0, 0, EXPORT_WIDTH, EXPORT_HEIGHT);

  // Layer 2: User photo transformed in 4K coordinate space
  if (photo) {
    const filter =
      PHOTOBOX_FILTERS.find((f) => f.id === filterId) ?? PHOTOBOX_FILTERS[0];
    const coverScale = Math.max(
      EXPORT_WIDTH / photo.naturalWidth,
      EXPORT_HEIGHT / photo.naturalHeight
    );
    const baseW = photo.naturalWidth * coverScale;
    const baseH = photo.naturalHeight * coverScale;

    ctx.save();
    ctx.filter = filter.cssFilter;
    ctx.translate(EXPORT_WIDTH / 2 + offsetX, EXPORT_HEIGHT / 2 + offsetY);
    ctx.rotate((rotation * Math.PI) / 180);
    ctx.scale(flipX ? -zoom : zoom, zoom);
    ctx.drawImage(photo, -baseW / 2, -baseH / 2, baseW, baseH);
    ctx.restore();
  }

  // Layer 3: Official transparent Twibbon overlay
  const overlay = await loadImage(OVERLAY_SRC);
  ctx.drawImage(overlay, 0, 0, EXPORT_WIDTH, EXPORT_HEIGHT);

  // Layer 4: Official transparent SKANIC shield logo on top-right
  try {
    const logo = await loadImage(LOGO_SRC);
    const logoW = EXPORT_WIDTH * (TWIBBON_LOGO_BOX.widthPct / 100);
    const logoH = logoW * (logo.naturalHeight / Math.max(logo.naturalWidth, 1));
    const logoX = EXPORT_WIDTH * (TWIBBON_LOGO_BOX.leftPct / 100);
    const logoY = EXPORT_HEIGHT * (TWIBBON_LOGO_BOX.topPct / 100);
    ctx.drawImage(logo, logoX, logoY, logoW, logoH);
  } catch {
    // Keep export functional even if logo fails to load
  }

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Gagal mengekspor gambar PNG 4K"));
        }
      },
      "image/png",
      1.0
    );
  });
}
