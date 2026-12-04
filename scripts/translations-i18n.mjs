export const LOCALES = [
  { key: "en", file: "README.md", switchLabel: "English", appUrl: "https://www.playspherely.com/badminton/app/", editingUrl: "https://www.playspherely.com/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/badminton/court-dimensions/" },
  { key: "zh-CN", file: "README.zh-CN.md", switchLabel: "简体中文", appUrl: "https://www.playspherely.com/zh-hans/badminton/app/", editingUrl: "https://www.playspherely.com/zh-hans/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/zh-hans/badminton/court-dimensions/" },
  { key: "zh-TW", file: "README.zh-TW.md", switchLabel: "繁體中文", appUrl: "https://www.playspherely.com/zh-hant/badminton/app/", editingUrl: "https://www.playspherely.com/zh-hant/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/zh-hant/badminton/court-dimensions/" },
  { key: "ja", file: "README.ja.md", switchLabel: "日本語", appUrl: "https://www.playspherely.com/ja/badminton/app/", editingUrl: "https://www.playspherely.com/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/badminton/court-dimensions/" },
  { key: "es", file: "README.es.md", switchLabel: "Español", appUrl: "https://www.playspherely.com/badminton/app/", editingUrl: "https://www.playspherely.com/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/badminton/court-dimensions/" },
  { key: "ko", file: "README.ko.md", switchLabel: "한국어", appUrl: "https://www.playspherely.com/ko/badminton/app/", editingUrl: "https://www.playspherely.com/badminton/auto-editing/", courtUrl: "https://www.playspherely.com/badminton/court-dimensions/" },
];

export const CATEGORY_COPY = {
  en: {
    "consumer-apps": {
      title: "1. Consumer AI Badminton Apps & Coaching Tools",
      intro: "Mobile apps and desktop biomechanics tools for rally auto-editing, stroke scoring, posture analysis, and frame-by-frame review.",
    },
    "smart-courts-hardware": {
      title: "2. Smart Courts, Shuttle Launchers & Hardware Sensors",
      intro: "Instant review camera courts, programmable commercial/DIY shuttlecock launchers, and open hardware tools.",
    },
    "shuttlecock-tracking-cv": {
      title: "3. Open-Source Shuttlecock & Court Tracking (CV Models & Pipelines)",
      intro: "Verified GitHub models and pipelines spanning TrackNet v1–v5, WASB-SBDT, CourtKeyNet, and Good-Badminton.",
    },
    "pose-coaching-simulators": {
      title: "4. Pose Analysis, Hit Detection & Tactical Simulators",
      intro: "CoachAI ecosystems, ShuttleNet stroke forecasting, DyMF movement forecasting, RL simulators, and posture pipelines.",
    },
    "datasets-benchmarks": {
      title: "5. Open Datasets & Evaluation Benchmarks",
      intro: "Human-annotated stroke benchmarks including ShuttleSet, DShuttleNet doubles coordination, F3Set, and shot-prediction datasets.",
    },
    papers: {
      title: "6. Landmark Research Papers",
      intro: "Title-verified papers covering shuttlecock tracking, CoachAI tactical modeling, monocular 3D reconstruction, and robotics.",
    },
    "analytics-ecosystem": {
      title: "7. Analytics Guides & Companion Open Repositories",
      intro: "Badminton curriculum portals, scoring pipelines, court guides, and Spherely companion racket-sports open repositories.",
    },
  },
  "zh-CN": {
    "consumer-apps": {
      title: "1. 消费级羽毛球 AI 应用与视频复盘工具",
      intro: "涵盖多拍回合自动去无效时间剪辑、动作姿势评估、发力角度标注的移动端与桌面工具。",
    },
    "smart-courts-hardware": {
      title: "2. 智慧球场、智能发球机与开源硬件",
      intro: "包括鹰眼/场端多机位司线、商用与 DIY 开源发球机器人、开源拉线机头与手柄 IMU 参考方案。",
    },
    "shuttlecock-tracking-cv": {
      title: "3. 开源羽毛球追踪与球场关键点标定（CV 模型与管线）",
      intro: "覆盖 TrackNet 系列（TF2/PyTorch/V3/V4/V5）、WASB-SBDT、CourtKeyNet 与 Good-Badminton 等高星项目。",
    },
    "pose-coaching-simulators": {
      title: "4. 动作姿态分析、击球事件检测与战术模拟器",
      intro: "包含 NYCU CoachAI 生态、ShuttleNet 击球预测、CoachAI+ 强化学习对手仿真器及多路姿态评测管线。",
    },
    "datasets-benchmarks": {
      title: "5. 开源数据集与评测基准",
      intro: "涵盖 ShuttleSet 职业单打逐拍库、DShuttleNet 双打协同数据、F3Set 细粒度时序动作集及评测基准。",
    },
    papers: {
      title: "6. 核心学术论文与技术里程碑",
      intro: "围绕高速羽毛球热图追踪、MonoTrack 三维轨迹重构、CoachAI/DyMF 战术建模及移动机器人视觉（均已实测编号）。",
    },
    "analytics-ecosystem": {
      title: "7. 战术教学站与小球圈伴生开源矩阵",
      intro: "公共战术百科、自动计分开源项目、场边架机拍摄指南及姊妹网球 AI / 战术仓库。",
    },
  },
  "zh-TW": {
    "consumer-apps": {
      title: "1. 消費級羽球 AI 應用與影片復盤工具",
      intro: "涵蓋多拍回合自動去等待剪輯、動作姿勢回饋與逐格生物力學標註的行動端與桌面軟體。",
    },
    "smart-courts-hardware": {
      title: "2. 智慧球場、智慧發球機與開源硬體感測器",
      intro: "收錄場端鷹眼即時回放系統、商用／開源 DIY 羽球發球機與穿線／IMU 硬體專案。",
    },
    "shuttlecock-tracking-cv": {
      title: "3. 開源羽球追蹤與球場關鍵點校正（CV 模型與管線）",
      intro: "涵蓋 TrackNet 系列（TF2／PyTorch／V3／V4／V5）、WASB-SBDT、CourtKeyNet 與 Good-Badminton。",
    },
    "pose-coaching-simulators": {
      title: "4. 動作姿態分析、擊球幀偵測與戰術模擬器",
      intro: "包含交大 CoachAI 生態、ShuttleNet 球路預測、CoachAI+ 強化學習對手環境與姿態分析專案。",
    },
    "datasets-benchmarks": {
      title: "5. 開源資料集與評測基準",
      intro: "收錄 ShuttleSet 單打逐拍資料集、DShuttleNet 雙打協作基準與 F3Set 細粒度動作集。",
    },
    papers: {
      title: "6. 代表性學術論文與技術里程碑",
      intro: "聚焦高速羽球熱圖追蹤、MonoTrack 單目 3D 軌跡重建、CoachAI／DyMF 預測模型與機器人接發視覺。",
    },
    "analytics-ecosystem": {
      title: "7. 戰術教學站與小球圈開源姊妹生態",
      intro: "公開羽球戰術知識庫、自動計分專案、球場架設指南與配套網球 AI／戰術開源庫。",
    },
  },
  ja: {
    "consumer-apps": {
      title: "1. 一般プレイヤー向け AI バドミントンアプリ・動作分析ツール",
      intro: "ラリー自動編集、スイング・フットワーク評価、角度計測に対応するモバイルおよびデスクトップツール。",
    },
    "smart-courts-hardware": {
      title: "2. スマートコート・自動シャトル発射機・オープンハードウェア",
      intro: "マルチカメラ判定基盤、プログラム可能な商用・DIY シャトルマシン、センサー／ガット張りオープン機器。",
    },
    "shuttlecock-tracking-cv": {
      title: "3. オープンソース・シャトル＆コート追跡モデル（CV パイプライン）",
      intro: "TrackNet シリーズ（TF2/PyTorch/V3/V4/V5）、WASB-SBDT、CourtKeyNet、Good-Badminton などの検証済み実装。",
    },
    "pose-coaching-simulators": {
      title: "4. 姿勢解析・打球タイミング検出・戦術シミュレーター",
      intro: "CoachAI プロジェクト、ShuttleNet 配球予測、CoachAI+ 強化学習シミュレーターおよび姿勢解析コードベース。",
    },
    "datasets-benchmarks": {
      title: "5. 公開データセット＆ベンチマーク",
      intro: "ShuttleSet シングルス打球データ、DShuttleNet ダブルス連携データ、F3Set、ショット予測ベンチマーク。",
    },
    papers: {
      title: "6. 主要研究論文（arXiv・国際会議）",
      intro: "シャトル追跡、単眼 3D 軌道復元 MonoTrack、CoachAI・ShuttleNet・DyMF、ロボティクス向け論文。",
    },
    "analytics-ecosystem": {
      title: "7. 戦術解説サイト＆姉妹オープンソース群",
      intro: "バドミントン戦術ガイド、自動スコア計数、撮影ガイド、Spherely テニス姉妹リポジトリ。",
    },
  },
  es: {
    "consumer-apps": {
      title: "1. Apps de Bádminton con IA y Herramientas de Análisis",
      intro: "Aplicaciones móviles y software de escritorio para edición automática de rallies, postura, ángulos y métricas.",
    },
    "smart-courts-hardware": {
      title: "2. Pistas Inteligentes, Lanzadores de Volantes y Hardware Abierto",
      intro: "Sistemas multicámara de revisión, lanzadores programables comerciales o DIY y proyectos abiertos de hardware.",
    },
    "shuttlecock-tracking-cv": {
      title: "3. Seguimiento Open-Source del Volante y Calibración de Pista",
      intro: "Modelos verificados en GitHub: TrackNet v1–v5, WASB-SBDT, CourtKeyNet y Good-Badminton.",
    },
    "pose-coaching-simulators": {
      title: "4. Pose, Detección de Golpeo y Simuladores Tácticos",
      intro: "Ecosistema CoachAI, predicción de golpes ShuttleNet, entornos de simulación RL CoachAI+ y análisis de postura.",
    },
    "datasets-benchmarks": {
      title: "5. Datasets Abiertos y Benchmarks",
      intro: "Colecciones anotadas golpe a golpe: ShuttleSet, DShuttleNet en dobles, F3Set y benchmarks de predicción.",
    },
    papers: {
      title: "6. Artículos Científicos de Referencia",
      intro: "Publicaciones verificadas sobre seguimiento de volante, reconstrucción 3D MonoTrack, CoachAI, DyMF y robótica.",
    },
    "analytics-ecosystem": {
      title: "7. Guías Analíticas y Repositorios Hermanos",
      intro: "Portales educativos de táctica, puntuación automática, guías de grabación y repositorios hermanos de tenis Spherely.",
    },
  },
  ko: {
    "consumer-apps": {
      title: "1. 소비자용 AI 배드민턴 앱 및 영상 분석 도구",
      intro: "랠리 자동 편집, 스윙·자세 피드백, 프레임 단위 각도 측정을 지원하는 모바일·데스크톱 앱.",
    },
    "smart-courts-hardware": {
      title: "2. 스마트 코트, 셔틀콕 머신 및 오픈 하드웨어",
      intro: "다중 카메라 판독 시스템, 프로그램 가능한 상용·DIY 셔틀콕 발사기 및 스트링/센서 하드웨어.",
    },
    "shuttlecock-tracking-cv": {
      title: "3. 오픈소스 셔틀콕·코트 키포인트 추적(CV 모델 & 파이프라인)",
      intro: "TrackNet 시리즈(TF2/PyTorch/V3/V4/V5), WASB-SBDT, CourtKeyNet, Good-Badminton 등 검증된 저장소.",
    },
    "pose-coaching-simulators": {
      title: "4. 자세 분석, 타격 프레임 검출 및 전술 시뮬레이터",
      intro: "CoachAI 프로젝트, ShuttleNet 다음 샷 예측, CoachAI+ 강화학습 시뮬레이터 및 포즈 파이프라인.",
    },
    "datasets-benchmarks": {
      title: "5. 오픈 데이터셋 및 벤치마크",
      intro: "ShuttleSet 단식 스트로크 데이터셋, DShuttleNet 복식 데이터, F3Set 및 샷 예측 벤치마크.",
    },
    papers: {
      title: "6. 핵심 연구 논문 및 마일스톤",
      intro: "셔틀콕 히트맵 추적, MonoTrack 3D 궤적 복원, CoachAI/ShuttleNet/DyMF 및 로봇 인식 논문 수록.",
    },
    "analytics-ecosystem": {
      title: "7. 전술 가이드 및 자매 오픈소스 매트릭스",
      intro: "배드민턴 전술 커리큘럼, 자동 스코어링, 코트 촬영 가이드 및 Spherely 자매 테니스 저장소.",
    },
  },
};

export const UI_COPY = {
  en: {
    title: "Awesome Badminton AI",
    subtitle: "Source-verified open registry of Badminton AI: shuttlecock tracking models (TrackNet, MonoTrack, WASB), ShuttleSet & CoachAI datasets, research papers, smart launchers, and coaching apps.",
    badgeLine: "Verified Snapshot: 2026-12-04 · Primary Sources Only · CC BY 4.0 (Data & Docs) / MIT (Code, Schema & Skill)",
    tocTitle: "Quick Navigation",
    playbooksTitle: "Engineering & Selection Playbooks",
    playbooks: [
      ["Single-Camera Badminton CV Pipeline Architecture", "docs/badminton-cv-pipeline-architecture.md"],
      ["Consumer Badminton AI & Shuttle Launcher Guide", "docs/badminton-ai-selection-guide.md"],
      ["Open Shuttlecock Datasets & Benchmarks Guide", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["AI Agent Lookup Skill (badminton-ai-researcher)", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Interactive Companions & Twin Open-Source Matrix",
    companionLinks: (loc) => [
      ["Spherely Badminton App Overview", loc.appUrl],
      ["Badminton Auto-Editing & Court Filming Guide", loc.editingUrl],
      ["Badminton Court Dimensions Reference", loc.courtUrl],
      ["Sister Repository: Spherely/awesome-tennis-ai (70 Resources)", "https://github.com/Spherely/awesome-tennis-ai"],
      ["Sister Repository: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "Resource",
      type: "Type",
      access: "Access / License",
      meta: "Stars / ID",
      summary: "Verified Summary",
    },
    contributingTitle: "Contributing & Verification Policy",
    contributingCopy: "All URLs point directly to verified official websites, GitHub repos, or canonical arXiv/academic papers without invented accuracy metrics or stale currency quotes. See [CONTRIBUTING.md](CONTRIBUTING.md) and `node scripts/validate.mjs`.",
  },
  "zh-CN": {
    title: "Awesome Badminton AI（羽毛球 AI 全景开源索引）",
    subtitle: "经真实 HTTP 与官方元数据逐项核验的羽毛球 AI 开源索引：覆盖高速球追踪模型（TrackNet/MonoTrack/WASB）、CoachAI 与 ShuttleSet 数据集、核心论文、智能发球机与视频工具。",
    badgeLine: "核验基准日：2026-12-04 · 仅收录一手官方源 · CC BY 4.0（数据与文档）/ MIT（脚本、Schema 与 Skill）",
    tocTitle: "目录导航",
    playbooksTitle: "工程实践与选型指南",
    playbooks: [
      ["单目羽毛球计算机视觉（CV）管线架构指南", "docs/badminton-cv-pipeline-architecture.md"],
      ["消费级羽毛球 AI 应用、智能发球机与拍摄选型指南", "docs/badminton-ai-selection-guide.md"],
      ["羽毛球开源数据集与统一评测基准指南", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["AI Agent 检索技能（badminton-ai-researcher）", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "小球圈（Spherely）羽毛球专区与姊妹开源矩阵",
    companionLinks: (loc) => [
      ["小球圈 App 羽毛球 AI 剪辑与教学页面（中文版）", loc.appUrl],
      ["羽毛球场地手机架设与自动去死时间剪辑指南", loc.editingUrl],
      ["标准羽毛球场尺寸图解与参考数据", loc.courtUrl],
      ["姊妹仓库：Spherely/awesome-tennis-ai（网球 AI 70 项索引）", "https://github.com/Spherely/awesome-tennis-ai"],
      ["姊妹仓库：Spherely/awesome-tennis-tactics（网球单双打战术库）", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "项目 / 产品",
      type: "类型",
      access: "授权 / 模式",
      meta: "星标 / 编号",
      summary: "事实说明",
    },
    contributingTitle: "贡献规范与事实核验标准",
    contributingCopy: "所有条目均经过一手链接与元信息验证，不含未核验精度宣传或货币报价。参见 [CONTRIBUTING.md](CONTRIBUTING.md)。",
  },
  "zh-TW": {
    title: "Awesome Badminton AI（羽球 AI 技術開源索引）",
    subtitle: "逐項完成一手官網與 GitHub／arXiv 核驗的羽球 AI 索引庫：涵蓋高速球追蹤模型（TrackNet／MonoTrack／WASB）、ShuttleSet 與 CoachAI 資料集、關鍵論文、智慧發球機與分析應用。",
    badgeLine: "核驗基準日：2026-12-04 · 僅收錄一手官方來源 · CC BY 4.0（資料與文件）／ MIT（腳本、Schema 與 Skill）",
    tocTitle: "目錄導覽",
    playbooksTitle: "工程架構與選型指南",
    playbooks: [
      ["單目羽球電腦視覺（CV）追蹤管線架構", "docs/badminton-cv-pipeline-architecture.md"],
      ["消費級羽球 AI 應用與發球機選型指南", "docs/badminton-ai-selection-guide.md"],
      ["羽球開源資料集與評測基準手冊", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["AI Agent 檢索技能（badminton-ai-researcher）", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "小球圈（Spherely）羽球專區與開源矩陣",
    companionLinks: (loc) => [
      ["小球圈 App 羽球 AI 剪輯專頁（繁中版）", loc.appUrl],
      ["羽球場架設與自動回合剪輯指南", loc.editingUrl],
      ["標準羽球場地尺寸圖解指南", loc.courtUrl],
      ["姊妹儲存庫：Spherely/awesome-tennis-ai", "https://github.com/Spherely/awesome-tennis-ai"],
      ["姊妹儲存庫：Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "資源名稱",
      type: "類型",
      access: "授權／模式",
      meta: "星標／編號",
      summary: "核心摘要",
    },
    contributingTitle: "貢獻與事實核驗原則",
    contributingCopy: "全部網址均指向官方網站、GitHub 原始碼或公開論文頁面。歡迎透過 [CONTRIBUTING.md](CONTRIBUTING.md) 提交補充。",
  },
  ja: {
    title: "Awesome Badminton AI（バドミントン AI 検証済みオープン索引）",
    subtitle: "一次情報・GitHub API・arXiv 実査済みのバドミントン AI レジストリ：TrackNet/MonoTrack/WASB シャトル追跡、CoachAI・ShuttleSet データセット、主要論文、スマート発射機、AI アプリを収録。",
    badgeLine: "検証基準日：2026-12-04 · 一次情報のみ · CC BY 4.0（データ／文書）／ MIT（コード・Schema・Skill）",
    tocTitle: "目次",
    playbooksTitle: "技術・選定プレイブック（英語）",
    playbooks: [
      ["単眼バドミントン CV パイプライン設計", "docs/badminton-cv-pipeline-architecture.md"],
      ["プレイヤー・指導者向け AI バドミントン選定ガイド", "docs/badminton-ai-selection-guide.md"],
      ["公開データセット・ベンチマークガイド", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["AI エージェントスキル（badminton-ai-researcher）", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Spherely バドミントンページ＆姉妹リポジトリ",
    companionLinks: (loc) => [
      ["Spherely バドミントン AI アプリ（日本語版）", loc.appUrl],
      ["自動ラリー編集＆撮影ガイド", loc.editingUrl],
      ["バドミントンコート寸法リファレンス", loc.courtUrl],
      ["姉妹リポジトリ：Spherely/awesome-tennis-ai", "https://github.com/Spherely/awesome-tennis-ai"],
      ["姉妹リポジトリ：Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "リソース名",
      type: "種別",
      access: "アクセス／ライセンス",
      meta: "Stars / ID",
      summary: "概要",
    },
    contributingTitle: "コントリビューション規約",
    contributingCopy: "すべての URL は公式サイト、GitHub、arXiv 論文のみを掲載しています。詳細は [CONTRIBUTING.md](CONTRIBUTING.md) をご参照ください。",
  },
  es: {
    title: "Awesome Badminton AI (Registro Abierto Verificado)",
    subtitle: "Índice curado y verificado de IA en bádminton: modelos de seguimiento del volante (TrackNet, MonoTrack, WASB), datasets ShuttleSet y CoachAI, artículos científicos, lanzadores inteligentes y apps.",
    badgeLine: "Verificado: 2026-12-04 · Solo fuentes primarias · CC BY 4.0 (Datos/Docs) / MIT (Código, Schema y Skill)",
    tocTitle: "Navegación rápida",
    playbooksTitle: "Guías Técnicas y de Selección",
    playbooks: [
      ["Arquitectura de Pipeline CV Monocular en Bádminton", "docs/badminton-cv-pipeline-architecture.md"],
      ["Guía de Selección de Apps y Lanzadores", "docs/badminton-ai-selection-guide.md"],
      ["Datasets Abiertos y Benchmarks de Bádminton", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["Skill para Agentes (badminton-ai-researcher)", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Guías Spherely y Repositorios Hermanos",
    companionLinks: (loc) => [
      ["App de Bádminton Spherely", loc.appUrl],
      ["Guía de Grabación y Edición Automática", loc.editingUrl],
      ["Dimensiones de Pista de Bádminton", loc.courtUrl],
      ["Repositorio hermano: Spherely/awesome-tennis-ai", "https://github.com/Spherely/awesome-tennis-ai"],
      ["Repositorio hermano: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "Recurso",
      type: "Tipo",
      access: "Acceso / Licencia",
      meta: "Stars / ID",
      summary: "Resumen verificado",
    },
    contributingTitle: "Contribución y Política Editorial",
    contributingCopy: "Todos los enlaces están verificados frente a webs oficiales, repositorios GitHub y publicaciones científicas reales. Ver [CONTRIBUTING.md](CONTRIBUTING.md).",
  },
  ko: {
    title: "Awesome Badminton AI (검증된 배드민턴 AI 오픈 레지스트리)",
    subtitle: "공식 1차 출처·GitHub API·arXiv 검증을 마친 배드민턴 AI 인덱스: TrackNet/MonoTrack/WASB 셔틀콕 추적, ShuttleSet·CoachAI 데이터셋, 핵심 논문, 스마트 셔틀 머신 및 코칭 앱 수록.",
    badgeLine: "검증 기준일: 2026-12-04 · 1차 출처만 수록 · CC BY 4.0 (데이터/문서) / MIT (스크립트·Schema·Skill)",
    tocTitle: "빠른 탐색",
    playbooksTitle: "엔지니어링 및 선택 가이드",
    playbooks: [
      ["단안 카메라 배드민턴 CV 파이프라인 아키텍처", "docs/badminton-cv-pipeline-architecture.md"],
      ["배드민턴 AI 앱·셔틀 머신 선택 가이드", "docs/badminton-ai-selection-guide.md"],
      ["오픈 셔틀콕 데이터셋 및 벤치마크", "docs/shuttlecock-datasets-and-benchmarks.md"],
      ["AI 에이전트 조회 스킬 (badminton-ai-researcher)", "skills/badminton-ai-researcher/SKILL.md"],
    ],
    companionTitle: "Spherely 배드민턴 가이드 및 자매 저장소",
    companionLinks: (loc) => [
      ["Spherely 배드민턴 AI 앱 안내 (한국어)", loc.appUrl],
      ["배드민턴 랠리 자동 편집·촬영 가이드", loc.editingUrl],
      ["배드민턴 코트 규격 및 라인 가이드", loc.courtUrl],
      ["자매 저장소: Spherely/awesome-tennis-ai", "https://github.com/Spherely/awesome-tennis-ai"],
      ["자매 저장소: Spherely/awesome-tennis-tactics", "https://github.com/Spherely/awesome-tennis-tactics"],
    ],
    headers: {
      name: "리소스",
      type: "유형",
      access: "접근 / 라이선스",
      meta: "Stars / ID",
      summary: "검증된 요약",
    },
    contributingTitle: "기여 및 검증 정책",
    contributingCopy: "모든 링크는 공식 사이트, GitHub 저장소, arXiv 논문 등 1차 출처로만 연결됩니다. 기여 방법은 [CONTRIBUTING.md](CONTRIBUTING.md)를 참고하세요.",
  },
};
