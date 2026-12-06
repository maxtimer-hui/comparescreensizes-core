# CompareScreenSizes Core

Zero-dependency JavaScript display geometry, curved-monitor chord & sagitta desk planner, SMPTE/THX living-room FOV calculator, Retina/HiDPI pixel-density calculator, aspect-ratio letterbox/pillarbox math, and compact URL parameter state serializer powering **[CompareScreenSizes (https://comparescreensizes.com)](https://comparescreensizes.com)**.

## Live Visual Tools

- **[Monitor & Screen Size Visual Comparison](https://comparescreensizes.com/)** — Overlay (`2–4` screens, corner or center aligned) or place side-by-side (`24" vs 27"`, `27" vs 32"`, `27" vs 34" Ultrawide`, `34" vs 49"`, `55" vs 65" TV`), with landscape/portrait flips and printable SVG export.
- **[Dual Monitor & Ultrawide Desk Fit Planner](https://comparescreensizes.com/dual-monitor-desk-planner/)** — Plan `1–3` monitors across `48"`, `55"`, `60"`, or `72"` desks with `1000R–3800R` curved chord reduction, arc sagitta depth, and angled wing cosine projection.
- **[TV Size Comparison & Dimensions Chart](https://comparescreensizes.com/tv-size-comparison/)** — Real wall footprint comparison from `32"` to `100"` against reference console width and human height.
- **[TV Viewing Distance & Room Fit Visualizer](https://comparescreensizes.com/tv-viewing-distance-calculator/)** — SMPTE `30°` (mixed viewing) and THX `40°` (cinema) viewing distance cones, reverse distance-to-TV sizing, and TV console overhang warnings.
- **[PPI, Dot Pitch & Display Scaling Calculator](https://comparescreensizes.com/ppi-calculator/)** — Physical pixel density, dot pitch (`mm`), visual-acuity Retina distance (`3437.75 / PPI` inches), and Windows `100%–200%+` / macOS HiDPI scaling guidance.
- **[Aspect Ratio Calculator & Crop Visualizer](https://comparescreensizes.com/aspect-ratio-calculator/)** — GCD ratio simplification, proportional scaling, and `16:9` / `16:10` / `21:9` / `32:9` / `2.39:1` letterbox vs. pillarbox area loss calculation.
- **[Laptop & Portable Monitor Size Comparison](https://comparescreensizes.com/laptop-screen-size-comparison/)** — Compare `13.3"`–`17.3"` `16:10` vs. `16:9` vertical workspace gain alongside external desktop monitors.

## Core Modules

- `src/display.mjs`: `MONITOR_PRESETS`, `LAPTOP_PRESETS`, `ASPECT_PRESETS`, `TV_STANDARD_SIZES`, `calcScreenMetrics`, `compareTwoScreens`, `calcDeskLayout`, `calcTvViewingDistance`, `calcAspectRatio`, `calcLetterboxFit`, `calcScalingRecommendation`, `findNearestTvSize`
- `src/storage.mjs`: `DEFAULT_TRAY_SCREENS`, `sanitizeScreenList`, `loadDisplayState`, `saveDisplayState`, `encodeCompareParams`, `decodeCompareParams`, `encodeDeskParams`, `decodeDeskParams`, `downloadSvgFile`

## Key Geometry Highlights

- **Curved Monitor Chord & Sagitta (`calcDeskLayout`)**: For curvature radius `R >= 500 mm` in landscape mode, arc angle `theta = (panelWidthMm / R)` yields horizontal chord `2 * R * sin(theta / 2)` and front-to-back curve depth `R * (1 - cos(theta / 2))`, plus side-monitor toe-in projection `chord * cos(wingAngle)`.
- **SMPTE & THX Distance (`calcTvViewingDistance`)**: Computes exact horizontal screen width and solves `width / (2 * tan(15°))` for `30°` SMPTE mixed use and `width / (2 * tan(20°))` for `40°` THX cinema immersion.

## Quick Usage (ESM)

```js
import {
  calcScreenMetrics,
  compareTwoScreens,
  calcDeskLayout,
  calcTvViewingDistance,
} from './src/display.mjs';

const m27 = calcScreenMetrics({ diagonalIn: 27, ratioW: 16, ratioH: 9, resW: 2560, resH: 1440 });
const m34 = calcScreenMetrics({ diagonalIn: 34, ratioW: 21, ratioH: 9, resW: 3440, resH: 1440 });
const diff = compareTwoScreens(m27, m34);

const desk = calcDeskLayout({
  deskWidthIn: 60,
  deskDepthIn: 30,
  gapIn: 0.5,
  monitors: [
    { label: 'Left 27', diagonalIn: 27, ratioW: 16, ratioH: 9, curveR: 0, wingAngleDeg: 0 },
    { label: 'Right 27', diagonalIn: 27, ratioW: 16, ratioH: 9, curveR: 0, wingAngleDeg: 0 },
  ],
});

const tv = calcTvViewingDistance({ diagonalIn: 65, distanceFt: 8.5, consoleWidthIn: 60 });
```

## Run Unit Tests

```bash
npm test
```

Runs `13` built-in `node:test` assertions with zero external dependencies.
