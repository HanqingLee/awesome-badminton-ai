# Open Shuttlecock Datasets & Evaluation Benchmarks

Evaluating badminton AI systems fairly requires separating **shuttlecock detection & trajectory accuracy** from **tactical shot/movement forecasting** and **fine-grained event spotting**.

## Verified Open Benchmarks

| Dataset / Benchmark | Primary Task | Contents & Scale | Source / Paper |
| :--- | :--- | :--- | :--- |
| **ShuttleSet** | Singles tactical stroke analysis & forecasting | Tens of thousands of human-annotated singles strokes (shot type, landing zone, rally turn) | [`arXiv:2306.04948`](https://arxiv.org/abs/2306.04948) · [`wywyWang/CoachAI-Projects`](https://github.com/wywyWang/CoachAI-Projects) |
| **ShuttleSet22** | Standardized CoachAI Challenge benchmark splits | Official stroke forecasting & hit/landing evaluation splits | [`arXiv:2306.15664`](https://arxiv.org/abs/2306.15664) |
| **DShuttleNet** | Doubles team coordination & tactics | Four-player formation sequences & causal doubles evaluation metrics | [`arXiv:2610.14016`](https://arxiv.org/abs/2610.14016) |
| **TrackNetV2 / V3 Badminton Splits** | Tiny-object shuttlecock heatmap tracking | Broadcast frames with occluded & motion-blurred shuttlecock coordinates | [`qaz812345/TrackNetV3`](https://github.com/qaz812345/TrackNetV3) · [`Chang-Chia-Chi/TrackNet-Badminton-Tracking-tensorflow2`](https://github.com/Chang-Chia-Chi/TrackNet-Badminton-Tracking-tensorflow2) |
| **WASB-SBDT Benchmark** | Multi-sport ball/shuttle detection baseline | Unified cross-sport tracking evaluation protocol (incl. badminton) | [`nttcom/WASB-SBDT`](https://github.com/nttcom/WASB-SBDT) · [`arXiv:2311.05237`](https://arxiv.org/abs/2311.05237) |
| **RacketVision** | Unified racket & ball/shuttle localization | Multi-racket benchmark testing multi-frame trackers (MS-TrackNetV3) | [`arXiv:2511.17045`](https://arxiv.org/abs/2511.17045) |
| **F3Set** | Fast, frequent, fine-grained sports events | Sub-second action spotting benchmark for rapid racket exchanges | [`F3Set/F3Set`](https://github.com/F3Set/F3Set) |

## Evaluation Best Practices

1. **Test out-of-distribution gym lighting & wall color**: Many broadcast-trained shuttle models memorize green TV court mats and struggle against beige wooden community gym floors or bright white walls behind the net.
2. **Track occlusion recovery rate alongside raw F1**: Short occlusions behind a player's torso happen frequently in front-back doubles formations; metrics should reward clean trajectory interpolation (`TrackNetV3` / `TrackNetV5`) without hallucinating false hits.

---

Back to [Awesome Badminton AI Registry](../README.md) · [CV Pipeline Architecture](badminton-cv-pipeline-architecture.md)
