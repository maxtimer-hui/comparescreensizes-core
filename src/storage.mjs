const STORAGE_KEY = 'comparescreensizes_tray_v1';

export const DEFAULT_TRAY_SCREENS = [
  {
    label: 'Display A',
    diagonalIn: 27,
    ratioW: 16,
    ratioH: 9,
    resW: 2560,
    resH: 1440,
    orientation: 'landscape',
    curveR: 0,
  },
  {
    label: 'Display B',
    diagonalIn: 34,
    ratioW: 21,
    ratioH: 9,
    resW: 3440,
    resH: 1440,
    orientation: 'landscape',
    curveR: 1800,
  },
];

export const DEFAULT_DISPLAY_STATE = {
  unit: 'in',
  screens: DEFAULT_TRAY_SCREENS,
  deskWidthIn: 60,
  deskDepthIn: 30,
  tvDiagonalIn: 65,
  tvDistanceFt: 8.5,
  consoleWidthIn: 60,
};

function hasStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

function cloneObj(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function sanitizeScreenList(list) {
  if (!Array.isArray(list) || list.length === 0) return cloneObj(DEFAULT_TRAY_SCREENS);
  return list.slice(0, 4).map((s, idx) => ({
    label: typeof s?.label === 'string' && s.label.trim() ? s.label.trim().slice(0, 32) : `Display ${String.fromCharCode(65 + idx)}`,
    diagonalIn: Number(s?.diagonalIn) > 0 ? Number(s.diagonalIn) : 27,
    ratioW: Number(s?.ratioW) > 0 ? Number(s.ratioW) : 16,
    ratioH: Number(s?.ratioH) > 0 ? Number(s.ratioH) : 9,
    resW: Number(s?.resW) >= 100 ? Math.round(Number(s.resW)) : 2560,
    resH: Number(s?.resH) >= 100 ? Math.round(Number(s.resH)) : 1440,
    orientation: s?.orientation === 'portrait' ? 'portrait' : 'landscape',
    curveR: Number(s?.curveR) >= 0 ? Number(s.curveR) : 0,
  }));
}

export function loadDisplayState() {
  if (!hasStorage()) return cloneObj(DEFAULT_DISPLAY_STATE);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneObj(DEFAULT_DISPLAY_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...cloneObj(DEFAULT_DISPLAY_STATE),
      ...parsed,
      unit: parsed?.unit === 'cm' ? 'cm' : 'in',
      screens: sanitizeScreenList(parsed?.screens),
    };
  } catch {
    return cloneObj(DEFAULT_DISPLAY_STATE);
  }
}

export function saveDisplayState(partial) {
  const current = loadDisplayState();
  const next = {
    ...current,
    ...partial,
  };
  if (partial?.screens) {
    next.screens = sanitizeScreenList(partial.screens);
  }
  if (hasStorage()) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }
  return next;
}

export function encodeCompareParams(screens, opts = {}) {
  const params = new URLSearchParams();
  const compact = sanitizeScreenList(screens).map((s) => [
    s.diagonalIn,
    s.ratioW,
    s.ratioH,
    s.resW,
    s.resH,
    s.orientation === 'portrait' ? 'p' : 'l',
  ]);
  params.set('s', JSON.stringify(compact));
  if (opts.mode) params.set('m', opts.mode);
  if (opts.unit) params.set('u', opts.unit);
  return params.toString();
}

export function decodeCompareParams(search) {
  if (!search) return null;
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('s');
    if (!raw) return null;
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const screens = arr.slice(0, 4).map((row, idx) => ({
      label: `Display ${String.fromCharCode(65 + idx)}`,
      diagonalIn: Number(row[0]) || 27,
      ratioW: Number(row[1]) || 16,
      ratioH: Number(row[2]) || 9,
      resW: Number(row[3]) || 2560,
      resH: Number(row[4]) || 1440,
      orientation: row[5] === 'p' ? 'portrait' : 'landscape',
      curveR: 0,
    }));
    return {
      screens: sanitizeScreenList(screens),
      mode: params.get('m') || null,
      unit: params.get('u') === 'cm' ? 'cm' : params.get('u') === 'in' ? 'in' : null,
    };
  } catch {
    return null;
  }
}

export function encodeDeskParams(config) {
  const params = new URLSearchParams();
  params.set(
    'desk',
    JSON.stringify({
      w: Number(config.deskWidthIn) || 60,
      d: Number(config.deskDepthIn) || 30,
      g: Number(config.gapIn) ?? 0.5,
      m: (config.monitors || []).slice(0, 3).map((m) => [
        m.diagonalIn,
        m.ratioW,
        m.ratioH,
        m.curveR || 0,
        m.wingAngleDeg || 0,
        m.orientation === 'portrait' ? 'p' : 'l',
      ]),
    })
  );
  return params.toString();
}

export function decodeDeskParams(search) {
  if (!search) return null;
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('desk');
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || !Array.isArray(obj.m) || obj.m.length === 0) return null;
    return {
      deskWidthIn: Number(obj.w) || 60,
      deskDepthIn: Number(obj.d) || 30,
      gapIn: Number(obj.g) >= 0 ? Number(obj.g) : 0.5,
      monitors: obj.m.slice(0, 3).map((row, idx) => ({
        label: `Monitor ${idx + 1}`,
        diagonalIn: Number(row[0]) || 27,
        ratioW: Number(row[1]) || 16,
        ratioH: Number(row[2]) || 9,
        curveR: Number(row[3]) || 0,
        wingAngleDeg: Number(row[4]) || 0,
        orientation: row[5] === 'p' ? 'portrait' : 'landscape',
      })),
    };
  } catch {
    return null;
  }
}

export function downloadSvgFile(svgEl, filename = 'screen-comparison.svg') {
  if (!svgEl || typeof document === 'undefined') return false;
  const serializer = new XMLSerializer();
  let source = serializer.serializeToString(svgEl);
  if (!source.includes('xmlns="http://www.w3.org/2000/svg"')) {
    source = source.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  }
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}
