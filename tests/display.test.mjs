import test from 'node:test';
import assert from 'node:assert/strict';

import {
  calcScreenMetrics,
  compareTwoScreens,
  calcDeskLayout,
  calcTvViewingDistance,
  calcAspectRatio,
  calcLetterboxFit,
  calcScalingRecommendation,
  findNearestTvSize,
} from '../src/display.mjs';

import {
  encodeCompareParams,
  decodeCompareParams,
  encodeDeskParams,
  decodeDeskParams,
} from '../src/storage.mjs';

test('calcScreenMetrics computes exact 27-inch 16:9 1440p dimensions and PPI', () => {
  const m = calcScreenMetrics({ diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440 });
  assert.ok(Math.abs(m.widthIn - 23.53) < 0.03);
  assert.ok(Math.abs(m.heightIn - 13.24) < 0.03);
  assert.ok(Math.abs(m.areaSqIn - 311.5) < 0.5);
  assert.ok(Math.abs(m.ppi - 108.79) < 0.1);
  assert.equal(m.scaling.windowsScale, '100% (Native)');
});

test('calcScreenMetrics computes exact 27-inch 4K PPI and Retina distance', () => {
  const m = calcScreenMetrics({ diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 3840, resH: 2160 });
  assert.ok(Math.abs(m.ppi - 163.18) < 0.1);
  assert.ok(Math.abs(m.retinaDistanceIn - 21.07) < 0.2);
  assert.equal(m.scaling.windowsScale, '150% – 200%');
});

test('calcScreenMetrics flips dimensions cleanly in portrait orientation', () => {
  const landscape = calcScreenMetrics({ diagonalIn: 24, ratioW: 16, ratioH: 9, resW: 1920, resH: 1080, orientation: 'landscape' });
  const portrait = calcScreenMetrics({ diagonalIn: 24, ratioW: 16, ratioH: 9, resW: 1920, resH: 1080, orientation: 'portrait' });
  assert.ok(Math.abs(portrait.widthIn - landscape.heightIn) < 0.01);
  assert.ok(Math.abs(portrait.heightIn - landscape.widthIn) < 0.01);
  assert.equal(portrait.resW, 1080);
  assert.equal(portrait.resH, 1920);
  assert.ok(Math.abs(portrait.ppi - landscape.ppi) < 0.01);
});

test('compareTwoScreens confirms 34-inch 21:9 vs 27-inch 16:9 height parity and width gain', () => {
  const m27 = calcScreenMetrics({ diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440 });
  const m34 = calcScreenMetrics({ diagonalIn: 34, ratioW: 21, ratioH: 9, resW: 3440, resH: 1440 });
  const cmp = compareTwoScreens(m27, m34);
  assert.ok(Math.abs(cmp.heightDiffIn) < 0.2);
  assert.ok(cmp.widthDiffIn > 7.5);
  assert.ok(cmp.areaPctGain > 25 && cmp.areaPctGain < 40);
});

test('compareTwoScreens verifies 55-inch vs 65-inch TV delivers ~39.7% area gain', () => {
  const tv55 = calcScreenMetrics({ diagonalIn: 55, ratioW: 16, ratioH: 9 });
  const tv65 = calcScreenMetrics({ diagonalIn: 65, ratioW: 16, ratioH: 9 });
  const cmp = compareTwoScreens(tv55, tv65);
  assert.ok(Math.abs(cmp.areaPctGain - 39.67) < 0.2);
});

test('calcDeskLayout handles dual 27-inch monitors comfortably on 60-inch desk and overflows 48-inch flat', () => {
  const flatMonitors = [
    { label: 'Left 27', diagonalIn: 27, ratioW: 16, ratioH: 9, curveR: 0, wingAngleDeg: 0 },
    { label: 'Right 27', diagonalIn: 27, ratioW: 16, ratioH: 9, curveR: 0, wingAngleDeg: 0 },
  ];
  const fit60 = calcDeskLayout({ deskWidthIn: 60, deskDepthIn: 30, gapIn: 0.5, monitors: flatMonitors });
  assert.equal(fit60.fitStatus, 'comfortable');
  assert.ok(fit60.marginPerSideIn > 4.5);

  const fit48 = calcDeskLayout({ deskWidthIn: 48, deskDepthIn: 24, gapIn: 0.5, monitors: flatMonitors });
  assert.equal(fit48.fitStatus, 'overflow');
  assert.ok(fit48.overhangIn > 0.4);
});

test('calcDeskLayout models 1000R curve chord reduction and wing cosine projection', () => {
  const curved = calcDeskLayout({
    deskWidthIn: 60,
    deskDepthIn: 30,
    monitors: [{ label: '49" 1000R', diagonalIn: 49, ratioW: 32, ratioH: 9, curveR: 1000, wingAngleDeg: 0 }],
  });
  const flat = calcDeskLayout({
    deskWidthIn: 60,
    deskDepthIn: 30,
    monitors: [{ label: '49" Flat', diagonalIn: 49, ratioW: 32, ratioH: 9, curveR: 0, wingAngleDeg: 0 }],
  });
  assert.ok(curved.items[0].chordIn < flat.items[0].chordIn);
  assert.ok(curved.items[0].sagittaIn > 4.5);
  assert.equal(curved.fitStatus, 'comfortable');
});

test('calcTvViewingDistance computes SMPTE 30° and THX 40° distances and stand overhang', () => {
  const res = calcTvViewingDistance({ diagonalIn: 65, distanceFt: 8.9, consoleWidthIn: 60 });
  assert.ok(Math.abs(res.smpte30Ft - 8.81) < 0.2);
  assert.ok(Math.abs(res.thx40Ft - 6.49) < 0.2);
  assert.ok(Math.abs(res.actualFovDeg - 29.7) < 0.6);
  assert.equal(res.viewingVerdict, 'ideal_mixed');
  assert.equal(res.consoleFit, 'tight');

  const smallStand = calcTvViewingDistance({ diagonalIn: 75, distanceFt: 10, consoleWidthIn: 60 });
  assert.equal(smallStand.consoleFit, 'overhang');
  assert.ok(smallStand.standOverhangIn < 0);
});

test('findNearestTvSize snaps reverse recommended sizes to retail tiers', () => {
  assert.equal(findNearestTvSize(64.2), 65);
  assert.equal(findNearestTvSize(76.2), 77);
});

test('calcAspectRatio simplifies resolutions via GCD and scales proportionally', () => {
  const r = calcAspectRatio({ width: 3440, height: 1440, targetW: 5160 });
  assert.equal(r.ratioText, '43:18');
  assert.equal(r.divisor, 80);
  assert.equal(r.solvedH, 2160);
});

test('calcLetterboxFit accurately detects pillarbox and letterbox percentages', () => {
  const pill = calcLetterboxFit(21 / 9, 16 / 9);
  assert.equal(pill.mode, 'pillarbox');
  assert.ok(Math.abs(pill.activeAreaPct - 76.19) < 0.2);

  const lbox = calcLetterboxFit(16 / 9, 2.39);
  assert.equal(lbox.mode, 'letterbox');
  assert.ok(Math.abs(lbox.blackBarPct - 25.6) < 0.3);

  const exact = calcLetterboxFit(16 / 9, 16 / 9);
  assert.equal(exact.mode, 'exact');
  assert.equal(exact.blackBarPct, 0);
});

test('calcScalingRecommendation handles all DPI tiers', () => {
  assert.equal(calcScalingRecommendation(90).tier, 'Low DPI');
  assert.equal(calcScalingRecommendation(109).tier, '1x Desktop Sweet Spot');
  assert.equal(calcScalingRecommendation(218).tier, 'True Retina / HiDPI');
});

test('storage encode/decode round-trips shared compare and desk URL params cleanly', () => {
  const sample = [
    { label: 'A', diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440, orientation: 'landscape' },
    { label: 'B', diagonalIn: 34, ratioW: 21, ratioH: 9, resW: 3440, resH: 1440, orientation: 'portrait' },
  ];
  const qs = encodeCompareParams(sample, { mode: 'side-by-side', unit: 'cm' });
  const decoded = decodeCompareParams(`?${qs}`);
  assert.equal(decoded.mode, 'side-by-side');
  assert.equal(decoded.unit, 'cm');
  assert.equal(decoded.screens.length, 2);
  assert.equal(decoded.screens[1].orientation, 'portrait');

  const dqs = encodeDeskParams({
    deskWidthIn: 72,
    deskDepthIn: 30,
    gapIn: 0.5,
    monitors: [{ diagonalIn: 49, ratioW: 32, ratioH: 9, curveR: 1000, wingAngleDeg: 0, orientation: 'landscape' }],
  });
  const dDecoded = decodeDeskParams(`?${dqs}`);
  assert.equal(dDecoded.deskWidthIn, 72);
  assert.equal(dDecoded.monitors[0].curveR, 1000);
});
