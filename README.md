<p align="center"><img src="assets/banner.png" alt="Awesome Badminton AI Banner" width="100%"/></p>

# Awesome Badminton AI

> Source-verified open registry of Badminton AI: shuttlecock tracking models (TrackNet, MonoTrack, WASB), ShuttleSet & CoachAI datasets, research papers, smart launchers, and coaching apps.

**Verified Snapshot: 2026-12-04 · Primary Sources Only · CC BY 4.0 (Data & Docs) / MIT (Code, Schema & Skill)**

**English** · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

## Quick Navigation

- [1. Consumer AI Badminton Apps & Coaching Tools](#consumer-apps) (8)
- [2. Smart Courts, Shuttle Launchers & Hardware Sensors](#smart-courts-hardware) (10)
- [3. Open-Source Shuttlecock & Court Tracking (CV Models & Pipelines)](#shuttlecock-tracking-cv) (13)
- [4. Pose Analysis, Hit Detection & Tactical Simulators](#pose-coaching-simulators) (12)
- [5. Open Datasets & Evaluation Benchmarks](#datasets-benchmarks) (4)
- [6. Landmark Research Papers](#papers) (14)
- [7. Analytics Guides & Companion Open Repositories](#analytics-ecosystem) (5)

## Engineering & Selection Playbooks

- [Single-Camera Badminton CV Pipeline Architecture](docs/badminton-cv-pipeline-architecture.md)
- [Consumer Badminton AI & Shuttle Launcher Guide](docs/badminton-ai-selection-guide.md)
- [Open Shuttlecock Datasets & Benchmarks Guide](docs/shuttlecock-datasets-and-benchmarks.md)
- [AI Agent Lookup Skill (badminton-ai-researcher)](skills/badminton-ai-researcher/SKILL.md)

## Interactive Companions & Twin Open-Source Matrix

- [Spherely Badminton App Overview](https://www.playspherely.com/badminton/app/)
- [Badminton Auto-Editing & Court Filming Guide](https://www.playspherely.com/badminton/auto-editing/)
- [Badminton Court Dimensions Reference](https://www.playspherely.com/badminton/court-dimensions/)
- [Sister Repository: Spherely/awesome-tennis-ai (70 Resources)](https://github.com/Spherely/awesome-tennis-ai)
- [Sister Repository: Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics)

---

<a id="consumer-apps"></a>

## 1. Consumer AI Badminton Apps & Coaching Tools

Mobile apps and desktop biomechanics tools for rally auto-editing, stroke scoring, posture analysis, and frame-by-frame review.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [Spherely](https://www.playspherely.com/badminton/app/) | `mobile-app` | freemium · Proprietary | — | Cross-platform iOS and Android racket-sports video app for automatic rally dead-time editing, AI swing feedback, and training logs. |
| [GoSmash](https://gosmash.app/) | `mobile-app` | freemium · Proprietary | — | Badminton match and training companion app designed for recording sessions, tracking stats, and reviewing rally highlights. |
| [SportsReflector](https://sportsreflector.com/) | `mobile-app` | freemium · Proprietary | — | AI badminton motion and form feedback app analyzing player posture, stroke mechanics, and movement efficiency from court video. |
| [ShuttleCoach](https://play.google.com/store/apps/details?id=com.shuttleai.shuttle_ai) | `mobile-app` | freemium · Proprietary | — | Mobile AI badminton trainer evaluating recorded match or drill footage to classify strokes, map movement, and generate drill feedback. |
| [OnForm](https://onform.com/) | `mobile-app` | freemium · Proprietary | — | Multi-sport video coaching app with skeleton overlays, slow-motion side-by-side swing comparison, auto-clipping, and coach messaging. |
| [Kinovea](https://www.kinovea.org/) | `desktop-tool` | open-source · GPL-2.0 | — | Free open-source 2D biomechanics software used by badminton coaches for high-speed frame scrubbing, elbow/wrist angle markup, and chronometry. |
| [Dartfish](https://www.dartfish.com/) | `desktop-tool` | commercial · Proprietary | — | Commercial video analysis and live tagging suite used by national badminton federations for stroke overlays and tactical playlists. |
| [Rallysis](https://rallysis.asia/) | `mobile-app` | freemium · Proprietary | — | Offline iPhone badminton rally clipper & post-match review app (v1.1.0): detects active rallies on-device, supports 0.1s boundary trimming, merged highlight export, automatic court calibration, and singles 9-zone & doubles heatmaps. |

<a id="smart-courts-hardware"></a>

## 2. Smart Courts, Shuttle Launchers & Hardware Sensors

Instant review camera courts, programmable commercial/DIY shuttlecock launchers, and open hardware tools.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [Hawk-Eye Innovations](https://www.hawkeyeinnovations.com/) | `smart-court` | commercial · Proprietary | — | High-frame-rate multi-camera optical tracking platform powering BWF Instant Review System line challenges and 3D shuttle replays. |
| [PlaySight SmartCourt](https://playsight.com/) | `smart-court` | commercial · Proprietary | — | Multi-angle connected court infrastructure supporting multi-sport automated capture, livestreaming, and match video review. |
| [Siboasi](https://www.siboasi.com/) | `shuttle-launcher` | hardware · Proprietary | — | Intelligent badminton shuttlecock launcher line with programmable multi-point court trajectories, random oscillation, and remote/app control. |
| [DKsportbot](https://www.dksportbot.com/hot-selling-badminton-shuttlecock-launcher-s3025.html) | `shuttle-launcher` | hardware · Proprietary | — | Automated badminton shuttle feeder series supporting adjustable elevation, crosscourt/smash feeding modes, and programmable footwork drills. |
| [ADIBO](https://www.adibo.com/) | `shuttle-launcher` | hardware · Proprietary | — | Badminton court training equipment manufacturer building automated shuttle feeders for solo multi-shuttle repetition drills. |
| [206cc/PicoBETH](https://github.com/206cc/PicoBETH) | `sensor-hardware` | open-source · MIT-style / Custom | 92★ | Open-source Raspberry Pi Pico electronic stringing tension head firmware and hardware controller built specifically for badminton rackets. |
| [TheSinc/BadmintonAce](https://github.com/TheSinc/BadmintonAce) | `shuttle-launcher` | open-source · MIT | 30★ | Open-source multi-axis robotic shuttlecock launcher mechatronics design and control codebase. |
| [xeonqq/SpeedyBirdie](https://github.com/xeonqq/SpeedyBirdie) | `shuttle-launcher` | open-source · Unspecified | 21★ | ESP8266 firmware and 3D-printable hardware for a DIY mobile-web-controlled badminton shuttlecock feeding machine. |
| [Hackaday Automated Shuttle Launcher](https://hackaday.com/2023/09/29/hackaday-prize-2023-automated-shuttle-launcher-enables-solo-badminton-practice/) | `shuttle-launcher` | open-source · Open Hardware | — | Hackaday Prize DIY brushless-motor and ESP32 shuttlecock launcher documented with web-app cadence controls for solo practice. |
| [Hackster RSL10 Smart Badminton ML](https://www.hackster.io/ankurverma608/introducing-smart-badminton-for-summer-games-d219c0) | `sensor-hardware` | open-source · Open Hardware Tutorial | — | Edge IMU microcontroller and TinyML reference build classifying badminton strokes directly from handle-mounted motion sensors. |

<a id="shuttlecock-tracking-cv"></a>

## 3. Open-Source Shuttlecock & Court Tracking (CV Models & Pipelines)

Verified GitHub models and pipelines spanning TrackNet v1–v5, WASB-SBDT, CourtKeyNet, and Good-Badminton.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [yo-WASSUP/Good-Badminton](https://github.com/yo-WASSUP/Good-Badminton) | `cv-pipeline` | open-source · Apache-2.0 | 1209★ | Open-source AI badminton Hawk-Eye analysis system combining shuttlecock tracking, court line geometry, and shot classification. |
| [qaz812345/TrackNetV3](https://github.com/qaz812345/TrackNetV3) | `cv-model` | open-source · MIT-style / Custom | 343★ | Official TrackNetV3 shuttlecock tracking model using background estimation frames, mixup augmentations, and trajectory rectification. |
| [Chang-Chia-Chi/TrackNet-Badminton-Tracking-tensorflow2](https://github.com/Chang-Chia-Chi/TrackNet-Badminton-Tracking-tensorflow2) | `cv-model` | open-source · MIT | 259★ | Clean TensorFlow 2 TrackNetV2 badminton shuttlecock tracking repository widely referenced for fast broadcast heatmap inference. |
| [nttcom/WASB-SBDT](https://github.com/nttcom/WASB-SBDT) | `cv-model` | open-source · MIT | 214★ | Official BMVC 2023 high-resolution sports ball/shuttlecock tracking baseline benchmarked explicitly on badminton alongside four ball sports. |
| [alenzenx/TrackNetV3](https://github.com/alenzenx/TrackNetV3) | `cv-model` | open-source · MIT | 166★ | Attention-enhanced TrackNet variant applying CBAM spatial-channel attention modules to improve high-speed shuttle localization. |
| [TrackNetV4/TrackNetV4](https://github.com/TrackNetV4/TrackNetV4) | `cv-model` | open-source · MIT | 120★ | Official TrackNetV4 codebase fusing learnable motion-attention maps with frame differencing for rapid blurred shuttlecocks. |
| [ToanNguyenKhanh/Badminton-Analysis](https://github.com/ToanNguyenKhanh/Badminton-Analysis) | `cv-pipeline` | open-source · MIT | 69★ | MIT-licensed end-to-end badminton computer vision pipeline combining TrackNet shuttle detection and player tracking. |
| [ChgygLin/TrackNetV2-pytorch](https://github.com/ChgygLin/TrackNetV2-pytorch) | `cv-model` | open-source · Unspecified | 63★ | PyTorch port of TrackNetV2 supporting lightweight NCNN C++ edge deployment for real-time shuttle tracking. |
| [ZSHYC/BadmintonTrackNet](https://github.com/ZSHYC/BadmintonTrackNet) | `cv-pipeline` | open-source · MIT | 46★ | TrackNetV3-based badminton shuttle tracking and match event analysis workflow in PyTorch. |
| [AnInsomniacy/tracknet-series-pytorch](https://github.com/AnInsomniacy/tracknet-series-pytorch) | `cv-model` | open-source · Unspecified | 42★ | Unified PyTorch implementation of TrackNet family models with pretrained weights for fast small-object sports video. |
| [adithyanraj03/CourtKeyNet](https://github.com/adithyanraj03/CourtKeyNet) | `cv-model` | open-source · MIT | 11★ | MIT-licensed badminton court keypoint detector utilizing octave features, polar transform attention, and geometric consistency checks. |
| [JWM0203/RallyLive](https://github.com/JWM0203/RallyLive) | `cv-pipeline` | open-source · Apache-2.0 | 5★ | Real-time venue and OBS stream badminton pipeline extracting player pose, shuttle trajectory, court homography, and rally stats. |
| [gino6178/TrackNetV5](https://github.com/gino6178/TrackNetV5) | `cv-model` | open-source · Unspecified | 2★ | PyTorch implementation exploring TrackNetV5 motion prompts and spatiotemporal attentive fusion for badminton shuttlecock tracking. |

<a id="pose-coaching-simulators"></a>

## 4. Pose Analysis, Hit Detection & Tactical Simulators

CoachAI ecosystems, ShuttleNet stroke forecasting, DyMF movement forecasting, RL simulators, and posture pipelines.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [wywyWang/CoachAI-Projects](https://github.com/wywyWang/CoachAI-Projects) | `cv-pipeline` | open-source · MIT | 296★ | Official NYCU CoachAI hub hosting ShuttleSet datasets, ShuttleNet, DyMF movement forecasting, and CoachAI challenge baselines. |
| [waylean/shuttleposereview](https://github.com/waylean/shuttleposereview) | `cv-pipeline` | open-source · Unspecified | 158★ | Badminton stroke and footwork motion review application built around pose estimation overlays for enthusiast self-critique. |
| [deepaktalwardt/badminton-pose-analysis](https://github.com/deepaktalwardt/badminton-pose-analysis) | `cv-pipeline` | open-source · Unspecified | 134★ | 2D skeletal pose comparison and coaching feedback prototype evaluating joint angles in recorded badminton strokes. |
| [nethra8902/Badminton-Sport-Analysis-Computer-Vision](https://github.com/nethra8902/Badminton-Sport-Analysis-Computer-Vision) | `cv-pipeline` | open-source · Unspecified | 36★ | Match video pipeline counting player hits, detecting out-of-bounds landings, and logging rally boundaries from singles footage. |
| [wywyWang/ShuttleNet](https://github.com/wywyWang/ShuttleNet) | `cv-model` | open-source · MIT | 35★ | Official AAAI Transformer codebase modeling rally progress and player styles to predict upcoming badminton shot types and regions. |
| [wish44165/A-New-Perspective-for-Shuttlecock-Hitting-Event-Detection](https://github.com/wish44165/A-New-Perspective-for-Shuttlecock-Hitting-Event-Detection) | `cv-model` | open-source · Unspecified | 33★ | IJCAI IT4PSS award-winning hitting-event and player-hitting frame detector designed for monocular CoachAI badminton challenges. |
| [shiyemin/shuttleNet](https://github.com/shiyemin/shuttleNet) | `cv-model` | open-source · GPL-3.0 | 31★ | Standalone GPL-3.0 PyTorch training implementation of ShuttleNet for badminton tactical rally turn prediction. |
| [KuangDW/CoachAI-Plus](https://github.com/KuangDW/CoachAI-Plus) | `simulator` | open-source · Unspecified | 30★ | Interactive reinforcement-learning badminton match simulator training opponent agents against historical CoachAI rally distributions. |
| [KiranYelisetti/badminton-ai-analysis](https://github.com/KiranYelisetti/badminton-ai-analysis) | `cv-pipeline` | open-source · MIT | 18★ | Phone-camera computer vision pipeline performing badminton rule validation, server positioning tracking, and automated rally scoring. |
| [amramer/Badminton-visionAI](https://github.com/amramer/Badminton-visionAI) | `cv-pipeline` | open-source · Custom / Research | 15★ | Modular badminton analytics dashboard coupling YOLOv8 player tracking, TrackNet shuttle paths, court homography, and shot labeling. |
| [cxxmarvinbest/Badminton-Tracking-And-Posture-Estimation--YOLOv11](https://github.com/cxxmarvinbest/Badminton-Tracking-And-Posture-Estimation--YOLOv11) | `cv-pipeline` | open-source · Unspecified | 9★ | YOLOv11 pipeline measuring badminton athlete court distance covered, shuttle positions, and posture skeletons from match footage. |
| [161seconds/shuttle-flux](https://github.com/161seconds/shuttle-flux) | `cv-pipeline` | open-source · MIT | 1★ | Open-source analytics suite delivering rally segmentation, movement heatmaps, 2D court projection, and shuttle trajectory charts. |

<a id="datasets-benchmarks"></a>

## 5. Open Datasets & Evaluation Benchmarks

Human-annotated stroke benchmarks including ShuttleSet, DShuttleNet doubles coordination, F3Set, and shot-prediction datasets.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [ShuttleSet: Human-Annotated Stroke-Level Singles Dataset](https://arxiv.org/abs/2306.04948) | `dataset` | open-source · Academic Research | arXiv:2306.04948 | Flagship open badminton singles dataset containing tens of thousands of stroke-level annotations (shot type, landing zone, rally turn). |
| [DShuttleNet: Badminton Doubles Coordination Dataset](https://arxiv.org/abs/2610.14016) | `dataset` | open-source · Academic Research | arXiv:2610.14016 | Dedicated doubles badminton dataset modeling 4-player court formations, rotation coordination, and causal tactical interaction metrics. |
| [F3Set/F3Set](https://github.com/F3Set/F3Set) | `benchmark` | open-source · Academic Research | 24★ | ICLR 2025 fast, frequent, fine-grained sports video event benchmark supporting sub-second racket action sequence spotting. |
| [Lushenwar/badminton-shot-prediction](https://github.com/Lushenwar/badminton-shot-prediction) | `benchmark` | open-source · Unspecified | 1★ | Transformer benchmark built on ShuttleSet predicting next shot category, landing depth, and court side overlaid on held-out video. |

<a id="papers"></a>

## 6. Landmark Research Papers

Title-verified papers covering shuttlecock tracking, CoachAI tactical modeling, monocular 3D reconstruction, and robotics.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [TrackNet: A Deep Learning Network for Tracking High-speed and Tiny Objects in Sports Applications](https://arxiv.org/abs/1907.03698) | `paper` | open-source · Open-Access Paper | arXiv:1907.03698 | Foundational multi-frame heatmap detection architecture enabling single-camera tracking of tiny blurred tennis and badminton trajectories. |
| [CoachAI: A Project for Microscopic Badminton Match Data Collection and Tactical Analysis](https://arxiv.org/abs/1907.12888) | `paper` | open-source · Open-Access Paper | arXiv:1907.12888 | Introduces the NYCU CoachAI project pipeline converting broadcast badminton matches into structured microscopic stroke and court datasets. |
| [ShuttleNet: Position-aware Fusion of Rally Progress and Player Styles for Stroke Forecasting in Badminton](https://arxiv.org/abs/2112.01044) | `paper` | open-source · Open-Access Paper | arXiv:2112.01044 | AAAI Transformer architecture combining player-style representations and rally turn order to forecast upcoming badminton shots. |
| [MonoTrack: Shuttle Trajectory Reconstruction from Monocular Badminton Video](https://arxiv.org/abs/2204.01899) | `paper` | open-source · Open-Access Paper | arXiv:2204.01899 | CVPRW pipeline reconstructing physical 3D shuttlecock arcs, hit frames, and player court positions from single-camera broadcast matches. |
| [Where Will Players Move Next? Dynamic Graphs and Hierarchical Fusion for Movement Forecasting in Badminton (DyMF)](https://arxiv.org/abs/2211.12217) | `paper` | open-source · Open-Access Paper | arXiv:2211.12217 | Dynamic graph neural model jointly predicting opponent recovery positions and upcoming return strokes during singles rallies. |
| [TrackNetV3: Enhancing ShuttleCock Tracking with Augmentations and Trajectory Rectification](https://people.cs.nycu.edu.tw/~yushuen/data/TrackNetV3.pdf) | `paper` | open-source · Open-Access Paper | 2023 | ACM Multimedia Asia paper designed specifically for badminton, adding background estimation and masked trajectory repair under occlusion. |
| [Benchmarking Stroke Forecasting with Stroke-Level Badminton Dataset](https://arxiv.org/abs/2306.15664) | `paper` | open-source · Open-Access Paper | arXiv:2306.15664 | Presents ShuttleSet22 benchmark protocols and standardized evaluation splits for CoachAI stroke forecasting models. |
| [An All Deep System for Badminton Game Analysis](https://arxiv.org/abs/2308.12645) | `paper` | open-source · Open-Access Paper | arXiv:2308.12645 | Multi-task deep learning CoachAI Challenge system solving shuttle tracking, hitting frame spotting, and landing point localization. |
| [Widely Applicable Strong Baseline for Sports Ball Detection and Tracking (WASB-SBDT)](https://arxiv.org/abs/2311.05237) | `paper` | open-source · Open-Access Paper | arXiv:2311.05237 | BMVC 2023 high-resolution HRNet-style detector evaluated across badminton shuttlecocks and four other fast sports objects. |
| [TrackNetV4: Enhancing Fast Sports Object Tracking with Motion Attention Maps](https://arxiv.org/abs/2409.14543) | `paper` | open-source · Open-Access Paper | arXiv:2409.14543 | Adds learnable frame-difference motion attention fusion onto TrackNetV2/V3 backbones to recover fast smashes and low-contrast shuttles. |
| [YO-CSA-T: A Real-time Badminton Tracking System Utilizing YOLO Based on Contextual and Spatial Attention](https://arxiv.org/abs/2501.06472) | `paper` | open-source · Open-Access Paper | arXiv:2501.06472 | Contextual and spatial attention YOLO tracker achieving low-latency 3D shuttlecock trajectory prediction for robotic badminton interception. |
| [RacketVision: A Multiple Racket Sports Benchmark for Unified Ball and Racket Analysis](https://arxiv.org/abs/2511.17045) | `paper` | open-source · Open-Access Paper | arXiv:2511.17045 | Multi-sport benchmark evaluating joint racket/shuttle localization and multi-frame TrackNet variants across badminton and tennis. |
| [TrackNetV5: Residual-Driven Spatio-Temporal Refinement and Motion Direction Decoupling for Fast Object Tracking](https://arxiv.org/abs/2512.02789) | `paper` | open-source · Open-Access Paper | arXiv:2512.02789 | Separates motion polarity cues via MDD and refines predictions with R-STR transformers to reduce occlusion drop-outs in fast rallies. |
| [One-Shot Badminton Shuttle Detection for Mobile Robots](https://arxiv.org/abs/2603.06691) | `paper` | open-source · Open-Access Paper | arXiv:2603.06691 | Targets moving, egocentric robot camera viewpoints to detect and recover shuttles across unpredictable indoor backgrounds. |

<a id="analytics-ecosystem"></a>

## 7. Analytics Guides & Companion Open Repositories

Badminton curriculum portals, scoring pipelines, court guides, and Spherely companion racket-sports open repositories.

| Resource | Type | Access / License | Stars / ID | Verified Summary |
| :--- | :--- | :--- | :--- | :--- |
| [BadmintonBible](https://www.badmintonbible.com/) | `open-companion` | free · Public Educational Resource | — | Comprehensive public badminton tactics, singles/doubles positioning, grips, and footwork curriculum by Mike Hopley. |
| [harikantbajaj/badminton-scoring](https://github.com/harikantbajaj/badminton-scoring) | `cv-pipeline` | open-source · Unspecified | 0★ | Computer-vision automated badminton scoring pipeline combining YOLO player localization, shuttle tracking, and boundary logic. |
| [Spherely Badminton Auto-Editing Guide](https://www.playspherely.com/badminton/auto-editing/) | `open-companion` | free · Public Educational Guide | — | Practical court-filming angle and dead-time trimming workflow guide covering tripod heights behind badminton baselines. |
| [Spherely/awesome-tennis-ai](https://github.com/Spherely/awesome-tennis-ai) | `open-companion` | open-source · CC-BY-4.0 / MIT | 0★ | Companion open registry cataloging 70 verified Tennis AI CV models, datasets, smart courts, ball machines, and coaching apps. |
| [Spherely/awesome-tennis-tactics](https://github.com/Spherely/awesome-tennis-tactics) | `open-companion` | open-source · CC-BY-4.0 / MIT | 0★ | Companion open-source singles & doubles tactics library with vector court SVG diagrams, playbooks, and 3D motion-capture replays. |

## Contributing & Verification Policy

All URLs point directly to verified official websites, GitHub repos, or canonical arXiv/academic papers without invented accuracy metrics or stale currency quotes. See [CONTRIBUTING.md](CONTRIBUTING.md) and `node scripts/validate.mjs`.
