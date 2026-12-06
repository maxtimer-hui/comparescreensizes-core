export const INCH_TO_CM = 2.54;
export const INCH_TO_MM = 25.4;

export const ASPECT_PRESETS = [
  { id: '16:9', w: 16, h: 9, label: '16:9 Standard Widescreen' },
  { id: '16:10', w: 16, h: 10, label: '16:10 Productivity / Laptop' },
  { id: '21:9', w: 21, h: 9, label: '21:9 Ultrawide' },
  { id: '32:9', w: 32, h: 9, label: '32:9 Super-Ultrawide' },
  { id: '3:2', w: 3, h: 2, label: '3:2 Surface / Photo' },
  { id: '4:3', w: 4, h: 3, label: '4:3 Classic / iPad' },
  { id: '5:4', w: 5, h: 4, label: '5:4 Legacy Office' },
  { id: '19.5:9', w: 19.5, h: 9, label: '19.5:9 Modern Smartphone' },
];

export const MONITOR_PRESETS = [
  { id: '24-1080p', label: '24" 16:9 (1080p)', diagonalIn: 24, ratioW: 16, ratioH: 9, resW: 1920, resH: 1080, curveR: 0 },
  { id: '27-1440p', label: '27" 16:9 (1440p)', diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440, curveR: 0 },
  { id: '27-4k', label: '27" 16:9 (4K UHD)', diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160, curveR: 0 },
  { id: '27-5k', label: '27" 16:9 (5K Studio)', diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 5120, resH: 2880, curveR: 0 },
  { id: '32-4k', label: '32" 16:9 (4K UHD)', diagonalIn: 32, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160, curveR: 0 },
  { id: '34-uw', label: '34" 21:9 Ultrawide', diagonalIn: 34, ratioW: 21, ratioH: 9, resW: 3440, resH: 1440, curveR: 1800 },
  { id: '38-uw', label: '38" 21:9 Ultrawide+', diagonalIn: 38, ratioW: 21, ratioH: 9, resW: 3840, resH: 1600, curveR: 2300 },
  { id: '40-5k2k', label: '40" 21:9 (5K2K)', diagonalIn: 40, ratioW: 21, ratioH: 9, resW: 5120, resH: 2160, curveR: 2500 },
  { id: '49-suw', label: '49" 32:9 Super-UW', diagonalIn: 49, ratioW: 32, ratioH: 9, resW: 5120, resH: 1440, curveR: 1800 },
  { id: '55-tv', label: '55" 16:9 (4K TV)', diagonalIn: 55, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160, curveR: 0 },
  { id: '65-tv', label: '65" 16:9 (4K TV)', diagonalIn: 65, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160, curveR: 0 },
  { id: '75-tv', label: '75" 16:9 (4K TV)', diagonalIn: 75, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160, curveR: 0 },
];

export const TV_STANDARD_SIZES = [32, 40, 43, 48, 50, 55, 65, 75, 77, 83, 85, 98, 100];

export const LAPTOP_PRESETS = [
  { id: 'mb-13', label: '13.3" 16:9 (Ultrabook)', diagonalIn: 13.3, ratioW: 16, ratioH: 9, resW: 1920, resH: 1080, bezelSideIn: 0.28, bodyDepthIn: 8.4 },
  { id: 'air-13', label: '13.6" 16:10 (MacBook Air 13)', diagonalIn: 13.6, ratioW: 16, ratioH: 10, resW: 2560, resH: 1664, bezelSideIn: 0.22, bodyDepthIn: 8.46 },
  { id: 'win-14', label: '14.0" 16:10 (ThinkPad / XPS 14)', diagonalIn: 14.0, ratioW: 16, ratioH: 10, resW: 1920, resH: 1200, bezelSideIn: 0.24, bodyDepthIn: 8.8 },
  { id: 'mbp-14', label: '14.2" 1.54:1 (MacBook Pro 14)', diagonalIn: 14.2, ratioW: 15.4, ratioH: 10, resW: 3024, resH: 1964, bezelSideIn: 0.20, bodyDepthIn: 8.71 },
  { id: 'air-15', label: '15.3" 16:10 (MacBook Air 15)', diagonalIn: 15.3, ratioW: 16, ratioH: 10, resW: 2880, resH: 1864, bezelSideIn: 0.22, bodyDepthIn: 9.35 },
  { id: 'win-15', label: '15.6" 16:9 (Standard 15.6")', diagonalIn: 15.6, ratioW: 16, ratioH: 9, resW: 1920, resH: 1080, bezelSideIn: 0.30, bodyDepthIn: 9.8 },
  { id: 'win-16', label: '16.0" 16:10 (Modern 16" Pro)', diagonalIn: 16.0, ratioW: 16, ratioH: 10, resW: 2560, resH: 1600, bezelSideIn: 0.24, bodyDepthIn: 9.9 },
  { id: 'mbp-16', label: '16.2" 1.54:1 (MacBook Pro 16)', diagonalIn: 16.2, ratioW: 15.4, ratioH: 10, resW: 3456, resH: 2234, bezelSideIn: 0.20, bodyDepthIn: 9.77 },
  { id: 'win-17', label: '17.3" 16:9 (Desktop Replacement)', diagonalIn: 17.3, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440, bezelSideIn: 0.32, bodyDepthIn: 10.8 },
];

export const SCREEN_COLORS = [
  { stroke: '#2563eb', fill: 'rgba(37, 99, 235, 0.16)', solid: '#2563eb', name: 'Blue' },
  { stroke: '#e11d48', fill: 'rgba(225, 29, 72, 0.14)', solid: '#e11d48', name: 'Rose' },
  { stroke: '#059669', fill: 'rgba(5, 150, 105, 0.14)', solid: '#059669', name: 'Emerald' },
  { stroke: '#d97706', fill: 'rgba(217, 119, 6, 0.14)', solid: '#d97706', name: 'Amber' },
];

export function clampNumber(value, fallback, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(max, Math.max(min, n));
}

export function roundTo(value, decimals = 2) {
  if (!Number.isFinite(value)) return 0;
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function formatInches(val, decimals = 1) {
  return `${roundTo(val, decimals).toFixed(decimals)}"`;
}

export function formatCm(val, decimals = 1) {
  return `${roundTo(val * INCH_TO_CM, decimals).toFixed(decimals)} cm`;
}

export function calcScalingRecommendation(ppi) {
  const density = clampNumber(ppi, 109, 20, 900);
  if (density < 95) {
    return {
      tier: 'Low DPI',
      windowsScale: '100% (Native)',
      macosNote: 'Native 100% (1x); sub-pixel text smoothing looks soft on modern macOS.',
      badge: 'warn',
    };
  }
  if (density <= 120) {
    return {
      tier: '1x Desktop Sweet Spot',
      windowsScale: '100% (Native)',
      macosNote: 'Native 1x (100%) — matches macOS non-Retina 110 PPI baseline (e.g., 27" 1440p).',
      badge: 'ok',
    };
  }
  if (density <= 155) {
    return {
      tier: 'Medium-High DPI',
      windowsScale: '125% – 150%',
      macosNote: 'Fractional HiDPI recommended (sharper than 1x, slightly softer than native 2x).',
      badge: 'ok',
    };
  }
  if (density <= 195) {
    return {
      tier: 'High DPI (4K Monitor Zone)',
      windowsScale: '150% – 200%',
      macosNote: 'Runs 2x HiDPI ("Looks like 1080p") cleanly or crisp scaled 1440p workspace.',
      badge: 'ok',
    };
  }
  return {
    tier: 'True Retina / HiDPI',
    windowsScale: '200%+',
    macosNote: 'Ideal 2x integer Retina scaling (218+ PPI benchmark like 27" 5K / 32" 6K / MacBook).',
    badge: 'ok',
  };
}

export function calcScreenMetrics({
  diagonalIn = 27,
  ratioW = 16,
  ratioH = 9,
  resW = 2560,
  resH = 1440,
  orientation = 'landscape',
  bezelIn = 0.25,
} = {}) {
  const diag = clampNumber(diagonalIn, 27, 1, 250);
  const rawW = clampNumber(ratioW, 16, 0.1, 100);
  const rawH = clampNumber(ratioH, 9, 0.1, 100);
  const rawResW = Math.round(clampNumber(resW, 2560, 100, 16384));
  const rawResH = Math.round(clampNumber(resH, 1440, 100, 16384));
  const bezel = clampNumber(bezelIn, 0.25, 0, 5);
  const isPortrait = orientation === 'portrait';

  const effRatioW = isPortrait ? rawH : rawW;
  const effRatioH = isPortrait ? rawW : rawH;
  const effResW = isPortrait ? rawResH : rawResW;
  const effResH = isPortrait ? rawResW : rawResH;

  const hyp = Math.hypot(effRatioW, effRatioH);
  const widthIn = diag * (effRatioW / hyp);
  const heightIn = diag * (effRatioH / hyp);
  const areaSqIn = widthIn * heightIn;

  const widthCm = widthIn * INCH_TO_CM;
  const heightCm = heightIn * INCH_TO_CM;
  const diagonalCm = diag * INCH_TO_CM;
  const areaSqCm = widthCm * heightCm;

  const outerWidthIn = widthIn + bezel * 2;
  const outerHeightIn = heightIn + bezel * 2;

  const diagPx = Math.hypot(effResW, effResH);
  const ppi = diagPx / diag;
  const dotPitchMm = INCH_TO_MM / ppi;
  const megapixels = (effResW * effResH) / 1_000_000;
  // Standard Apple Retina visual acuity threshold: 1 arcminute (~3437.75 / PPI inches)
  const retinaDistanceIn = 3437.75 / ppi;
  const scaling = calcScalingRecommendation(ppi);

  return {
    diagonalIn: diag,
    diagonalCm,
    ratioW: effRatioW,
    ratioH: effRatioH,
    aspectDecimal: effRatioW / effRatioH,
    orientation: isPortrait ? 'portrait' : 'landscape',
    widthIn,
    heightIn,
    widthCm,
    heightCm,
    outerWidthIn,
    outerHeightIn,
    areaSqIn,
    areaSqCm,
    resW: effResW,
    resH: effResH,
    ppi,
    dotPitchMm,
    megapixels,
    retinaDistanceIn,
    retinaDistanceFt: retinaDistanceIn / 12,
    retinaDistanceCm: retinaDistanceIn * INCH_TO_CM,
    scaling,
  };
}

export function compareTwoScreens(screenA, screenB) {
  const a = screenA.widthIn !== undefined ? screenA : calcScreenMetrics(screenA);
  const b = screenB.widthIn !== undefined ? screenB : calcScreenMetrics(screenB);

  const widthDiffIn = b.widthIn - a.widthIn;
  const heightDiffIn = b.heightIn - a.heightIn;
  const areaDiffSqIn = b.areaSqIn - a.areaSqIn;
  const areaPctGain = a.areaSqIn > 0 ? ((b.areaSqIn - a.areaSqIn) / a.areaSqIn) * 100 : 0;
  const widthPctGain = a.widthIn > 0 ? ((b.widthIn - a.widthIn) / a.widthIn) * 100 : 0;
  const heightPctGain = a.heightIn > 0 ? ((b.heightIn - a.heightIn) / a.heightIn) * 100 : 0;
  const areaRatio = a.areaSqIn > 0 ? b.areaSqIn / a.areaSqIn : 1;
  const ppiDiff = b.ppi - a.ppi;

  return {
    a,
    b,
    widthDiffIn,
    heightDiffIn,
    areaDiffSqIn,
    areaPctGain,
    widthPctGain,
    heightPctGain,
    areaRatio,
    ppiDiff,
  };
}

export function calcDeskLayout({
  deskWidthIn = 60,
  deskDepthIn = 30,
  gapIn = 0.5,
  monitors = [],
} = {}) {
  const safeDeskW = clampNumber(deskWidthIn, 60, 24, 160);
  const safeDeskD = clampNumber(deskDepthIn, 30, 16, 60);
  const safeGap = clampNumber(gapIn, 0.5, 0, 12);

  const list = Array.isArray(monitors) && monitors.length
    ? monitors
    : [{ label: 'Primary', diagonalIn: 27, ratioW: 16, ratioH: 9, curveR: 0, wingAngleDeg: 0, orientation: 'landscape', bezelIn: 0.25 }];

  const items = list.map((m, idx) => {
    const metrics = calcScreenMetrics({
      diagonalIn: m.diagonalIn ?? 27,
      ratioW: m.ratioW ?? 16,
      ratioH: m.ratioH ?? 9,
      resW: m.resW ?? 2560,
      resH: m.resH ?? 1440,
      orientation: m.orientation || 'landscape',
      bezelIn: m.bezelIn ?? 0.25,
    });
    const curveR = clampNumber(m.curveR ?? 0, 0, 0, 10000);
    const wingAngleDeg = clampNumber(m.wingAngleDeg ?? 0, 0, 0, 45);
    const panelWidthIn = metrics.outerWidthIn;
    const panelHeightIn = metrics.outerHeightIn;

    let chordIn = panelWidthIn;
    let sagittaIn = 0;
    if (curveR >= 500 && metrics.orientation === 'landscape') {
      const arcMm = panelWidthIn * INCH_TO_MM;
      const theta = Math.min(Math.PI * 0.9, arcMm / curveR);
      chordIn = (2 * curveR * Math.sin(theta / 2)) / INCH_TO_MM;
      sagittaIn = (curveR * (1 - Math.cos(theta / 2))) / INCH_TO_MM;
    }

    const rad = (wingAngleDeg * Math.PI) / 180;
    const footprintWidthIn = chordIn * Math.cos(rad);
    const wingDepthIn = chordIn * Math.sin(rad);

    return {
      index: idx,
      label: m.label || `Display ${idx + 1}`,
      metrics,
      curveR,
      wingAngleDeg,
      panelWidthIn,
      panelHeightIn,
      chordIn,
      sagittaIn,
      footprintWidthIn,
      wingDepthIn,
    };
  });

  const totalMonitorsWidth = items.reduce((sum, item) => sum + item.footprintWidthIn, 0);
  const totalGapWidth = Math.max(0, items.length - 1) * safeGap;
  const totalSpanIn = totalMonitorsWidth + totalGapWidth;
  const overhangIn = Math.max(0, totalSpanIn - safeDeskW);
  const marginPerSideIn = (safeDeskW - totalSpanIn) / 2;
  const maxCurveSagittaIn = Math.max(0, ...items.map((it) => it.sagittaIn + it.wingDepthIn));
  const minRecommendedDeskIn = Math.ceil(totalSpanIn + 4);

  let fitStatus = 'comfortable';
  if (marginPerSideIn < 0) fitStatus = 'overflow';
  else if (marginPerSideIn < 2.5) fitStatus = 'tight';

  const depthStatus =
    safeDeskD < 22 ? 'shallow' : safeDeskD < 28 ? 'standard' : 'deep';

  return {
    deskWidthIn: safeDeskW,
    deskDepthIn: safeDeskD,
    gapIn: safeGap,
    items,
    totalSpanIn,
    overhangIn,
    marginPerSideIn,
    maxCurveSagittaIn,
    minRecommendedDeskIn,
    fitStatus,
    depthStatus,
  };
}

export function calcTvViewingDistance({
  diagonalIn = 65,
  distanceFt = 8.5,
  consoleWidthIn = 60,
} = {}) {
  const diag = clampNumber(diagonalIn, 65, 24, 150);
  const distFt = clampNumber(distanceFt, 8.5, 2, 30);
  const standW = clampNumber(consoleWidthIn, 60, 20, 140);

  const metrics = calcScreenMetrics({
    diagonalIn: diag,
    ratioW: 16,
    ratioH: 9,
    resW: 3840,
    resH: 2160,
    bezelIn: 0.35,
  });

  const widthIn = metrics.widthIn;
  const tan15 = Math.tan((15 * Math.PI) / 180); // half of 30 deg SMPTE
  const tan20 = Math.tan((20 * Math.PI) / 180); // half of 40 deg THX

  const smpte30Ft = widthIn / (2 * tan15) / 12;
  const thx40Ft = widthIn / (2 * tan20) / 12;

  const distIn = distFt * 12;
  const actualFovDeg = 2 * Math.atan(widthIn / (2 * distIn)) * (180 / Math.PI);

  // Reverse recommended TV sizes from entered sofa distance
  const diagPerWidth = Math.hypot(16, 9) / 16;
  const recommendedSmpteIn = distIn * 2 * tan15 * diagPerWidth;
  const recommendedThxIn = distIn * 2 * tan20 * diagPerWidth;

  let viewingVerdict = 'ideal_mixed';
  if (actualFovDeg < 22) viewingVerdict = 'too_far';
  else if (actualFovDeg < 28) viewingVerdict = 'casual';
  else if (actualFovDeg <= 34) viewingVerdict = 'ideal_mixed';
  else if (actualFovDeg <= 43) viewingVerdict = 'ideal_cinema';
  else viewingVerdict = 'too_close';

  const standOverhangIn = standW - metrics.outerWidthIn;
  const minRecommendedStandIn = Math.ceil(metrics.outerWidthIn + 4);
  const consoleFit =
    standOverhangIn < 0 ? 'overhang' : standOverhangIn < 4 ? 'tight' : 'good';

  const recommendedCenterHeightIn = 42;
  const bottomEdgeHeightIn = recommendedCenterHeightIn - metrics.outerHeightIn / 2;

  return {
    metrics,
    distanceFt: distFt,
    consoleWidthIn: standW,
    smpte30Ft,
    thx40Ft,
    actualFovDeg,
    recommendedSmpteIn,
    recommendedThxIn,
    viewingVerdict,
    standOverhangIn,
    minRecommendedStandIn,
    consoleFit,
    recommendedCenterHeightIn,
    bottomEdgeHeightIn,
  };
}

export function gcd(a, b) {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  if (!x || !y) return 1;
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x;
}

export function calcAspectRatio({
  width = 1920,
  height = 1080,
  targetW = null,
  targetH = null,
} = {}) {
  const w = Math.round(clampNumber(width, 1920, 1, 100000));
  const h = Math.round(clampNumber(height, 1080, 1, 100000));
  const divisor = gcd(w, h);
  const ratioW = w / divisor;
  const ratioH = h / divisor;
  const decimal = w / h;

  let solvedW = w;
  let solvedH = h;
  if (targetW && Number(targetW) > 0) {
    solvedW = Math.round(Number(targetW));
    solvedH = Math.max(1, Math.round((solvedW * h) / w));
  } else if (targetH && Number(targetH) > 0) {
    solvedH = Math.round(Number(targetH));
    solvedW = Math.max(1, Math.round((solvedH * w) / h));
  }

  return {
    width: w,
    height: h,
    divisor,
    ratioW,
    ratioH,
    ratioText: `${ratioW}:${ratioH}`,
    decimal,
    solvedW,
    solvedH,
  };
}

export function calcLetterboxFit(screenRatio, contentRatio) {
  const sr = clampNumber(screenRatio, 16 / 9, 0.2, 10);
  const cr = clampNumber(contentRatio, 16 / 9, 0.2, 10);

  if (Math.abs(sr - cr) < 0.002) {
    return {
      mode: 'exact',
      activeAreaPct: 100,
      blackBarPct: 0,
      activeWidthRatio: 1,
      activeHeightRatio: 1,
    };
  }
  if (cr > sr) {
    // Wider content inside taller screen -> letterbox (top/bottom bars)
    const activeHeightRatio = sr / cr;
    const activeAreaPct = activeHeightRatio * 100;
    return {
      mode: 'letterbox',
      activeAreaPct,
      blackBarPct: 100 - activeAreaPct,
      activeWidthRatio: 1,
      activeHeightRatio,
    };
  }
  // Narrower content inside wider screen -> pillarbox (left/right bars)
  const activeWidthRatio = cr / sr;
  const activeAreaPct = activeWidthRatio * 100;
  return {
    mode: 'pillarbox',
    activeAreaPct,
    blackBarPct: 100 - activeAreaPct,
    activeWidthRatio,
    activeHeightRatio: 1,
  };
}

export function findNearestTvSize(diagonalIn) {
  let best = TV_STANDARD_SIZES[0];
  let bestDist = Infinity;
  for (const s of TV_STANDARD_SIZES) {
    const d = Math.abs(s - diagonalIn);
    if (d < bestDist) {
      bestDist = d;
      best = s;
    }
  }
  return best;
}
