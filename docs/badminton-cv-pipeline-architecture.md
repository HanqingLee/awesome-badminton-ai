# Single-Camera Badminton Computer Vision Pipeline Architecture

TrackNet-family trackers were originally created for badminton shuttlecocks before spreading to tennis and table tennis. Compared with a yellow tennis ball, a feathered shuttlecock introduces distinct aerodynamic and visual obstacles: extreme initial smash speeds (> 300 km/h on pro clear/smash exits) followed by rapid air-drag deceleration, bright gymnasium overhead lighting, and white shuttle blending into court lines.

## 1. Court Keypoint Calibration (20+ Doubles & Singles Lines)

- Standard badminton courts are `13.40 m × 6.10 m` (doubles) / `5.18 m` (singles) with tight service-box subdivisions.
- **Open-source approach**: Use attention-guided court keypoint models like [`adithyanraj03/CourtKeyNet`](https://github.com/adithyanraj03/CourtKeyNet) (`MIT`) or geometric clustering (`JWM0203/RallyLive`) to map pixel trajectories onto metric `(X, Y)` coordinates before classifying in/out boundaries.

## 2. Tiny, Blurred Shuttlecock Detection (TrackNet v1 → v5 & WASB)

- **Why single-frame YOLO struggles**: During fast drives or smashes, a shuttle stretches into a transparent streak overlapping the net tape or roof trusses.
- **Multi-frame stack architectures**:
  - **TrackNetV2 / V3 (`qaz812345/TrackNetV3`, `Chang-Chia-Chi/TrackNet-Badminton-Tracking-tensorflow2`)**: Stacks consecutive frames plus background median conditioning and occlusion trajectory rectification.
  - **WASB-SBDT (`nttcom/WASB-SBDT`, `arXiv:2311.05237`)**: High-resolution HRNet-style feature representation achieving top cross-sport localization scores.
  - **TrackNetV4 (`arXiv:2409.14543`) & TrackNetV5 (`arXiv:2512.02789`)**: Learnable motion attention maps and Motion Direction Decoupling (MDD) + Transformer refinement.
  - **Edge robotics tracking**: `arXiv:2501.06472` (`YO-CSA-T`) and `arXiv:2603.06691` address fast inference and moving camera frames.

## 3. Hitting Frame Detection vs. Monocular 3D Lift

- Unlike tennis, shuttlecocks do **not** bounce mid-rally—every rally discontinuity is either a racket strike (`hit`), net contact, or floor touch (`land`).
- **Two-stage spotting**:
  1. Combine velocity inflection points with multi-modal audio/pose cues (`wish44165/A-New-Perspective-for-Shuttlecock-Hitting-Event-Detection`).
  2. Fit piecewise drag-aware ballistic splines between consecutive hits to estimate 3D apex height and landing coordinates (`MonoTrack arXiv:2204.01899`).

## 4. Tactical Forecasting & Simulation

- Once hit frames, landing coordinates, and player court positions `(x, y)` are extracted cleanly, models such as `ShuttleNet` (`arXiv:2112.01044`) and `DyMF` (`arXiv:2211.12217`) inside [`wywyWang/CoachAI-Projects`](https://github.com/wywyWang/CoachAI-Projects) predict tactical shot distributions and opponent recovery routes.

## 5. Production Guardrails for Mobile Filming

- Always apply lightweight rally dead-time segmentation (filtering shuttle retrieval and towel breaks) before running expensive frame-by-frame pose or shuttle models (`https://www.playspherely.com/badminton/auto-editing/`).

---

Back to [Awesome Badminton AI Registry](../data/resources.json) · [Datasets & Benchmarks](shuttlecock-datasets-and-benchmarks.md) · [README](../README.md)
