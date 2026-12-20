import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  FlagshipProject,
  ShippedTool,
} from '../types';

export const PROFILE = {
  name: 'Devansh Kaila',
  initials: 'DK',
  role: 'Forward Deployed Engineer Intern',
  company: 'Sagepilot AI',
  companyUrl: 'https://www.sagepilot.ai',
  location: 'Bengaluru, India',
  availability: 'B.Tech CS & AI ’27 · Open to AI / FDE Roles',
  headline: 'Engineering agentic AI systems that act inside real tools.',
  subhead:
    'Forward Deployed Engineer Intern at Sagepilot AI and IEEE-published CS & AI undergraduate. I build grounded RAG pipelines, autonomous developer tooling, high-throughput streaming systems, and evaluated ML architectures.',
  emails: [
    'devanshkaila06@gmail.com',
    'devanshkaila.2006@gmail.com',
  ],
  socials: {
    github: 'https://github.com/devansh-kaila-006',
    linkedin: 'https://www.linkedin.com/in/devansh-kaila/',
    openVsxAgentic: 'https://open-vsx.org/extension/devansh-kaila-006/agentic-ide-assistant',
    openVsxStandup: 'https://open-vsx.org/extension/devansh-kaila-006/standup-autobot',
    ieee: 'https://ieeexplore.ieee.org/document/11559418/',
    neuron: 'https://www.neuron-ai.club/',
  },
};

export const PUBLICATION = {
  title:
    'A Progressive Deep Learning Pipeline With Attention-Enhanced Modelling for Multiclass Liver Histopathology Classification',
  authors: 'Devansh Kaila, Pavan Sankar, Arjun Babu, Sajitha Krishnan, Deepa Gupta',
  venue: '4th International Conference on Self Sustainable Artificial Intelligence Systems (ICSSAS 2026)',
  publisher: 'IEEE Xplore',
  date: 'May 30, 2026',
  docId: '11559418',
  doi: '10.1109/ICSSAS68835.2026.11559418',
  url: 'https://ieeexplore.ieee.org/document/11559418/',
  accuracy: '96.5%',
  summary:
    'Proposes a progressive deep learning pipeline combining a custom Spatial Attention module in CNN architectures with fusion-based autoencoders across ablation regimes and class-imbalance handling. Generates spatial attention maps so pathologists can visually audit model predictions on clinical liver biopsy images.',
  bibtex: `@INPROCEEDINGS{11559418,
  author={Kaila, Devansh and Sankar, Pavan and Babu, Arjun and Krishnan, Sajitha and Gupta, Deepa},
  booktitle={2026 4th International Conference on Self Sustainable Artificial Intelligence Systems (ICSSAS)},
  title={A Progressive Deep Learning Pipeline With Attention-Enhanced Modelling for Multiclass Liver Histopathology Classification},
  year={2026},
  doi={10.1109/ICSSAS68835.2026.11559418}
}`,
  plainCitation:
    'D. Kaila, P. Sankar, A. Babu, S. Krishnan, and D. Gupta, "A Progressive Deep Learning Pipeline With Attention-Enhanced Modelling for Multiclass Liver Histopathology Classification," 2026 4th International Conference on Self Sustainable Artificial Intelligence Systems (ICSSAS), IEEE, 2026. DOI: 10.1109/ICSSAS68835.2026.11559418.',
};

export const FLAGSHIP_PROJECTS: FlagshipProject[] = [
  {
    id: 'agentic-ide',
    index: '01',
    title: 'Agentic IDE Assistant',
    shortTitle: 'Agentic IDE Assistant',
    subtitle: 'AI pair-programming VS Code extension with local RAG & workspace scaffolding',
    category: 'Agentic AI',
    period: 'Sep 2026',
    roleMeta: 'Solo Author · Published on Open VSX',
    featured: true,
    primaryMetric: {
      value: '7,243',
      label: 'Open VSX Downloads',
      liveKey: 'agentic',
    },
    secondaryMetric: {
      value: '>80%',
      label: 'Lower Perceived Latency',
    },
    summary:
      'An in-editor agentic coding assistant that indexes the workspace into a local vector store, streams Gemini responses directly into chat, attaches inline Code Lenses, debugs terminal tracebacks, and scaffolds real files.',
    problem:
      'Most editor chat plugins force developers to copy-paste snippets manually and stall behind blocking REST spinners without knowing the full workspace structure.',
    approach:
      'Built a background RAG indexer storing Gemini embeddings locally in `.agentic/index.json` (silent 15-minute refresh), paired with token-level streaming responses, active-tab context injection, AST-free multi-language Code Lenses, and automated file creation.',
    highlights: [
      'Silent background indexing into a hidden local `.agentic/index.json` vector database refreshed every 15 minutes with zero UI blocking.',
      'Streamed responses via the Google Generative AI SDK cut perceived response latency by over 80% compared to blocking REST polling.',
      'Inline Code Lenses (`[Agent: Explain]`, `[Agent: Refactor]`, `[Agent: Write Tests]`) directly above functions and classes across JS, TS, Python, Java, C++, and Ruby.',
      'Clickable terminal links turn `Error:`, `Exception:`, and `Traceback:` outputs into one-click stack-trace debugging sessions, plus automated commit message generation and workspace scaffolding.',
      'Reached 200+ organic downloads within the first 10 hours of launch with zero paid distribution.',
    ],
    metrics: [
      { label: 'Open VSX Downloads', value: '7,243', detail: 'Live registry count', liveKey: 'agentic' },
      { label: 'Perceived Latency', value: '>80%↓', detail: 'Streamed vs REST polling' },
      { label: 'Initial Launch', value: '200+', detail: 'Organic installs in 10 hrs' },
      { label: 'Index Refresh', value: '15 min', detail: 'Silent local auto-index' },
    ],
    benchmarks: [
      {
        title: 'Extension Reach (Open VSX Registry)',
        subtitle: 'Live download counts pulled from open-vsx.org API',
        bars: [
          {
            label: 'Agentic IDE Assistant (v0.0.4)',
            valueText: '7,243 installs',
            percent: 100,
            tone: 'accent',
          },
          {
            label: 'Standup Autobot (v2.0.2)',
            valueText: '6,770 installs',
            percent: 93,
            tone: 'emerald',
          },
        ],
      },
      {
        title: 'UX Responsiveness Model',
        subtitle: 'Qualitative comparison reported in architecture docs',
        bars: [
          {
            label: 'Streaming SDK Response (TTFT)',
            valueText: '<20% wait time',
            percent: 20,
            tone: 'emerald',
            note: '>80% lower perceived latency',
          },
          {
            label: 'Blocking REST Polling Baseline',
            valueText: '100% full wait',
            percent: 100,
            tone: 'baseline',
          },
        ],
      },
    ],
    stack: ['TypeScript', 'VS Code APIs', 'Gemini API', 'Local RAG', 'Vector Embeddings', 'Open VSX'],
    links: [
      {
        label: 'Open VSX',
        href: 'https://open-vsx.org/extension/devansh-kaila-006/agentic-ide-assistant',
        kind: 'openvsx',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/Next-Gen',
        kind: 'github',
      },
    ],
  },
  {
    id: 'standup-autobot',
    index: '02',
    title: 'Standup Autobot',
    shortTitle: 'Standup Autobot',
    subtitle: 'Privacy-first VS Code extension turning local dev activity into standup briefs',
    category: 'Agentic AI',
    period: 'Mar – Oct 2026',
    roleMeta: 'Solo Author · Published on Open VSX',
    featured: true,
    primaryMetric: {
      value: '6,770',
      label: 'Open VSX Downloads',
      liveKey: 'standup',
    },
    secondaryMetric: {
      value: '100%',
      label: 'Local Activity Tracking',
    },
    summary:
      'Silently logs developer activity strictly on-device—edited files, git commits, and terminal commands—and synthesizes structured daily standups and weekly digests with Gemini Flash, exporting directly to Notion, Jira, Teams, Slack, and email.',
    problem:
      'Developers lose context across branches and terminal sessions before daily standups, yet enterprise teams cannot ship raw telemetry to third-party tracking servers.',
    approach:
      'Kept all ingestion, storage, and data auditing 100% local inside VS Code with zero background transmission, pairing an Activity Bar real-time dashboard with on-demand Gemini Flash summarization and configurable lookback windows.',
    highlights: [
      'Zero external tracking transmission—full privacy compliance with built-in Data Audit and Preview Raw Data views before generating any summary.',
      'Activity Bar side-panel dashboard surfacing live top files, recent git commits, terminal commands, and productivity heatmaps.',
      'Configurable lookback windows with one-click exports formatted for Clipboard, Slack, Notion, Jira, Teams, and Weekly Digest emails.',
      'Grew organically with zero marketing spend to 6,770+ downloads on Open VSX (v2.0.2).',
    ],
    metrics: [
      { label: 'Open VSX Downloads', value: '6,770', detail: 'Zero marketing spend', liveKey: 'standup' },
      { label: 'Tracking Storage', value: '100%', detail: 'On-device, zero telemetry' },
      { label: 'Export Targets', value: '5+', detail: 'Slack, Notion, Jira, Teams, Email' },
      { label: 'Latest Release', value: 'v2.0.2', detail: 'Updated Oct 2026' },
    ],
    benchmarks: [
      {
        title: 'Organic Adoption Milestone',
        subtitle: 'Open VSX Registry growth progression (zero ad spend)',
        bars: [
          {
            label: 'Dec 2026 (Live Registry)',
            valueText: '6,770 downloads',
            percent: 100,
            tone: 'emerald',
          },
          {
            label: 'Resume Snapshot (Late 2026)',
            valueText: '400+ users',
            percent: 12,
            tone: 'accent',
          },
          {
            label: 'Initial Adoption Checkpoint',
            valueText: '222+ users',
            percent: 6,
            tone: 'muted',
          },
        ],
      },
    ],
    stack: ['TypeScript', 'VS Code APIs', 'Gemini Flash', 'Prompt Engineering', 'Local Storage', 'Open VSX'],
    links: [
      {
        label: 'Open VSX',
        href: 'https://open-vsx.org/extension/devansh-kaila-006/standup-autobot',
        kind: 'openvsx',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/standup-autobot',
        kind: 'github',
      },
    ],
  },
  {
    id: 'multimodal-rag',
    index: '03',
    title: 'Multi-Modal RAG System',
    shortTitle: 'Multi-Modal RAG',
    subtitle: 'Grounded retrieval across textbooks, Stanford/MIT lectures & web primers',
    category: 'Agentic AI',
    period: 'Apr – Jun 2026',
    roleMeta: 'Solo Research Build · Formal 72-Query Eval',
    featured: true,
    primaryMetric: {
      value: '0.83',
      label: 'RAG Quality Score / 1.0',
    },
    secondaryMetric: {
      value: '97%',
      label: 'Modality Routing Acc.',
    },
    summary:
      'Production-ready educational RAG system indexing 12,717 chunks across 7 FAISS indices spanning academic PDFs, 5 complete Stanford/MIT video lecture playlists (with clickable YouTube timestamps), and web content—evaluated on a formal 72-query suite.',
    problem:
      'Standard text RAG flattens video lectures into un-navigable transcripts, drops temporal flow between explanations, and blindly retrieves from the wrong modality for theory vs. practical questions.',
    approach:
      'Introduced semantic 30-second SRT chunking for timestamp-accurate video navigation, temporal dependency graphs for flow-aware ordering, and cross-modal reranking with ms-marco cross-encoders plus query-complexity adaptive routing.',
    highlights: [
      'Indexed 12,717 chunks across 7 FAISS indices: 9,661 PDF chunks, 2,923 video chunks (CS229, CS224n, CS231n, MIT 6.S191), and 133 web chunks (Aman.ai).',
      'Timestamp-aware SRT segmentation links directly to millisecond-accurate YouTube timestamps while achieving 100% temporal ordering accuracy (0.92 flow quality score).',
      'Cross-modal reranking with ms-marco cross-encoders pushes optimal modality prediction to 97% (Web F1 1.000, Video F1 0.959, PDF F1 0.943).',
      '100% query success rate across a 72-query evaluation harness with ~12s end-to-end grounded generation.',
    ],
    metrics: [
      { label: 'RAG Quality Score', value: '0.83/1.0', detail: '72-query formal eval' },
      { label: 'Query Success', value: '100%', detail: '72 / 72 passed' },
      { label: 'Modality Routing', value: '97%', detail: 'Cross-encoder reranked' },
      { label: 'Indexed Corpus', value: '12,717', detail: '7 FAISS indices, 3 modalities' },
    ],
    benchmarks: [
      {
        title: 'Cross-Modal Routing F1 Scores',
        subtitle: 'Automatic selection: Video (practical), PDF (theory), Web (current)',
        bars: [
          { label: 'Web Primers (133 chunks)', valueText: 'F1 1.000', percent: 100, tone: 'emerald' },
          { label: 'Video Lectures (2,923 chunks)', valueText: 'F1 0.959', percent: 95.9, tone: 'accent' },
          { label: 'Academic PDFs (9,661 chunks)', valueText: 'F1 0.943', percent: 94.3, tone: 'accent' },
          { label: 'Overall Routing Accuracy', valueText: '97.0%', percent: 97, tone: 'emerald' },
        ],
      },
      {
        title: 'Temporal & Evaluation Metrics',
        bars: [
          { label: 'Temporal Ordering Accuracy', valueText: '100%', percent: 100, tone: 'emerald' },
          { label: 'Video Flow Quality Score', valueText: '0.92 / 1.0', percent: 92, tone: 'accent' },
          { label: 'Overall RAG Quality Score', valueText: '0.83 / 1.0', percent: 83, tone: 'accent' },
        ],
      },
    ],
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'Cross-Encoders', 'NLP', 'RAG Eval'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/Multi-Modal-RAG-System-Educational-AI-Assista',
        kind: 'github',
      },
    ],
  },
  {
    id: 'event-detector',
    index: '04',
    title: 'Real-Time Event Detector',
    shortTitle: 'Event Detector',
    subtitle: 'Five-stage Kafka → PySpark → MongoDB → WebSocket streaming analytics platform',
    category: 'Systems & Data',
    period: 'May – Aug 2026',
    roleMeta: 'Solo Architecture Build · Custom Benchmark Suite',
    featured: true,
    primaryMetric: {
      value: '10,000/s',
      label: 'Ingestion Throughput',
    },
    secondaryMetric: {
      value: '<50ms',
      label: 'End-to-End Latency',
    },
    summary:
      'Event-driven big-data pipeline ingesting global event streams, enriching each record in real time with DistilBERT NER, sentiment, and anomaly detection, and broadcasting live updates to a dark-mode Command Center UI.',
    problem:
      'Batch ETL dashboards introduce minutes of staleness between event occurrence and operator alerting, breaking real-time situational monitoring across news, finance, and hazard feeds.',
    approach:
      'Architected a decoupled five-stage streaming topology: high-throughput producer → Apache Kafka → PySpark Structured Streaming (NLP enrichment & anomaly alerts) → MongoDB Replica Set Change Streams → FastAPI WebSocket fan-out to a live Vite UI.',
    highlights: [
      'Validated 10,000 events/sec ingestion throughput via a custom benchmarking suite across simulated News, GDACS, Financial Ticker, and Wikipedia streams.',
      'Sub-50ms event-to-UI latency combining MongoDB Change Streams with persistent FastAPI WebSocket broadcasting (with automatic standalone polling fallback).',
      'Live PySpark Structured Streaming enrichment running DistilBERT entity extraction, sentiment scoring, and anomaly detection before persistence.',
      'Interactive Command Center frontend combining `Chart.js` velocity/sentiment timelines, `vis.js` force-directed entity correlation networks, and `Leaflet.js` geo-mapping.',
    ],
    metrics: [
      { label: 'Peak Throughput', value: '10,000/s', detail: 'Custom benchmark suite' },
      { label: 'E2E Latency', value: '<50ms', detail: 'Event → browser UI' },
      { label: 'Pipeline Stages', value: '5', detail: 'Producer → Kafka → Spark → DB → UI' },
      { label: 'Live NLP Model', value: 'DistilBERT', detail: 'NER, sentiment & anomalies' },
    ],
    benchmarks: [
      {
        title: 'Five-Stage Streaming Pipeline Targets',
        subtitle: 'Measured end-to-end architecture profile',
        bars: [
          {
            label: 'Ingestion Capacity',
            valueText: '10,000 events/sec',
            percent: 100,
            tone: 'accent',
          },
          {
            label: 'Event-to-UI Latency Budget',
            valueText: '<50 ms',
            percent: 18,
            tone: 'emerald',
            note: 'MongoDB Change Streams + WebSockets',
          },
        ],
      },
    ],
    stack: ['Apache Kafka', 'PySpark', 'MongoDB', 'FastAPI', 'WebSockets', 'DistilBERT', 'Vite', 'Docker'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/realtime-event-detector',
        kind: 'github',
      },
    ],
  },
  {
    id: 'predictive-rl-k8s',
    index: '05',
    title: 'Predictive-RL GPU Cluster Autoscaler',
    shortTitle: 'Predictive-RL K8s',
    subtitle: 'B.Tech Capstone: hierarchical PPO autoscaling with Safe RL shield on Alibaba traces',
    category: 'Systems & Data',
    period: 'Jul – Nov 2026',
    roleMeta: 'B.Tech Capstone (22AIE498) · 2-Person Team · Guide: Dr. Beena',
    featured: true,
    primaryMetric: {
      value: '1,158 → 0',
      label: 'SLA Breaches (Safe Shield)',
    },
    secondaryMetric: {
      value: '4.6×',
      label: 'Faster Streaming Ingestion',
    },
    summary:
      'End-to-end predictive autoscaling system for heterogeneous CPU/GPU Kubernetes clusters. Replaces reactive HPA and memory-heavy Pandas trace loading with O(1) PyArrow streaming, Optuna-tuned forecasting oracles, hierarchical PPO control, and a mathematically enforcing Safe RL Action Shield.',
    problem:
      'Kubernetes HPA reacts only after thresholds trip—causing VM spin-up latency and SLA violations—while offline Pandas loaders exhaust RAM on 150k+ pod traces and unconstrained RL policies aggressively scale down into surges.',
    approach:
      'Built a 12-stage ablated architecture: PyArrow batch streaming into a rolling deque buffer → LSTM/Transformer, XGBoost, and PyTorch DNN oracles fused into a 7D state tensor → hierarchical `[ΔCPU, ΔGPU]` PPO policy guarded by a Safe RL shield, plus PPO-Lagrangian and carbon-aware extensions.',
    highlights: [
      'PyArrow streaming ingestion benchmarked on 50,000 pods: 12.30s vs 56.84s (4.6× faster, 4,064 vs 880 rows/sec) and 1.04 MB vs 6.71 MB peak RAM (84% reduction).',
      'Evaluated across 100,000 unseen timesteps on Alibaba OSDI ’26 cluster traces: cut SLA delay breaches by 32.8% (1,807 vs 2,692) with +4.7% cumulative reward over reactive baselines.',
      'Safe RL Action Shield intercepted dangerous scale-down commands during bursts, dropping SLA breaches from 1,158 down to exactly 0 (100% compliance).',
      'Extended with multi-horizon lookahead modeling 60s VM spin-up delays (`MSE 0.000680`), PPO-Lagrangian CMDP optimization (`28.1%` breach rate), carbon-aware scheduling (`180–650 gCO₂/kWh`), Docker packaging, dashboard, and tests.',
    ],
    metrics: [
      { label: 'Safe RL Shield', value: '1,158 → 0', detail: 'Zero SLA breaches' },
      { label: '100k-Step Eval', value: '32.8%↓', detail: '1,807 vs 2,692 breaches' },
      { label: 'Ingestion Speed', value: '4.6×', detail: '4,064 vs 880 rows/sec' },
      { label: 'Peak RAM', value: '84%↓', detail: '1.04 MB vs 6.71 MB' },
    ],
    benchmarks: [
      {
        title: 'Ingestion Benchmark (50,000 Pods)',
        subtitle: 'Measured from repository benchmark_output.txt',
        bars: [
          { label: 'PyArrow Streaming (time)', valueText: '12.30s (4,064 rows/s)', percent: 21.6, tone: 'emerald', note: '4.6× faster' },
          { label: 'Naive Static Pandas (time)', valueText: '56.84s (880 rows/s)', percent: 100, tone: 'baseline' },
          { label: 'PyArrow Peak Memory', valueText: '1.04 MB', percent: 15.5, tone: 'emerald', note: '84% less RAM' },
          { label: 'Pandas Peak Memory', valueText: '6.71 MB', percent: 100, tone: 'baseline' },
        ],
      },
      {
        title: 'SLA Delay Breaches (Alibaba Cluster Traces)',
        subtitle: 'Lower is better — across 100k-step eval & Safe Shield ablation',
        bars: [
          { label: 'Safe RL Action Shield', valueText: '0 breaches', percent: 0, tone: 'emerald', note: 'Down from 1,158' },
          { label: 'Predictive PPO (100k steps)', valueText: '1,807 breaches', percent: 67.1, tone: 'accent', note: '-32.8% vs baseline' },
          { label: 'Reactive Baseline (100k steps)', valueText: '2,692 breaches', percent: 100, tone: 'baseline' },
        ],
      },
    ],
    stack: ['PyTorch', 'PPO', 'Gymnasium', 'Stable-Baselines3', 'Optuna', 'XGBoost', 'PyArrow', 'Docker'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/BTech',
        kind: 'github',
      },
    ],
    footnote: 'Team 23UG109 (Devansh Kaila, Akshay Damera) · Guide: Dr. Beena · Course 22AIE498',
  },
  {
    id: 'adaframe-rl',
    index: '06',
    title: 'AdaFrame-RL',
    shortTitle: 'AdaFrame-RL',
    subtitle: 'Hierarchical RL active video perception cutting pixel-FLOP compute by 98.97%',
    category: 'ML & Research',
    period: 'Aug – Dec 2026',
    roleMeta: 'Research Project · 2-Person Team · Guide: Dr. Amudha J.',
    primaryMetric: {
      value: '98.97%',
      label: 'Pixel-FLOP Savings',
    },
    secondaryMetric: {
      value: '97.31×',
      label: 'Theoretical Speedup',
    },
    summary:
      'Active visual perception framework that replaces exhaustive frame-by-frame video inference with learned temporal frame hopping and spatial glimpse selection—benchmarked across official UCF-101 splits on standard CPU hardware.',
    problem:
      'Up to 70% of frames in natural video and CCTV streams are static background redundancy, wasting heavy GPU FLOPs when 3D CNNs or ViTs inspect every frame sequentially.',
    approach:
      'Phase 1 pairs a MobileNetV2 backbone + GRU memory with a DQN hopping across `{1, 2, 4, 8}` frame strides. Phase 2 scales to Hierarchical RL: a REINFORCE `ManagerPolicy` allocates frame budgets across 8 concurrent streams while a 24-action `WorkerAgent` chooses both temporal hops and 112×112 spatial glimpses.',
    highlights: [
      'Phase 1 Temporal RL matched exhaustive 64-frame accuracy (86.15%) on full UCF-101 5-class test split (N=195) while inspecting only 9.26 frames (85.54% reduction, 6.91× speedup).',
      'Phase 2 Full Hierarchical RL (Manager + Worker) retained 83.08% accuracy using just 2.63/64 frames—95.89% temporal reduction compounded with 75% spatial cropping for 98.97% pixel-FLOP savings.',
      'Differentiable `F.grid_sample` extracts 112×112 spatial glimpses across `{Full, TL, TR, BL, BR, Center}` without GPU/CUDA requirements.',
      'Benchmarked across both 5-class (N=195) and 10-class (N=385) official UCF-101 `test01` splits with saved checkpoints and full ablation reports.',
    ],
    metrics: [
      { label: 'Pixel-FLOP Savings', value: '98.97%', detail: 'Phase 2 Full H-RL' },
      { label: 'Theoretical Speedup', value: '97.31×', detail: '2.63 / 64 frames @ 112px' },
      { label: 'Phase 1 Accuracy', value: '86.15%', detail: 'Matches exhaustive 64f' },
      { label: 'Concurrent Feeds', value: 'K = 8', detail: 'Dynamic budget Manager' },
    ],
    benchmarks: [
      {
        title: 'UCF-101 5-Class Full Test Split (N = 195)',
        subtitle: 'Accuracy vs equivalent compute across phases',
        bars: [
          { label: 'Exhaustive Baseline (224px, 64f)', valueText: '86.15% acc · 100% compute', percent: 100, tone: 'baseline' },
          { label: 'Phase 1 Temporal RL (224px, 9.26f)', valueText: '86.15% acc · 14.5% compute', percent: 14.5, tone: 'accent', note: '6.91× speedup' },
          { label: 'Phase 2 Full H-RL (112px, 2.63f)', valueText: '83.08% acc · 1.03% compute', percent: 2.2, tone: 'emerald', note: '97.31× speedup' },
        ],
      },
      {
        title: 'Classification Accuracy Retention',
        bars: [
          { label: 'Exhaustive (64 frames)', valueText: '86.15%', percent: 86.15, tone: 'baseline' },
          { label: 'Phase 1 Temporal RL (9.26f)', valueText: '86.15%', percent: 86.15, tone: 'accent' },
          { label: 'Phase 2 Full H-RL (2.63f)', valueText: '83.08%', percent: 83.08, tone: 'emerald' },
        ],
      },
    ],
    stack: ['PyTorch', 'DQN', 'REINFORCE', 'Hierarchical RL', 'MobileNetV2', 'GRU', 'OpenCV / UCF-101'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/RL',
        kind: 'github',
      },
    ],
    footnote: 'Team (Devansh Kaila, Akshay Damera) · Guide: Dr. Amudha J.',
  },
  {
    id: 'liver-histopathology',
    index: '07',
    title: 'Liver Histopathology Pipeline',
    shortTitle: 'Liver Histopathology',
    subtitle: 'IEEE ICSSAS 2026 published attention-enhanced CNN for multiclass biopsy grading',
    category: 'ML & Research',
    period: 'Published May 2026',
    roleMeta: 'First Author · IEEE ICSSAS 2026 (Doc 11559418)',
    primaryMetric: {
      value: '96.5%',
      label: 'Multiclass Accuracy',
    },
    secondaryMetric: {
      value: 'IEEE',
      label: 'ICSSAS 2026 Published',
    },
    summary:
      'Peer-reviewed deep learning pipeline integrating a custom Spatial Attention module into CNN architectures alongside fusion-based autoencoders, systematic pre-trained model benchmarking, and explainable attention maps for clinical liver biopsy auditing.',
    problem:
      'Multiclass liver histopathology suffers from subtle inter-class visual overlap and rare-pathology class imbalance, while opaque black-box classifiers lack auditability required by pathologists.',
    approach:
      'Designed a progressive modeling pipeline evaluating augmentation regimes, fusion autoencoders, and custom spatial attention blocks with class-imbalance handling—outputting spatial heatmaps overlaid on biopsy slides to verify model focus.',
    highlights: [
      'Published and presented at IEEE ICSSAS 2026 (May 30, 2026) — indexed on IEEE Xplore (`DOI: 10.1109/ICSSAS68835.2026.11559418`).',
      'Achieved 96.5% multiclass classification accuracy across clinical liver biopsy imagery.',
      'Integrated custom Spatial Attention modules with fusion-based autoencoders and systematically ablated against multiple pre-trained baselines.',
      'Produces explainable attention-map visualizations enabling pathologists to visually audit clinical predictions before trusting model outputs.',
    ],
    metrics: [
      { label: 'Multiclass Acc.', value: '96.5%', detail: 'Liver biopsy images' },
      { label: 'Venue', value: 'ICSSAS ’26', detail: 'IEEE Xplore 11559418' },
      { label: 'Explainability', value: 'Attention', detail: 'Clinical audit maps' },
      { label: 'Authors', value: '5', detail: 'First author (Amrita)' },
    ],
    benchmarks: [
      {
        title: 'Reported Classification Performance',
        subtitle: 'From IEEE ICSSAS 2026 published abstract & summary',
        bars: [
          {
            label: 'Progressive Attention-Enhanced Pipeline',
            valueText: '96.5% multiclass acc.',
            percent: 96.5,
            tone: 'emerald',
          },
        ],
      },
    ],
    stack: ['TensorFlow', 'Keras', 'CNNs', 'Spatial Attention', 'AutoEncoders', 'Explainable AI', 'Computer Vision'],
    links: [
      {
        label: 'IEEE Xplore',
        href: 'https://ieeexplore.ieee.org/document/11559418/',
        kind: 'ieee',
      },
    ],
    footnote: 'Co-authors: Pavan Sankar, Arjun Babu, Sajitha Krishnan, Deepa Gupta',
  },
  {
    id: 'aegistransfer',
    index: '08',
    title: 'AegisTransfer',
    shortTitle: 'AegisTransfer',
    subtitle: 'AI-gated post-quantum cryptographic file-sharing protocol (ML-KEM + ML-DSA)',
    category: 'Systems & Data',
    period: 'Nov 2026',
    roleMeta: 'Security & Applied ML Build · FastAPI Backend',
    primaryMetric: {
      value: '17→94%',
      label: 'Adversarial Robustness',
    },
    secondaryMetric: {
      value: 'PQC',
      label: 'ML-KEM-512 + ML-DSA-44',
    },
    summary:
      'Hybrid secure file-transfer system pairing an adversarially hardened Random Forest intrusion detection gate (pre-emptively dropping DoS/botnet/portscan flows before crypto compute) with AES-256-GCM and NIST post-quantum algorithms.',
    problem:
      'Conventional TLS/AES-only file servers stay exposed to harvest-now-decrypt-later quantum threats and allow malicious traffic to exhaust CPU on expensive cryptographic handshakes, while naive ML IDS models collapse under adversarial evasion.',
    approach:
      'Trained an IDS2025 Random Forest gate adversarially hardened against 10% Gaussian noise—lifting evasion robustness from 17% to 94%—in front of a FastAPI lifecycle implementing ML-KEM-512 key encapsulation, ML-DSA-44 signatures, AES-256-GCM encryption, and end-to-end SHA-256 verification.',
    highlights: [
      'Adversarial training boosted ML IDS robustness against 10% Gaussian evasion perturbations from 17% up to 94% (compared across RF, XGBoost, and LightGBM with 5-fold CV).',
      'Post-quantum hybrid cryptosystem combining AES-256-GCM symmetric encryption, ML-KEM-512 (Kyber) key encapsulation, ML-DSA-44 (Dilithium) signatures, and PBKDF2 + AES-GCM key wrapping at rest.',
      'Hardened FastAPI server: OAuth2/JWT + bcrypt auth, 5 req/min rate limiting, CORS restrictions, 100MB upload cap, Pydantic schema validation, and non-blocking async threadpools.',
      'Complete encrypted file lifecycle (`/upload`, `/files`, `/download`, `/delete`, `/health`, `/metrics`) backed by SQLAlchemy audit logging in SQLite (`audit_log.db`).',
    ],
    metrics: [
      { label: 'Adversarial Acc.', value: '17→94%', detail: '10% Gaussian noise test' },
      { label: 'Key Encapsulation', value: 'ML-KEM-512', detail: 'Post-quantum Kyber' },
      { label: 'Signatures', value: 'ML-DSA-44', detail: 'Post-quantum Dilithium' },
      { label: 'File Integrity', value: 'SHA-256', detail: '+ AES-256-GCM tags' },
    ],
    benchmarks: [
      {
        title: 'IDS Adversarial Robustness (10% Gaussian Noise)',
        subtitle: 'Random Forest trained on IDS2025 before vs. after adversarial training',
        bars: [
          {
            label: 'Adversarially Hardened IDS',
            valueText: '94% robustness',
            percent: 94,
            tone: 'emerald',
            note: '+77 pts gain',
          },
          {
            label: 'Standard Unhardened IDS',
            valueText: '17% robustness',
            percent: 17,
            tone: 'baseline',
          },
        ],
      },
    ],
    stack: ['Python', 'FastAPI', 'AES-256-GCM', 'ML-KEM-512', 'ML-DSA-44', 'Random Forest', 'SQLAlchemy', 'JWT'],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/devansh-kaila-006/AegisTransfer--An-AI-Gated-Cryptographic-File-Sharing-Protocol',
        kind: 'github',
      },
    ],
  },
];

export const SHIPPED_TOOLS: ShippedTool[] = [
  {
    id: 'neuron-club',
    title: 'NEURØN AI Club Platform',
    badge: 'Community Hub',
    tagline: 'Amrita Bengaluru AI Hub',
    description:
      'Full-stack portal architected end-to-end with interactive event timelines, department hubs, and a 60 FPS neural-network canvas rendering 100+ dynamic nodes.',
    liveUrl: 'https://www.neuron-ai.club/',
    repoUrl: 'https://github.com/devansh-kaila-006/neuron-ai-club',
    stack: ['React', 'TypeScript', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'datalens',
    title: 'DataLens',
    badge: 'AI Tool',
    tagline: 'Automated EDA Report Generator',
    description:
      'Upload CSV/Excel up to 50MB for automated quality checks, correlations, ML readiness scoring, Plotly charts, Gemini narrative insights, and PDF/HTML reports.',
    liveUrl: 'https://data-lens-five.vercel.app/',
    repoUrl: 'https://github.com/devansh-kaila-006/DataLens',
    stack: ['React', 'TypeScript', 'Supabase', 'Gemini API'],
  },
  {
    id: 'cartographer',
    title: 'Cartographer',
    badge: 'DevTool',
    tagline: 'Visual Codebase Explorer',
    description:
      'Linear-inspired repository visualizer with grid heatmaps, sunburst & chord diagrams, ghost-file timeline playback, keyboard shortcuts, and Gemini 2.5 Flash summaries.',
    liveUrl: 'https://cartographer-viewer.vercel.app/',
    repoUrl: 'https://github.com/devansh-kaila-006/cartographer',
    stack: ['React 18', 'Vite 5', 'D3 / Viz', 'Gemini 2.5'],
  },
  {
    id: 'time-capsule',
    title: 'AI Time Capsule',
    badge: 'Interactive',
    tagline: 'NEURØN 2030 Prediction App',
    description:
      'Lets students seal tech predictions and advice until 2030 with personalized server-side Gemini letters narrating their future vision.',
    liveUrl: 'https://neuron-time-capsule.vercel.app/',
    repoUrl: 'https://github.com/devansh-kaila-006/neuron-time-capsule',
    stack: ['TypeScript', 'Vite', 'Express', 'Gemini API'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Forward Deployed Engineer Intern',
    company: 'Sagepilot AI',
    companyUrl: 'https://www.sagepilot.ai',
    period: 'Nov 2026 – Present',
    location: 'Bengaluru · On-site',
    type: 'Internship',
    current: true,
    bullets: [
      'Building and deploying autonomous AI agents that execute end-to-end operational workflows inside production stacks.',
    ],
  },
  {
    role: 'Technical Lead',
    company: 'NEURØN AI Club',
    companyUrl: 'https://www.neuron-ai.club/',
    period: 'Feb 2026 – Sep 2026',
    location: 'Amrita Vishwa Vidyapeetham · On-site',
    type: 'Leadership',
    bullets: [
      'Architected and launched neuron-ai.club end-to-end using React, TypeScript, Supabase, and PostgreSQL.',
      'Engineered an interactive HTML5 Canvas neural-network visualization rendering 100+ nodes at 60 FPS.',
      'Led technical initiatives for Amrita’s student-led, faculty-mentored AI community.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Amrita Vishwa Vidyapeetham, Bengaluru',
    credential: 'B.Tech in Computer Science & Artificial Intelligence',
    period: 'Aug 2023 – May 2027 (Expected)',
    scoreLabel: 'CGPA',
    scoreValue: '8.41',
    detail: 'NEURØN AI Club (Technical Lead, Feb – Sep 2026) · Capstone 22AIE498',
  },
  {
    institution: 'D.A.V. Public School, Ludhiana',
    credential: 'CBSE Class XII (Senior Secondary)',
    period: '2022 – 2023',
    scoreLabel: 'Score',
    scoreValue: '92.8%',
  },
  {
    institution: 'D.A.V. Public School, Ludhiana',
    credential: 'CBSE Class X (Secondary)',
    period: '2020 – 2021',
    scoreLabel: 'Score',
    scoreValue: '94.4%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Associate Data Scientist',
    issuer: 'DataCamp',
    issued: 'Aug 9, 2026',
    credentialId: 'DSA0013797599523',
    verifyUrl: 'https://www.datacamp.com/certificate/DSA0013797599523',
    focus: 'Statistical Modeling & ML',
  },
  {
    title: 'Associate Data Engineer',
    issuer: 'DataCamp',
    issued: 'Jul 30, 2026',
    credentialId: 'DEA0015450886035',
    verifyUrl: 'https://www.datacamp.com/certificate/DEA0015450886035',
    focus: 'ETL, SQL & Data Pipelines',
  },
  {
    title: 'Associate Data Analyst',
    issuer: 'DataCamp',
    issued: 'Jul 30, 2026',
    credentialId: 'DAA0013273151081',
    verifyUrl: 'https://www.datacamp.com/certificate/DAA0013273151081',
    focus: 'SQL, EDA & Reporting',
  },
  {
    title: 'AI Engineer for Data Scientists Associate',
    issuer: 'DataCamp',
    issued: 'Jul 29, 2026',
    credentialId: 'AEDS0013008245394',
    verifyUrl: 'https://www.datacamp.com/certificate/AEDS0013008245394',
    focus: 'Applied LLMs & Evaluation',
  },
  {
    title: 'AI Engineer for Developers Associate',
    issuer: 'DataCamp',
    issued: 'Jul 28, 2026',
    credentialId: 'AIEDA0011374227391',
    verifyUrl: 'https://www.datacamp.com/certificate/AIEDA0011374227391',
    focus: 'LLM APIs & Production Apps',
  },
];

export const STACK_GROUPS = [
  {
    category: 'Agentic AI & Retrieval',
    code: '01',
    items: [
      'Gemini APIs',
      'Claude API',
      'RAG Systems',
      'FAISS',
      'Sentence Transformers',
      'Cross-Encoders',
      'Agentic Workflows',
      'Tool-Calling',
      'Prompt Engineering',
      'Model / RAG Eval',
    ],
  },
  {
    category: 'ML, RL & Computer Vision',
    code: '02',
    items: [
      'PyTorch',
      'TensorFlow',
      'Keras',
      'Gymnasium',
      'Stable-Baselines3',
      'PPO & DQN',
      'Optuna',
      'XGBoost',
      'LSTM & Transformers',
      'HuggingFace',
      'Explainable AI',
      'Scikit-learn',
    ],
  },
  {
    category: 'Backend, Data & Security',
    code: '03',
    items: [
      'Python',
      'TypeScript',
      'JavaScript',
      'FastAPI',
      'WebSockets',
      'REST APIs',
      'Apache Kafka',
      'PySpark Streaming',
      'PyArrow',
      'MongoDB',
      'PostgreSQL',
      'SQL',
      'Supabase',
      'AES-GCM · ML-KEM · ML-DSA',
    ],
  },
  {
    category: 'Product, Frontend & Infra',
    code: '04',
    items: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'VS Code Extension APIs',
      'Docker',
      'Kubernetes',
      'Git & GitHub',
      'Linux',
      'Vercel',
    ],
  },
];
