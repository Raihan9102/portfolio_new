# DESIGN.md - Muhammad Raihan Thaffan Hidayat Engineering Portfolio

## Design Read
Reading this as: Personal engineering portfolio for technical hiring managers, R&D leads, and engineering recruiters, in a Precision Technical Editorial style, dial `ENERGY 2 / RHYTHM 3 / MOTION 1`.

## Identity & Character
- **Owner:** Muhammad Raihan Thaffan Hidayat (S1 Telecommunications Engineering, Telkom University).
- **Positioning:** Systems-oriented engineer bridging Edge AI / Computer Vision (YOLOv8n, PyTorch, Wav2Vec 2.0), Embedded IoT (ESP32, Raspberry Pi 5), Full-Stack Web (React, Next.js), and DevOps Infrastructure (Docker, Kubernetes, Terraform, Jenkins CI/CD).
- **Personality:** Crisp, architectural, evidence-led, calm authority. Reads like a well-typeset engineering dossier and technical case-study sheet rather than a SaaS marketing template.
- **Identity Motif:** Numbered technical index markers (`01` through `06`) paired with a fine horizontal rule (`1px` slate divider) and monospace engineering telemetry tags (`90.23% accuracy`, `146 ms inference`, `5-Fold CV`, `CI/CD Production`).

## Liveliness Dials
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 1`
- **ENERGY 2 (Balanced):** Strong typographic hierarchy, crisp portrait framing, and clear engineering metrics without neon glow orbs or agency gimmicks.
- **RHYTHM 3 (Varied Compositions):** Every section uses a distinct layout tailored to its content:
  1. **Hero:** Asymmetric 7/5 split with portrait dossier frame and inline factual summary ledger.
  2. **About (`01`):** Two-column editorial narrative paired with an academic & engineering practice specification sheet, followed by a clean 4-column competency matrix without card bloat.
  3. **Experience (`02`):** Interactive Work / Lab & Organization switcher with structured two-column timeline rows (date/role rail on the left, concrete engineering outcomes on the right).
  4. **Projects (`03`):** Featured flagship horizontal case-study showcase for primary engineering systems (Capstone Edge AI, IEEE Speech AI, MyPundi Full-Stack DevOps) paired with a compact 3-column grid for supporting projects.
  5. **Skills (`04`):** Interactive click/tap/keyboard-accessible technical matrix where clicking or focusing any skill reveals its applied engineering context inline and via accessible popover.
  6. **Certifications (`05`):** Featured 2-column highlight for intensive credentials (32-Hour IDN DevOps & DeepLearning.AI) above a compact ledger table/list for foundational Dicoding certificates.
  7. **Contact (`06`):** Split direct-dispatch panel with verified communication channels and a high-contrast accessible inquiry form.
- **MOTION 1 (Calm & Functional):** Crisp `:hover`, `:active`, and `:focus-visible` states, smooth tab/modal state transitions, and zero endless pulsing loops or scroll-jacking. Fully respects `prefers-reduced-motion: reduce`.

## Color System (2 Core Neutrals + 1 Deliberate Cobalt Accent, Light & Dark Themes)
- **Why Cobalt Blue (`#1d4ed8` light / `#60a5fa` dark):** Signals telecommunications, hardware/cloud engineering trust, and high-contrast legibility against slate paper/ink surfaces (R-01, R-29, R-31).
- **Light Theme (Default Formal Dossier):**
  - Canvas: `#f8fafc` (`slate-50`) and `#ffffff`
  - Primary Ink: `#0f172a` (`slate-900`, 17.85:1 on white)
  - Body Ink: `#334155` (`slate-700`, 10.35:1 on white)
  - Secondary / Muted Ink: `#475569` (`slate-600`, 7.58:1 on white, 6.92:1 on `slate-100`)
  - Primary Accent: `#1d4ed8` (`blue-700`, 6.70:1 on white; white text on `#1d4ed8` is 6.70:1)
  - Availability Indicator (Static real status): `#065f46` (`emerald-800`) on `#ecfdf5` (`emerald-50`, 7.29:1)
- **Dark Theme (Toggleable Engineering Console):**
  - Canvas: `#0b1120` and `#111827` (`gray-900`)
  - Primary Ink: `#f8fafc` (`slate-50`, 16.96:1 on `#111827`)
  - Body Ink: `#e2e8f0` (`slate-200`, 14.39:1)
  - Secondary / Muted Ink: `#cbd5e1` (`slate-300`, 11.95:1) and `#94a3b8` (`slate-400`, 6.92:1)
  - Primary Accent: `#60a5fa` (`blue-400`, 6.98:1 on `#111827`) and `#2563eb` (`blue-600` button surface with white text, 5.17:1)
- **Interactive Control Boundaries:** Form inputs and standalone buttons use `border-slate-500` (`#64748b`), meeting WCAG 1.4.11 non-text contrast (>= 3.7:1 in both themes).

## Typography (One-Line Reasons per R-06 & R-31)
- **Primary Sans (`Plus Jakarta Sans`):** Geometric humanist sans-serif designed with Indonesian roots and sharp technical legibility across body copy and dense multi-line project titles.
- **Technical Mono (`JetBrains Mono`):** Reserved strictly for section index numbers (`01`–`06`), dates, metrics (`90.23%`, `146 ms`), and technology stack identifiers, never for form labels or prose.

## Decision Log (R-31 One-Line Justifications)
- **Palette:** Slate neutrals with single Cobalt Blue accent keep focus on engineering evidence while passing WCAG AA in both light and dark modes.
- **Layout:** Asymmetric flagship project cards and varied section compositions reflect real hierarchy between a 6-month Edge AI thesis/production K8s app and short introductory courses.
- **Typography:** Plus Jakarta Sans pairs readable long-form research descriptions with JetBrains Mono strictly on technical metadata and stack tags.
- **Spacing:** Tighter mobile register (`py-14`) scaling to spacious desktop editorial rhythm (`py-24`) prevents empty scrolling on phones while giving dense technical specs room to breathe on wide monitors.
- **Cards vs. Ledgers:** Cards are used only where distinct media or interactive boundaries exist (projects, experience items); foundational certifications and about metadata use structured ledgers/dividers instead of copy-paste card boxes.
- **Icons:** Minimal inline geometric SVGs (`aria-hidden="true"`) are used only where directional or functional affordance helps (download CV, external link, theme toggle, close dialog), replacing all decorative emojis.
