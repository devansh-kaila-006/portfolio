import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import type { ArchitectureId } from '../types';

interface DiagramProps {
  id: ArchitectureId;
  compact?: boolean;
  interactive?: boolean;
}

interface NodeDef {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  tone?: 'default' | 'accent' | 'emerald' | 'subtle';
  role: string;
  detail: string;
  metric?: string;
}

interface EdgeDef {
  from: string;
  to: string;
  d: string;
  flow?: boolean;
  tone?: 'default' | 'accent' | 'emerald';
}

interface DiagramSpec {
  width: number;
  height: number;
  defaultNodeId: string;
  nodes: NodeDef[];
  edges: EdgeDef[];
}

const DIAGRAMS: Record<ArchitectureId, DiagramSpec> = {
  'agentic-ide': {
    width: 640,
    height: 170,
    defaultNodeId: 'rag',
    nodes: [
      {
        id: 'ws',
        x: 14,
        y: 24,
        w: 120,
        h: 48,
        label: 'Workspace',
        sub: 'Files + Active Tab',
        role: 'Context Capture',
        detail:
          'Automatically detects the active editor tab and injects full file context into the prompt window without manual copy-paste.',
      },
      {
        id: 'term',
        x: 14,
        y: 98,
        w: 120,
        h: 48,
        label: 'Terminal / Git',
        sub: 'Errors & Diffs',
        tone: 'subtle',
        role: 'Signals & Hooks',
        detail:
          'Turns Error, Exception, and Traceback terminal lines into clickable debug triggers and reads staged diffs for one-click commit messages.',
      },
      {
        id: 'rag',
        x: 182,
        y: 24,
        w: 132,
        h: 48,
        label: 'Local RAG Index',
        sub: '.agentic/index.json',
        tone: 'accent',
        role: 'Vector Retrieval',
        detail:
          'Parses workspace code into Gemini embeddings stored locally in .agentic/index.json, silently re-indexing every 15 minutes with zero UI lag.',
        metric: '15 min silent refresh',
      },
      {
        id: 'lens',
        x: 182,
        y: 92,
        w: 132,
        h: 58,
        label: 'Code Lenses',
        sub: 'Explain · Refactor\nWrite Tests',
        role: 'Inline Triggers',
        detail:
          'Injects inline Code Lens buttons above functions and classes across JS, TS, Python, Ruby, Java, and C++ for instant explain, refactor, and unit-test generation.',
      },
      {
        id: 'sdk',
        x: 362,
        y: 56,
        w: 118,
        h: 58,
        label: 'Gemini SDK',
        sub: 'Streamed LLM',
        tone: 'accent',
        role: 'Orchestration',
        detail:
          'Google Generative AI SDK streams tokens character-by-character directly into the Webview, eliminating blocking REST spinners.',
        metric: '>80% lower perceived wait',
      },
      {
        id: 'chat',
        x: 522,
        y: 24,
        w: 104,
        h: 48,
        label: 'Chat Webview',
        sub: '>80% lower wait',
        tone: 'emerald',
        role: 'Streaming UI',
        detail:
          'Renders real-time streamed answers, refactored diffs, and terminal traceback fixes directly inside the VS Code sidebar.',
      },
      {
        id: 'fs',
        x: 522,
        y: 98,
        w: 104,
        h: 48,
        label: 'Scaffold FS',
        sub: 'Write files/tests',
        tone: 'emerald',
        role: 'Action Layer',
        detail:
          'Creates raw component files and companion unit-test files directly in the developer workspace from natural-language prompts.',
      },
    ],
    edges: [
      { from: 'ws', to: 'rag', d: 'M 134 48 L 182 48', flow: true, tone: 'accent' },
      { from: 'term', to: 'lens', d: 'M 134 122 L 182 122', flow: true },
      { from: 'rag', to: 'sdk', d: 'M 314 48 L 362 76', flow: true, tone: 'accent' },
      { from: 'lens', to: 'sdk', d: 'M 314 122 L 362 94', flow: true },
      { from: 'sdk', to: 'chat', d: 'M 480 76 L 522 48', flow: true, tone: 'emerald' },
      { from: 'sdk', to: 'fs', d: 'M 480 94 L 522 122', flow: true, tone: 'emerald' },
    ],
  },
  'standup-autobot': {
    width: 640,
    height: 164,
    defaultNodeId: 'store',
    nodes: [
      {
        id: 'edits',
        x: 14,
        y: 18,
        w: 116,
        h: 38,
        label: 'Editor Edits',
        sub: 'File telemetry',
        role: 'Activity Source',
        detail: 'Captures active file focus and editing duration locally inside VS Code.',
      },
      {
        id: 'git',
        x: 14,
        y: 64,
        w: 116,
        h: 38,
        label: 'Git Commits',
        sub: 'Branch history',
        role: 'Activity Source',
        detail: 'Reads local git commit messages and branch context across configurable lookback windows.',
      },
      {
        id: 'term',
        x: 14,
        y: 110,
        w: 116,
        h: 38,
        label: 'Terminal Cmds',
        sub: 'Shell events',
        role: 'Activity Source',
        detail: 'Tracks command execution context to enrich daily standup bullet points.',
      },
      {
        id: 'store',
        x: 178,
        y: 46,
        w: 132,
        h: 72,
        label: 'Local Store',
        sub: '100% On-Device\nZero transmission',
        tone: 'emerald',
        role: 'Privacy Boundary',
        detail:
          'All tracked activity stays exclusively on disk with zero external telemetry servers. Includes built-in Data Audit and Preview Raw Data views before summarization.',
        metric: 'Zero external tracking',
      },
      {
        id: 'llm',
        x: 358,
        y: 52,
        w: 120,
        h: 60,
        label: 'Gemini Flash',
        sub: 'Lookback window',
        tone: 'accent',
        role: 'Summarization Engine',
        detail:
          'Synthesizes structured daily standups and weekly digests on demand using Gemini Flash over user-selected lookback periods.',
      },
      {
        id: 'slack',
        x: 522,
        y: 26,
        w: 104,
        h: 46,
        label: 'Slack / Copy',
        sub: 'Daily standup',
        role: 'Export Target',
        detail: 'One-click Slack-ready and clipboard-formatted daily standup summaries.',
      },
      {
        id: 'pm',
        x: 522,
        y: 90,
        w: 104,
        h: 46,
        label: 'Notion · Jira',
        sub: 'Teams & Email',
        tone: 'subtle',
        role: 'Export Target',
        detail: 'Exports formatted reports and weekly digests directly for Notion, Jira, Microsoft Teams, and email workflows.',
      },
    ],
    edges: [
      { from: 'edits', to: 'store', d: 'M 130 37 L 178 68', flow: true },
      { from: 'git', to: 'store', d: 'M 130 83 L 178 83', flow: true },
      { from: 'term', to: 'store', d: 'M 130 129 L 178 96', flow: true },
      { from: 'store', to: 'llm', d: 'M 310 82 L 358 82', flow: true, tone: 'accent' },
      { from: 'llm', to: 'slack', d: 'M 478 72 L 522 49', flow: true, tone: 'emerald' },
      { from: 'llm', to: 'pm', d: 'M 478 92 L 522 113', flow: true },
    ],
  },
  'multimodal-rag': {
    width: 640,
    height: 184,
    defaultNodeId: 'rerank',
    nodes: [
      {
        id: 'pdf',
        x: 12,
        y: 14,
        w: 134,
        h: 42,
        label: 'PDF Textbooks',
        sub: '9,661 chunks',
        role: 'Theory Modality',
        detail:
          'Academic textbooks and lecture notes indexed into dense vector chunks for formal definitions, derivations, and mathematical depth.',
        metric: 'PDF F1: 0.943',
      },
      {
        id: 'video',
        x: 12,
        y: 66,
        w: 134,
        h: 52,
        label: 'Video (SRT 30s)',
        sub: '2,923 chunks\n5 Stanford/MIT',
        tone: 'accent',
        role: 'Temporal Modality',
        detail:
          'Custom SRT parser with ~30s semantic chunking across CS229, CS224n, CS231n, and MIT 6.S191 (main + alt), linking straight to YouTube timestamps.',
        metric: 'Video F1: 0.959',
      },
      {
        id: 'web',
        x: 12,
        y: 128,
        w: 134,
        h: 42,
        label: 'Web Primers',
        sub: '133 chunks',
        role: 'Current Modality',
        detail: 'Curated modern AI primer articles (Aman.ai) capturing concise up-to-date practical notes.',
        metric: 'Web F1: 1.000',
      },
      {
        id: 'faiss',
        x: 186,
        y: 48,
        w: 124,
        h: 88,
        label: '7 FAISS Indices',
        sub: '12,717 total\n+ Temporal graph',
        tone: 'accent',
        role: 'Unified Vector Store',
        detail:
          'Seven modality-segregated FAISS indices combined with a temporal dependency graph preserving 100% ordering accuracy across sequential video explanations (0.92 flow quality).',
        metric: '12,717 chunks',
      },
      {
        id: 'rerank',
        x: 350,
        y: 54,
        w: 130,
        h: 76,
        label: 'Cross-Encoder',
        sub: 'Modality router\n97% accuracy',
        tone: 'emerald',
        role: 'Adaptive Router',
        detail:
          'ms-marco cross-encoder reranking plus query-complexity routing automatically chooses video (practical), PDF (theory), or web (current) without guessing.',
        metric: '97% routing acc.',
      },
      {
        id: 'llm',
        x: 520,
        y: 58,
        w: 108,
        h: 68,
        label: 'Grounded LLM',
        sub: '0.83/1.0 score\n100% pass (72q)',
        tone: 'emerald',
        role: 'Evaluated Output',
        detail:
          'Synthesizes cited, grounded responses passing 72/72 queries in the formal evaluation suite with ~12s average latency.',
        metric: '0.83 / 1.0 quality',
      },
    ],
    edges: [
      { from: 'pdf', to: 'faiss', d: 'M 146 35 L 186 74', flow: true },
      { from: 'video', to: 'faiss', d: 'M 146 92 L 186 92', flow: true, tone: 'accent' },
      { from: 'web', to: 'faiss', d: 'M 146 149 L 186 110', flow: true },
      { from: 'faiss', to: 'rerank', d: 'M 310 92 L 350 92', flow: true, tone: 'accent' },
      { from: 'rerank', to: 'llm', d: 'M 480 92 L 520 92', flow: true, tone: 'emerald' },
    ],
  },
  'event-detector': {
    width: 640,
    height: 150,
    defaultNodeId: 'spark',
    nodes: [
      {
        id: 'prod',
        x: 10,
        y: 46,
        w: 96,
        h: 58,
        label: 'Producers',
        sub: '10k events/s',
        role: 'Ingestion Stage',
        detail:
          'Simulates multi-source high-throughput streams (News APIs, GDACS hazards, financial tickers, Wikipedia edits) validated by a custom benchmarking suite.',
        metric: '10,000 events/sec',
      },
      {
        id: 'kafka',
        x: 132,
        y: 46,
        w: 96,
        h: 58,
        label: 'Apache Kafka',
        sub: 'Event bus',
        tone: 'accent',
        role: 'Decoupled Buffer',
        detail: 'Absorbs bursty ingestion volume and decouples downstream NLP enrichment consumers from producer spikes.',
      },
      {
        id: 'spark',
        x: 254,
        y: 38,
        w: 118,
        h: 74,
        label: 'PySpark Stream',
        sub: 'DistilBERT NER\nSentiment + Alert',
        tone: 'accent',
        role: 'Live Enrichment',
        detail:
          'PySpark Structured Streaming executes DistilBERT named-entity recognition, sentiment scoring, and anomaly detection inline before storage.',
      },
      {
        id: 'mongo',
        x: 398,
        y: 46,
        w: 102,
        h: 58,
        label: 'MongoDB RS',
        sub: 'Change Streams',
        role: 'Reactive Storage',
        detail:
          'MongoDB Replica Set stores enriched events and meta-alerts, emitting instant Change Streams notifications on writes (with polling fallback).',
      },
      {
        id: 'ws',
        x: 526,
        y: 20,
        w: 104,
        h: 48,
        label: 'FastAPI WS',
        sub: 'Live fan-out',
        tone: 'emerald',
        role: 'Streaming API',
        detail: 'Maintains persistent WebSocket connections pushing enriched database inserts straight to connected dashboards.',
      },
      {
        id: 'ui',
        x: 526,
        y: 82,
        w: 104,
        h: 48,
        label: 'Vite Console',
        sub: 'sub-50ms e2e',
        tone: 'emerald',
        role: 'Command Center',
        detail:
          'Dark-mode live UI combining Chart.js velocity/sentiment graphs, vis.js force-directed entity correlation networks, and Leaflet.js geo-maps.',
        metric: '<50ms event→UI',
      },
    ],
    edges: [
      { from: 'prod', to: 'kafka', d: 'M 106 75 L 132 75', flow: true },
      { from: 'kafka', to: 'spark', d: 'M 228 75 L 254 75', flow: true, tone: 'accent' },
      { from: 'spark', to: 'mongo', d: 'M 372 75 L 398 75', flow: true, tone: 'accent' },
      { from: 'mongo', to: 'ws', d: 'M 500 66 L 526 44', flow: true, tone: 'emerald' },
      { from: 'ws', to: 'ui', d: 'M 578 68 L 578 82', flow: true, tone: 'emerald' },
    ],
  },
  'predictive-rl-k8s': {
    width: 640,
    height: 174,
    defaultNodeId: 'shield',
    nodes: [
      {
        id: 'stream',
        x: 12,
        y: 56,
        w: 112,
        h: 62,
        label: 'PyArrow Stream',
        sub: 'Alibaba traces\n4.6× · 84% RAM↓',
        tone: 'emerald',
        role: 'Stage 1 · Ingestion',
        detail:
          'O(1) rolling deque buffer fed by PyArrow Parquet batch streaming over Alibaba OSDI ’26 cluster traces (50k-pod bench: 12.30s vs 56.84s Pandas, 1.04 MB vs 6.71 MB).',
        metric: '4,064 rows/sec',
      },
      {
        id: 'lstm',
        x: 158,
        y: 16,
        w: 120,
        h: 40,
        label: 'LSTM / Transf.',
        sub: 'Workload oracle',
        tone: 'accent',
        role: 'Stage 2 · Forecast',
        detail:
          'Optuna-tuned 3-layer LSTM and Time-Series Transformer forecasting normalized CPU and memory burst arrivals before thresholds trip.',
      },
      {
        id: 'xgb',
        x: 158,
        y: 67,
        w: 120,
        h: 40,
        label: 'XGBoost',
        sub: 'Latency oracle',
        tone: 'accent',
        role: 'Stage 2 · Forecast',
        detail:
          'Gradient-boosted oracle predicting long-tail scheduling delays from queue depth and heterogeneous cluster capacity.',
      },
      {
        id: 'dnn',
        x: 158,
        y: 118,
        w: 120,
        h: 40,
        label: 'PyTorch DNN',
        sub: 'Power oracle',
        tone: 'accent',
        role: 'Stage 2 · Forecast',
        detail:
          'Deep neural network estimating instantaneous wattage draw via TDP modeling, supporting carbon-aware scheduling (180–650 gCO₂/kWh).',
      },
      {
        id: 'ppo',
        x: 318,
        y: 52,
        w: 106,
        h: 70,
        label: '7D Fusion',
        sub: 'PPO Policy\n[ΔCPU, ΔGPU]',
        role: 'Stages 3–10 · Control',
        detail:
          'Concatenates observed cluster telemetry with all three oracle forecasts into a 7D state vector driving hierarchical PPO scaling across CPU and GPU pools.',
        metric: '-32.8% SLA breaches',
      },
      {
        id: 'shield',
        x: 454,
        y: 52,
        w: 88,
        h: 70,
        label: 'Safe Shield',
        sub: '1,158 → 0\nbreaches',
        tone: 'emerald',
        role: 'Stage 9 · Safety Gate',
        detail:
          'Intercepts unsafe scale-down commands during predicted surge windows, eliminating SLA delay breaches from 1,158 down to exactly 0 (100% compliance).',
        metric: '0 breaches',
      },
      {
        id: 'k8s',
        x: 562,
        y: 56,
        w: 68,
        h: 62,
        label: 'K8s',
        sub: 'CPU/GPU\nPools',
        role: 'Target Cluster',
        detail: 'Decoupled heterogeneous CPU-optimized and GPU-accelerated node pools inside the custom Gymnasium MDP environment.',
      },
    ],
    edges: [
      { from: 'stream', to: 'lstm', d: 'M 124 75 L 158 36', flow: true },
      { from: 'stream', to: 'xgb', d: 'M 124 87 L 158 87', flow: true },
      { from: 'stream', to: 'dnn', d: 'M 124 99 L 158 138', flow: true },
      { from: 'lstm', to: 'ppo', d: 'M 278 36 L 318 72', flow: true, tone: 'accent' },
      { from: 'xgb', to: 'ppo', d: 'M 278 87 L 318 87', flow: true, tone: 'accent' },
      { from: 'dnn', to: 'ppo', d: 'M 278 138 L 318 102', flow: true, tone: 'accent' },
      { from: 'ppo', to: 'shield', d: 'M 424 87 L 454 87', flow: true, tone: 'emerald' },
      { from: 'shield', to: 'k8s', d: 'M 542 87 L 562 87', flow: true, tone: 'emerald' },
    ],
  },
  'adaframe-rl': {
    width: 640,
    height: 168,
    defaultNodeId: 'worker',
    nodes: [
      {
        id: 'feeds',
        x: 12,
        y: 52,
        w: 108,
        h: 64,
        label: 'K = 8 Feeds',
        sub: 'UCF-101\nT = 64 frames',
        role: 'Multi-Stream Input',
        detail: 'Evaluated on official UCF-101 test01 splits (5-class N=195 and 10-class N=385) simulating 8 concurrent 64-frame CCTV streams on CPU.',
      },
      {
        id: 'mgr',
        x: 152,
        y: 20,
        w: 124,
        h: 52,
        label: 'ManagerPolicy',
        sub: 'REINFORCE budget',
        tone: 'accent',
        role: 'High-Level H-RL',
        detail:
          'Uses stride-4 temporal motion entropy to allocate discrete frame budgets (1..20 frames) dynamically across active streams.',
      },
      {
        id: 'glimpse',
        x: 152,
        y: 96,
        w: 124,
        h: 52,
        label: 'Glimpse Crop',
        sub: '112×112 (75%↓)',
        tone: 'emerald',
        role: 'Spatial Attention',
        detail:
          'Differentiable F.grid_sample crops 224×224 frames down to 112×112 patches across {Full, TL, TR, BL, BR, Center} — cutting pixels per pass by 75%.',
        metric: '75% fewer pixels',
      },
      {
        id: 'backbone',
        x: 318,
        y: 50,
        w: 126,
        h: 68,
        label: 'MobileNetV2',
        sub: '+ GRU Memory h_t',
        tone: 'accent',
        role: 'Visual-Temporal Core',
        detail:
          'Lightweight MobileNetV2 spatial extractor paired with a 256-dim GRU maintaining sequence context across irregular skipped frame strides.',
      },
      {
        id: 'worker',
        x: 486,
        y: 22,
        w: 140,
        h: 52,
        label: 'Worker DQN',
        sub: 'Hop {1,2,4,8} × 6',
        tone: 'emerald',
        role: 'Low-Level 24-Action Policy',
        detail:
          'Jointly picks the next temporal jump stride {1, 2, 4, 8} and next spatial glimpse region—naturally settling on trimodal {2, 4, 8} skipping while rejecting hop=1.',
        metric: '2.63 / 64 frames',
      },
      {
        id: 'out',
        x: 486,
        y: 94,
        w: 140,
        h: 52,
        label: 'Action Output',
        sub: '83.08% · 98.97%↓',
        role: 'Classification Head',
        detail:
          'Phase 1 matches exhaustive 86.15% accuracy (6.91× speedup). Phase 2 Full H-RL keeps 83.08% accuracy with 98.97% compounded pixel-FLOP savings.',
        metric: '97.31× theoretical',
      },
    ],
    edges: [
      { from: 'feeds', to: 'mgr', d: 'M 120 72 L 152 46', flow: true, tone: 'accent' },
      { from: 'feeds', to: 'glimpse', d: 'M 120 96 L 152 122', flow: true, tone: 'emerald' },
      { from: 'mgr', to: 'glimpse', d: 'M 214 72 L 214 96', flow: true, tone: 'accent' },
      { from: 'glimpse', to: 'backbone', d: 'M 276 122 L 318 94', flow: true, tone: 'emerald' },
      { from: 'backbone', to: 'worker', d: 'M 444 74 L 486 48', flow: true, tone: 'emerald' },
      { from: 'backbone', to: 'out', d: 'M 444 96 L 486 120', flow: true },
    ],
  },
  'liver-histopathology': {
    width: 640,
    height: 152,
    defaultNodeId: 'cnn',
    nodes: [
      {
        id: 'slides',
        x: 12,
        y: 46,
        w: 108,
        h: 60,
        label: 'Biopsy Slides',
        sub: 'Augmentation +\nBalance',
        role: 'Preprocessing',
        detail: 'Class-imbalance handling and systematic augmentation regimes protecting recall on rare liver histopathology classes.',
      },
      {
        id: 'ae',
        x: 150,
        y: 46,
        w: 118,
        h: 60,
        label: 'Fusion AE',
        sub: 'Feature compress',
        tone: 'accent',
        role: 'Representation Fusion',
        detail: 'Fusion-based autoencoders distill discriminative tissue representations ahead of progressive deep classification.',
      },
      {
        id: 'cnn',
        x: 298,
        y: 40,
        w: 124,
        h: 72,
        label: 'Attention CNN',
        sub: 'Spatial Attention\nBlock',
        tone: 'accent',
        role: 'Core Innovation',
        detail:
          'Custom Spatial Attention module integrated into CNN layers and systematically benchmarked against pre-trained baselines across ablations.',
        metric: 'IEEE ICSSAS 2026',
      },
      {
        id: 'cls',
        x: 454,
        y: 18,
        w: 172,
        h: 50,
        label: 'Multiclass Output',
        sub: '96.5% Accuracy · IEEE',
        tone: 'emerald',
        role: 'Diagnostic Classification',
        detail: 'Published on IEEE Xplore (Doc ID 11559418, DOI 10.1109/ICSSAS68835.2026.11559418) reporting 96.5% multiclass accuracy.',
        metric: '96.5% accuracy',
      },
      {
        id: 'xai',
        x: 454,
        y: 84,
        w: 172,
        h: 50,
        label: 'Attention Maps',
        sub: 'Pathologist auditability',
        tone: 'emerald',
        role: 'Clinical Explainability',
        detail: 'Generates visual attention heatmaps overlaid on biopsy imagery so pathologists can inspect and verify model predictions.',
      },
    ],
    edges: [
      { from: 'slides', to: 'ae', d: 'M 120 76 L 150 76', flow: true },
      { from: 'ae', to: 'cnn', d: 'M 268 76 L 298 76', flow: true, tone: 'accent' },
      { from: 'cnn', to: 'cls', d: 'M 422 64 L 454 43', flow: true, tone: 'emerald' },
      { from: 'cnn', to: 'xai', d: 'M 422 88 L 454 109', flow: true, tone: 'emerald' },
    ],
  },
  aegistransfer: {
    width: 640,
    height: 164,
    defaultNodeId: 'ids',
    nodes: [
      {
        id: 'client',
        x: 10,
        y: 52,
        w: 104,
        h: 60,
        label: 'Client Upload',
        sub: 'JWT + 5 req/min',
        role: 'API Hardening',
        detail: 'FastAPI gateway protected with OAuth2/JWT + bcrypt auth, CORS restrictions, 5 req/min rate limiting, Pydantic schema validation, and a 100MB upload cap.',
      },
      {
        id: 'ids',
        x: 140,
        y: 44,
        w: 126,
        h: 76,
        label: 'Hardened IDS',
        sub: 'IDS2025 RF Gate\n17→94% robust',
        tone: 'emerald',
        role: 'Pre-Emptive AI Gate',
        detail:
          'Random Forest trained on IDS2025 (benchmarked vs XGBoost & LightGBM via 5-fold CV) drops malicious flows before crypto compute. Adversarial training lifts noise robustness 17% → 94%.',
        metric: '+77 pts robustness',
      },
      {
        id: 'aes',
        x: 296,
        y: 20,
        w: 132,
        h: 54,
        label: 'AES-256-GCM',
        sub: '+ SHA-256 check',
        tone: 'accent',
        role: 'Symmetric Layer',
        detail: 'Authenticated symmetric file encryption paired with dedicated end-to-end SHA-256 integrity verification alongside GCM tags.',
      },
      {
        id: 'pqc',
        x: 296,
        y: 92,
        w: 132,
        h: 54,
        label: 'ML-KEM-512',
        sub: '+ ML-DSA-44 sign',
        tone: 'accent',
        role: 'Post-Quantum Layer',
        detail: 'Hybrid quantum-resistant key encapsulation (ML-KEM-512 / Kyber) and digital signatures (ML-DSA-44 / Dilithium).',
        metric: 'NIST PQC Ready',
      },
      {
        id: 'vault',
        x: 462,
        y: 48,
        w: 164,
        h: 68,
        label: 'Vault + Audit DB',
        sub: 'PBKDF2 wrapped keys\nSQLAlchemy log',
        tone: 'subtle',
        role: 'Persistence & Auditing',
        detail: 'Keys wrapped at rest via PBKDF2 + AES-GCM; every transfer attempt and IDS decision is logged to SQLite (audit_log.db) via SQLAlchemy ORM.',
      },
    ],
    edges: [
      { from: 'client', to: 'ids', d: 'M 114 82 L 140 82', flow: true },
      { from: 'ids', to: 'aes', d: 'M 266 70 L 296 47', flow: true, tone: 'accent' },
      { from: 'ids', to: 'pqc', d: 'M 266 94 L 296 119', flow: true, tone: 'accent' },
      { from: 'aes', to: 'vault', d: 'M 428 47 L 462 72', flow: true, tone: 'emerald' },
      { from: 'pqc', to: 'vault', d: 'M 428 119 L 462 92', flow: true, tone: 'emerald' },
    ],
  },
};

const NODE_STYLES = {
  default: {
    fill: 'var(--th-svg-node-bg)',
    stroke: 'var(--th-svg-node-stroke)',
    title: 'var(--th-svg-title)',
    sub: 'var(--th-svg-sub)',
  },
  subtle: {
    fill: 'var(--th-svg-node-subtle)',
    stroke: 'var(--th-svg-node-stroke-subtle)',
    title: 'var(--th-svg-title)',
    sub: 'var(--th-svg-sub)',
  },
  accent: {
    fill: 'var(--th-svg-accent-fill)',
    stroke: 'var(--th-svg-accent-stroke)',
    title: 'var(--th-svg-accent-title)',
    sub: 'var(--th-svg-accent-sub)',
  },
  emerald: {
    fill: 'var(--th-svg-signal-fill)',
    stroke: 'var(--th-svg-signal-stroke)',
    title: 'var(--th-svg-signal-title)',
    sub: 'var(--th-svg-signal-sub)',
  },
};

const EDGE_COLORS = {
  default: 'var(--th-svg-edge)',
  accent: 'var(--th-accent)',
  emerald: 'var(--th-signal)',
};

export function ArchitectureDiagram({ id, compact = false, interactive = false }: DiagramProps) {
  const spec = DIAGRAMS[id];
  const [selectedId, setSelectedId] = useState<string>(spec.defaultNodeId);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedId(DIAGRAMS[id].defaultNodeId);
    setHoveredId(null);
  }, [id]);

  const activeId = interactive ? (hoveredId ?? selectedId) : null;
  const activeNode = interactive
    ? spec.nodes.find((n) => n.id === activeId) ?? spec.nodes[0]
    : null;
  const markerSuffix = `${id}-${compact ? 'sm' : interactive ? 'int' : 'lg'}`;

  return (
    <div>
      <svg
        viewBox={`0 0 ${spec.width} ${spec.height}`}
        className="w-full h-auto block select-none"
        role="img"
        aria-label={`Architecture diagram for ${id}`}
      >
        <defs>
          <marker
            id={`arrow-default-${markerSuffix}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--th-svg-edge)" />
          </marker>
          <marker
            id={`arrow-accent-${markerSuffix}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--th-accent)" />
          </marker>
          <marker
            id={`arrow-emerald-${markerSuffix}`}
            viewBox="0 0 8 8"
            refX="6.5"
            refY="4"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 7 4 L 0 7 z" fill="var(--th-signal)" />
          </marker>
        </defs>

        {/* Connector edges */}
        {spec.edges.map((edge, idx) => {
          const tone = edge.tone ?? 'default';
          const isConnected =
            interactive && activeId ? edge.from === activeId || edge.to === activeId : true;
          return (
            <g
              key={idx}
              style={{
                opacity: interactive ? (isConnected ? 1 : 0.22) : 1,
                transition: 'opacity 180ms ease',
              }}
            >
              <path
                d={edge.d}
                fill="none"
                stroke={EDGE_COLORS[tone]}
                strokeWidth={compact ? 1.25 : isConnected && interactive ? 1.85 : 1.5}
                strokeOpacity={isConnected && interactive ? 0.55 : 0.35}
              />
              {edge.flow && (
                <path
                  d={edge.d}
                  fill="none"
                  stroke={EDGE_COLORS[tone]}
                  strokeWidth={compact ? 1.25 : isConnected && interactive ? 1.85 : 1.5}
                  className={isConnected && interactive ? 'svg-flow-fast' : 'svg-flow'}
                  markerEnd={`url(#arrow-${tone}-${markerSuffix})`}
                />
              )}
            </g>
          );
        })}

        {/* Nodes */}
        {spec.nodes.map((node) => {
          const style = NODE_STYLES[node.tone ?? 'default'];
          const subLines = node.sub ? node.sub.split('\n') : [];
          const hasTwoSubs = subLines.length > 1;
          const cx = node.x + node.w / 2;
          const cy = node.y + node.h / 2;
          const isSelected = interactive && node.id === activeId;
          const isAdjacent =
            interactive &&
            activeId &&
            (node.id === activeId ||
              spec.edges.some(
                (e) =>
                  (e.from === activeId && e.to === node.id) ||
                  (e.to === activeId && e.from === node.id)
              ));

          return (
            <g
              key={node.id}
              onClick={interactive ? () => setSelectedId(node.id) : undefined}
              onMouseEnter={interactive ? () => setHoveredId(node.id) : undefined}
              onMouseLeave={interactive ? () => setHoveredId(null) : undefined}
              onKeyDown={
                interactive
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }
                  : undefined
              }
              tabIndex={interactive ? 0 : undefined}
              role={interactive ? 'button' : undefined}
              data-cursor={interactive ? 'NODE' : undefined}
              aria-label={interactive ? `Inspect ${node.label} component` : undefined}
              className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
              style={{
                opacity: interactive ? (isAdjacent ? 1 : 0.48) : 1,
                transition: 'opacity 180ms ease',
              }}
            >
              {isSelected && (
                <rect
                  x={node.x - 3}
                  y={node.y - 3}
                  width={node.w + 6}
                  height={node.h + 6}
                  rx={10.5}
                  fill="none"
                  stroke={node.tone === 'emerald' ? 'var(--th-signal-border)' : 'var(--th-accent-border)'}
                  strokeWidth={1.4}
                />
              )}
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx={8}
                fill={style.fill}
                stroke={isSelected ? (node.tone === 'emerald' ? 'var(--th-signal)' : 'var(--th-accent)') : style.stroke}
                strokeWidth={isSelected ? 1.5 : 1}
              />
              <text
                x={cx}
                y={subLines.length === 0 ? cy + 4 : hasTwoSubs ? cy - 11 : cy - 4}
                textAnchor="middle"
                fill={style.title}
                fontSize={compact ? 11.2 : 11.5}
                fontWeight="600"
                fontFamily="var(--font-sans)"
              >
                {node.label}
              </text>
              {subLines.map((line, lineIdx) => (
                <text
                  key={lineIdx}
                  x={cx}
                  y={(hasTwoSubs ? cy + 4 : cy + 12) + lineIdx * 12}
                  textAnchor="middle"
                  fill={style.sub}
                  fontSize={compact ? 9.1 : 9.4}
                  fontFamily="var(--font-mono)"
                  opacity={0.92}
                >
                  {line}
                </text>
              ))}
            </g>
          );
        })}
      </svg>

      {/* Interactive Node Inspector Panel */}
      {interactive && activeNode && (
        <div className="mt-4 pt-3.5 border-t border-line">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${id}-${activeNode.id}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
              className="rounded-theme-inner border border-line bg-surface-sunk p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="text-[13px] font-semibold text-fg">
                    {activeNode.label}
                  </span>
                  <span className="font-mono text-[10.5px] px-1.5 py-0.5 rounded bg-tint-sm border border-line text-fg-muted">
                    {activeNode.role}
                  </span>
                </div>
                {activeNode.metric && (
                  <span className="font-mono text-[11px] text-signal">
                    {activeNode.metric}
                  </span>
                )}
              </div>
              <p className="text-[12.5px] leading-relaxed text-fg-soft">
                {activeNode.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
