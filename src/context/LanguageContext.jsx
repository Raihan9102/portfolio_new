/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      skipToContent: "Skip to main content",
      home: "Home",
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      certificates: "Certifications",
      contact: "Contact",
      resume: "Download CV",
      menuOpen: "Menu",
      menuClose: "Close",
      roleTag: "Telecommunications & Systems",
      themeLight: "Switch to light mode",
      themeDark: "Switch to dark mode",
      langLabel: "Language",
    },
    hero: {
      status: "Available for full-time engineering roles",
      academic: "S1 Telecommunications Engineering · Telkom University",
      greeting: "Muhammad Raihan Thaffan Hidayat",
      headline:
        "Building Edge AI vision systems, embedded IoT hardware, and automated cloud infrastructure.",
      specialization:
        "DevOps & Kubernetes · Computer Vision · Embedded IoT · Full-Stack Web",
      bio1: "Telecommunications Engineering graduate from Telkom University focused on deploying reliable software and hardware from edge devices to cloud clusters.",
      bio2: "Hands-on engineering track record across industrial research at HUMIC Engineering, enterprise project monitoring at PT LEN Industri (Persero), and practicum instruction at MBC Laboratory.",
      viewProjects: "Inspect Engineering Work",
      downloadCV: "Download CV (PDF)",
      getInTouch: "Contact Raihan",
      portraitCaption: "S1 Telecommunications Engineering",
      stats: {
        internships: { label: "Industry Internships", sub: "PT LEN & HUMIC" },
        projects: {
          label: "Documented Systems",
          sub: "Edge AI · IoT · Web · PMO",
        },
        certs: {
          label: "Verified Credentials",
          sub: "IDN.ID · DeepLearning.AI · Dicoding",
        },
        focus: {
          label: "Core Domains",
          sub: "DevOps · Vision · IoT · Web",
        },
      },
    },
    about: {
      index: "01",
      title: "Engineering Background & Approach",
      subtitle:
        "Bridging physical sensor hardware, deep learning inference, and reproducible production deployment.",
      narrativeTitle: "How I Build & Ship",
      story1:
        "My background in Telecommunications Engineering trained me to think across the full signal chain: from microcontroller pins and camera frames on a Raspberry Pi 5 up to containerized web services running on Linux servers.",
      story2:
        "During my research internship at HUMIC Engineering, I trained multi-branch PyTorch audio models with Wav2Vec 2.0 and SHAP explainability on clinical speech datasets, co-authoring an IEEE paper. Earlier at PT LEN Industri (Persero), I built budget oversight dashboards and field reporting workflows for enterprise project teams.",
      story3:
        "Today I pair application engineering (React, Next.js, Flutter) with DevOps automation using Docker, Kubernetes (K3s), Terraform workspaces, Jenkins CI/CD, and SonarQube quality gates so every project runs reliably in production.",
      specTitle: "Academic & Practice Ledger",
      higherEdu: "Degree",
      eduInstitution: "Telkom University",
      eduDegree: "Bachelor of Engineering (S.T.), Telecommunications Engineering",
      eduPeriod: "2022 - 2026",
      eduDesc:
        "Coursework and capstone work in digital signal processing, embedded microcontrollers, computer networks, and edge machine learning.",
      locationLabel: "Base",
      locationVal: "Bekasi, West Java, Indonesia",
      practiceTitle: "Working Standards",
      practices: [
        {
          name: "Structured Execution",
          desc: "Clear milestone tracking from lab validation to deployment.",
        },
        {
          name: "Reproducible Code",
          desc: "Automated linting, unit coverage, and containerized builds.",
        },
        {
          name: "Fast Stack Adoption",
          desc: "Comfortable moving between C++ firmware, PyTorch, and K8s.",
        },
        {
          name: "Cross-Lab Collaboration",
          desc: "Experienced coordinating practicum assistants and engineering teams.",
        },
      ],
      pillarsTitle: "Technical Pillars",
      pillars: [
        {
          title: "Deep Learning & Computer Vision",
          description:
            "PyTorch architectures (CNN, BiLSTM-MHA), YOLOv8n object detection, ByteTrack multi-object tracking, Wav2Vec 2.0 audio fusion, and SHAP attributions.",
        },
        {
          title: "Embedded Systems & IoT",
          description:
            "ESP32 and Raspberry Pi 5 hardware integration with ultrasonic/tilt sensors, camera pipelines, C++ firmware, and real-time cloud telemetry.",
        },
        {
          title: "Full-Stack Web & Mobile",
          description:
            "Responsive web applications in Next.js, React, TypeScript, and Tailwind CSS alongside cross-platform Flutter mobile monitoring clients.",
        },
        {
          title: "DevOps & Data Systems",
          description:
            "Docker, Kubernetes (K3s), Terraform IaC, Jenkins CI/CD, SonarQube, Prometheus/Grafana monitoring, and Looker Studio budget analytics.",
        },
      ],
    },
    experience: {
      index: "02",
      title: "Work & Laboratory Experience",
      subtitle:
        "Industrial internships, clinical AI research, university laboratory teaching, and student organization roles.",
      tabWork: "Industry & Research",
      tabOrg: "Laboratory & Organizations",
      workList: [
        {
          role: "Deep Learning Engineer Intern",
          company: "HUMIC (Human Centric) Engineering",
          location: "Bandung",
          period: "Apr 2026 - Jul 2026",
          type: "Research Internship",
          highlights: [
            "Designed multi-branch 1D/2D CNN and BiLSTM-MHA architectures in PyTorch for speech-based depression detection on the DAIC-WOZ dataset (189 participants) using participant-level 5-fold stratified cross-validation.",
            "Fused self-supervised Wav2Vec 2.0 embeddings (768-dim) with Mel-spectrograms and 120-dim MFCCs inside a multi-modal feature head.",
            "Addressed 2.3:1 class imbalance using AdamW optimization, ReduceLROnPlateau scheduling, 0.4 dropout, and weighted cross-entropy loss.",
            "Built SHAP GradientExplainer pipelines on CNN fusion layers to inspect spectral-temporal audio attributions for clinical review.",
            'Co-authored an IEEE paper: "A Comparative Study of Audio Feature Representations and Fusion Methods Across Machine Learning and Deep Learning for Depression Detection".',
          ],
          tags: [
            "PyTorch",
            "Wav2Vec 2.0",
            "BiLSTM-MHA",
            "SHAP XAI",
            "Audio ML",
            "IEEE Paper",
          ],
        },
        {
          role: "Project Management Officer Intern",
          company: "PT LEN Industri (Persero)",
          location: "Bandung",
          period: "Jun 2025 - Sep 2025",
          type: "BUMN Internship",
          highlights: [
            "Built interactive Google Looker Studio dashboards to track project milestones and monitor budget absorption in real time.",
            "Automated field status collection and internal PMO workflows using AppSheet integrated with Looker reporting.",
            "Prepared structured progress and budget review documents for executive management meetings.",
          ],
          tags: [
            "Google Looker Studio",
            "AppSheet",
            "Budget Oversight",
            "PMO Reporting",
          ],
        },
      ],
      orgList: [
        {
          role: "Practicum Division Assistant",
          company: "MBC Laboratory",
          location: "Faculty of Electrical Engineering, Telkom University",
          period: "2025 - 2026",
          type: "Laboratory Assistantship",
          highlights: [
            "Taught hands-on network and computing practicum sessions directly to undergraduate students.",
            "Authored technical laboratory modules and step-by-step configuration guides used across practicum cohorts.",
            "Installed, verified, and maintained lab workstation software, cabling, and physical bench layouts.",
          ],
          tags: [
            "Practicum Instruction",
            "Technical Modules",
            "Lab Infrastructure",
          ],
        },
        {
          role: "Public Relations Division Member",
          company: "TELERIUM",
          location: "Faculty of Electrical Engineering, Telkom University",
          period: "2023 - 2024",
          type: "Faculty Organization",
          highlights: [
            "Served as the primary communication link coordinating schedules and technical needs across faculty laboratories.",
            "Aligned event organizers and lab assistants to prevent scheduling and equipment bottlenecks during faculty events.",
          ],
          tags: ["Cross-Lab Coordination", "Stakeholder Communication"],
        },
        {
          role: "Public Relations Division Member",
          company: "PERMISI",
          location: "Bekasi",
          period: "2022 - 2023",
          type: "Regional Student Association",
          highlights: [
            "Coordinated school partnerships and outreach schedules for the Bekasi high-school Education Roadshow.",
            "Delivered university program briefings and maintained communication with partner school counselors.",
          ],
          tags: ["Outreach Coordination", "School Partnerships", "Public Speaking"],
        },
      ],
    },
    projects: {
      index: "03",
      title: "Selected Engineering Projects",
      subtitle:
        "Flagship production deployments and research prototypes across Edge AI, embedded hardware, full-stack web, and enterprise analytics.",
      featuredLabel: "Primary Case Studies",
      archiveLabel: "Additional Engineering Work",
      emptyFilter: "No projects match the selected category.",
      resetFilter: "Show all projects",
      filters: {
        All: "All Work (6)",
        AI: "Computer Vision & AI",
        Web: "Full-Stack & DevOps",
        IoT: "Embedded IoT",
        Data: "Enterprise Data",
      },
      inspectBtn: "Inspect Case Study",
      modalOverview: "System Overview",
      modalHighlights: "Architecture & Engineering Outcomes",
      modalStack: "Technology Stack",
      modalClose: "Close",
      modalLiveDemo: "Open Live Application",
      modalVideo: "Watch System Demo (YouTube)",
      modalGitHub: "View Source Repository",
      list: [
        {
          id: 1,
          featured: true,
          metric: "90.23% accuracy · 146 ms edge inference",
          title:
            "Edge AI Human Monitoring & Counting System (YOLOv8n + ByteTrack)",
          subtitle:
            "Privacy-preserving occupancy system on Raspberry Pi 5 with Flutter live client",
          category: "Computer Vision & Edge AI",
          tagCategory: "AI",
          period: "Feb 2026 - Aug 2026",
          description:
            "Built an edge people-counting pipeline on a Raspberry Pi 5 using custom-trained YOLOv8n and ByteTrack without storing facial identities, paired with a Flutter monitoring app.",
          fullDescription:
            "Engineered an end-to-end edge AI human detection and occupancy counting system running locally on a Raspberry Pi 5 without personal identity recognition. Fine-tuned YOLOv8n on a 5,130-image dataset (81.41% mAP@0.5, 82.17% precision) and paired it with ByteTrack and bidirectional virtual line-crossing logic to eliminate double-counting. Streamed live counts asynchronously to Firebase Realtime Database and a custom Flutter mobile app (Detectra), reaching 90.23% end-to-end counting accuracy at 146 ms inference latency.",
          features: [
            "Fine-tuned YOLOv8n (FP16) + ByteTrack multi-object tracking running on Raspberry Pi 5.",
            "Bidirectional centroid virtual line-crossing logic to prevent occlusion double-counting.",
            "Privacy-first edge processing that discards raw video frames instead of storing faces.",
            "Asynchronous dual-path telemetry to Firebase Realtime Database and local Flask stream.",
            "Cross-platform Detectra Flutter mobile app for live room occupancy and device control.",
            "Validated at 90.23% overall counting accuracy with 146 ms real-time frame latency.",
          ],
          badge: "Capstone System",
        },
        {
          id: 6,
          featured: true,
          metric: "Next.js 16 · Jenkins CI/CD · SonarQube Gate",
          title: "MyPundi Personal Finance & Receipt OCR Platform",
          subtitle:
            "Production full-stack finance app with multi-account sync, Gemini OCR, and automated VPS pipeline",
          category: "Full-Stack Web & DevOps",
          tagCategory: "Web",
          period: "Sep 2026 - Present",
          description:
            "Engineered and deployed a production personal finance platform featuring multi-account balances, AI receipt OCR scanning, MFA security, and automated Jenkins + Docker CI/CD.",
          fullDescription:
            "Built and shipped MyPundi to production using Next.js 16 (App Router, standalone build), React 19, TypeScript, and Supabase PostgreSQL with Row Level Security. Supports multi-account tracking across Indonesian banks, e-wallets, and cash, monthly budget thresholds, server-side Gemini Vision receipt OCR extraction, and TOTP 2FA + PIN lock. Backed by Vitest + Playwright test suites, SonarQube static analysis, and automated Jenkins CI/CD deployment on an Ubuntu VPS.",
          features: [
            "Full-stack Next.js 16 App Router & TypeScript architecture with Supabase Row Level Security.",
            "Real-time balance synchronization across bank accounts (BCA, Mandiri), GoPay, and cash.",
            "Server-side Google Gemini Vision OCR scanner that extracts line items from shopping receipts.",
            "Automated Jenkins CI/CD pipeline with Vitest coverage, Playwright E2E, and SonarQube quality gate.",
            "Account protection with TOTP two-factor authentication, app PIN lock, and CSV ledger export.",
          ],
          badge: "Live Production",
        },
        {
          id: 2,
          featured: true,
          metric: "DAIC-WOZ (189 subjects) · IEEE Co-Author",
          title: "Multi-Modal Speech Depression Detection with SHAP XAI",
          subtitle:
            "HUMIC Engineering clinical audio deep learning research & IEEE paper",
          category: "Deep Learning Research",
          tagCategory: "AI",
          period: "Apr 2026 - Jul 2026",
          description:
            "Designed multi-branch CNN & BiLSTM-MHA PyTorch models fusing Wav2Vec 2.0, Mel-spectrograms, and MFCCs with SHAP attribution for clinical speech screening.",
          fullDescription:
            "Developed PyTorch deep learning pipelines (Multi-Branch 1D/2D CNN and BiLSTM-MHA) for speech-based depression screening on the clinical DAIC-WOZ corpus (189 participants) under strict participant-level 5-fold stratified cross-validation. Combined 768-dim Wav2Vec 2.0 embeddings with Mel-spectrograms and 120-dim MFCCs, mitigated 2.3:1 class imbalance via weighted cross-entropy and AdamW scheduling, and applied SHAP GradientExplainer to visualize spectral-temporal attributions. Co-authored the resulting IEEE research paper.",
          features: [
            "Multi-branch 1D/2D CNN and BiLSTM-MHA fusion models implemented in PyTorch.",
            "Combined Wav2Vec 2.0 (768-dim) embeddings with Mel-spectrogram and 120-dim MFCC features.",
            "Strict participant-level 5-fold stratified cross-validation preventing speaker leakage.",
            "Weighted cross-entropy loss, 0.4 dropout, and AdamW scheduling for 2.3:1 class imbalance.",
            "SHAP GradientExplainer attribution maps on fusion layers for clinical interpretability.",
          ],
          badge: "IEEE Research",
        },
        {
          id: 3,
          featured: false,
          metric: "ESP32 · Multi-Sensor · Blynk Cloud",
          title: "ESP32 Smart Navigation Aid for the Visually Impaired",
          subtitle: "Wearable ultrasonic obstacle & fall-monitoring embedded device",
          category: "Embedded IoT",
          tagCategory: "IoT",
          period: "Mar 2025 - Jun 2025",
          description:
            "Built an ESP32 assistive navigation prototype integrating ultrasonic proximity sensors, tilt fall detection, buzzer alerts, and Blynk.io caregiver telemetry.",
          fullDescription:
            "Designed and programmed an embedded navigation aid on an ESP32 microcontroller in C++ to improve mobility safety for visually impaired users. Combined ultrasonic sensors for real-time obstacle distance alerts, a tilt sensor to detect sudden balance loss or falls, an immediate audible buzzer warning, and Wi-Fi telemetry to Blynk.io so caregivers can monitor device status remotely.",
          features: [
            "Embedded C++ firmware running real-time sensor polling on an ESP32 microcontroller.",
            "Ultrasonic distance sensing for obstacle proximity warnings via audible buzzer patterns.",
            "Tilt sensor fall and balance anomaly detection for user safety.",
            "Wireless telemetry integration with Blynk.io cloud dashboard for caregiver monitoring.",
          ],
          badge: "IoT Prototype",
        },
        {
          id: 4,
          featured: false,
          metric: "Top 50 Coins · Live REST API",
          title: "CryptoMania Market Tracker",
          subtitle: "Real-time cryptocurrency price & market cap web client",
          category: "Front-End Web",
          tagCategory: "Web",
          period: "Mar 2025 - Jun 2025",
          description:
            "Built a responsive React client consuming live CoinGecko REST endpoints to track market cap, price history, and metadata across the top 50 cryptocurrencies.",
          fullDescription:
            "Led front-end engineering for CryptoMania using React.js, modern JavaScript, and responsive CSS. Integrated live REST endpoints from the CoinGecko API with asynchronous state handling to display real-time prices, market valuations, coin descriptions, and historical trends for the top 50 cryptocurrencies, deployed publicly on Vercel.",
          features: [
            "Live REST API integration displaying real-time valuations for the top 50 cryptocurrencies.",
            "Searchable, responsive data table and detail views built in React.js.",
            "Asynchronous loading and error handling for external market rate limits.",
            "Public production deployment hosted on Vercel.",
          ],
          badge: "Live Web App",
        },
        {
          id: 5,
          featured: false,
          metric: "PT LEN Industri (Persero)",
          title: "Enterprise PMO & Budget Oversight Dashboard",
          subtitle: "Real-time budget tracking & AppSheet workflow system",
          category: "Enterprise Analytics",
          tagCategory: "Data",
          period: "Jun 2025 - Sep 2025",
          description:
            "Created dynamic Google Looker Studio dashboards and AppSheet mobile data-entry workflows for real-time project budget oversight at PT LEN Industri.",
          fullDescription:
            "Developed internal Project Management Office (PMO) dashboards using Google Looker Studio during my internship at PT LEN Industri (Persero). Focused on real-time budget absorption oversight, milestone variance tracking, and structured mobile field updates via AppSheet to streamline executive reporting.",
          features: [
            "Interactive Google Looker Studio views for multi-project budget vs. actual tracking.",
            "Milestone progress and resource allocation monitoring for PMO leadership.",
            "Mobile data capture workflows built in AppSheet to reduce manual spreadsheet delays.",
            "Standardized executive reporting templates for periodic management reviews.",
          ],
          badge: "Enterprise PMO",
        },
      ],
    },
    skills: {
      index: "04",
      title: "Technical Stack & Applied Capabilities",
      subtitle:
        "Select any technology below to inspect proficiency level and how I apply it in real projects.",
      selectedHint: "Click or press Enter on any skill chip to inspect its engineering context.",
      activeLabel: "Selected capability",
      clusters: [
        {
          category: "DevOps, Cloud & Infrastructure",
          description: "Container orchestration, IaC multi-environment workspaces, CI/CD, and observability.",
          skills: [
            { name: "Docker & Compose", level: "Intermediate", desc: "Multi-stage Alpine/Standalone images, non-root security, and local/VPS container stacks." },
            { name: "Kubernetes (K3s)", level: "Intermediate", desc: "Multi-namespace isolation, RollingUpdate deployments, NodePort services, Secrets, and HPA scaling." },
            { name: "Terraform (IaC)", level: "Intermediate", desc: "Multi-workspace (staging & production) Kubernetes provisioning with modular .tfvars." },
            { name: "Jenkins CI/CD", level: "Intermediate", desc: "Declarative pipelines automating ESLint, Vitest coverage, SonarQube gates, Docker Hub push, and K8s rollout." },
            { name: "SonarQube", level: "Intermediate", desc: "Static code analysis, LCOV test coverage integration, and security hotspot gates." },
            { name: "Prometheus & Grafana", level: "Intermediate", desc: "Node-exporter & cAdvisor scraping with live resource and container telemetry dashboards." },
            { name: "Linux, Caddy & Bash", level: "Intermediate", desc: "Ubuntu VPS administration, Caddy reverse-proxy TLS cutovers, k9s operations, and shell automation." },
          ],
        },
        {
          category: "Deep Learning & Computer Vision",
          description: "Edge object tracking, clinical audio neural networks, and model explainability.",
          skills: [
            { name: "PyTorch (FP16)", level: "Intermediate", desc: "Multi-branch 1D/2D CNNs, BiLSTM-MHA architectures, and half-precision edge inference." },
            { name: "YOLOv8 / YOLOv8n", level: "Advanced", desc: "Custom dataset curation (5,130 images), transfer learning, and real-time RPi 5 deployment." },
            { name: "ByteTrack (MOT)", level: "Advanced", desc: "Multi-object tracking paired with bidirectional centroid line-crossing occupancy logic." },
            { name: "Wav2Vec 2.0 & Audio ML", level: "Intermediate", desc: "768-dim self-supervised speech embeddings fused with Mel-spectrograms and 120-dim MFCCs." },
            { name: "Explainable AI (SHAP)", level: "Intermediate", desc: "GradientExplainer spectral-temporal feature attributions on deep fusion layers." },
            { name: "OpenCV & Picamera2", level: "Intermediate", desc: "Threaded camera frame capture, ROI geometry, and real-time video overlays." },
          ],
        },
        {
          category: "Full-Stack Web & Mobile",
          description: "Typed web applications, REST/SSR data flows, automated testing, and mobile clients.",
          skills: [
            { name: "Next.js 16 & React 19", level: "Intermediate", desc: "App Router, Server Actions, standalone Docker builds, and accessible component architecture." },
            { name: "TypeScript & JavaScript", level: "Intermediate", desc: "Typed full-stack state, asynchronous API integration, and modular frontend code." },
            { name: "Tailwind CSS", level: "Advanced", desc: "Custom design tokens, WCAG AA light/dark themes, and responsive multi-breakpoint reflow." },
            { name: "Vitest & Playwright", level: "Intermediate", desc: "Unit test coverage reporting (LCOV) and end-to-end browser verification in CI." },
            { name: "Flutter & Dart", level: "Intermediate", desc: "Cross-platform mobile monitoring client (Detectra) connected to Firebase Realtime DB." },
            { name: "Python", level: "Advanced", desc: "Model training pipelines, Librosa/Scikit-Learn data prep, and Flask edge servers." },
          ],
        },
        {
          category: "Embedded IoT, Data & Databases",
          description: "Microcontroller firmware, relational RLS databases, and executive BI dashboards.",
          skills: [
            { name: "Raspberry Pi 5", level: "Advanced", desc: "Linux edge deployment, MIPI camera pipelines, and low-latency local inference." },
            { name: "ESP32 & Arduino (C++)", level: "Intermediate", desc: "Ultrasonic/tilt sensor polling, hardware interrupts, buzzer alerts, and Blynk Wi-Fi telemetry." },
            { name: "Supabase & PostgreSQL", level: "Intermediate", desc: "Relational schema design, Row Level Security (RLS) policies, and TOTP 2FA authentication." },
            { name: "Firebase Realtime DB", level: "Intermediate", desc: "Low-latency bidirectional telemetry sync between edge hardware and mobile clients." },
            { name: "Looker Studio & AppSheet", level: "Intermediate", desc: "Enterprise project budget tracking dashboards and mobile PMO field workflows." },
            { name: "SQL & Network Routing", level: "Familiar", desc: "Relational queries, aggregations, and foundational IP routing in Cisco Packet Tracer." },
          ],
        },
      ],
    },
    certs: {
      index: "05",
      title: "Licenses & Verified Certifications",
      subtitle:
        "Intensive hands-on engineering bootcamps and foundational technical credentials.",
      featuredLabel: "Core Specializations",
      foundationalLabel: "Foundational Credentials (Dicoding Indonesia)",
      issuedLabel: "Issued",
      validLabel: "Validity",
      list: [
        {
          featured: true,
          title: "DevOps Engineering Training (CI/CD, Docker, Jenkins & Monitoring)",
          issuer: "IDN.ID Training Center",
          issueDate: "Oct 2026",
          validity: "Oct 2026",
          description:
            "32-hour intensive hands-on training covering Git workflows, multi-stage Docker & Compose containerization, declarative Jenkins CI/CD pipelines, SonarQube static analysis, and Prometheus + Grafana observability.",
        },
        {
          featured: true,
          title: "Deep Learning Specialization",
          issuer: "DeepLearning.AI",
          issueDate: "Aug 2026",
          validity: "Aug 2026",
          description:
            "Neural network architectures, convolutional and sequence models, regularization, hyperparameter tuning, and applied deep learning optimization.",
        },
        {
          featured: false,
          title: "Belajar Dasar AI (Foundations of Artificial Intelligence)",
          issuer: "Dicoding Indonesia",
          issueDate: "Nov 2024",
          validity: "Nov 2024 - Nov 2027",
          description:
            "Core machine learning paradigms, supervised/unsupervised workflows, and practical AI system framing.",
        },
        {
          featured: false,
          title: "Memulai Pemrograman dengan Python (Python Programming)",
          issuer: "Dicoding Indonesia",
          issueDate: "Nov 2024",
          validity: "Nov 2024 - Nov 2027",
          description:
            "Python data structures, modular functions, object-oriented programming, and automated testing basics.",
        },
        {
          featured: false,
          title: "Belajar Dasar Data Science (Foundations of Data Science)",
          issuer: "Dicoding Indonesia",
          issueDate: "Oct 2024",
          validity: "Oct 2024 - Oct 2027",
          description:
            "Exploratory data analysis, statistical summaries, data cleaning, and structured analytical reporting.",
        },
        {
          featured: false,
          title: "Belajar Dasar Structured Query Language (SQL)",
          issuer: "Dicoding Indonesia",
          issueDate: "Oct 2024",
          validity: "Oct 2024 - Oct 2027",
          description:
            "Relational table schemas, JOIN queries, filtering, and aggregate data reporting.",
        },
      ],
    },
    contact: {
      index: "06",
      title: "Direct Contact & Inquiry",
      subtitle:
        "Available for DevOps, Edge AI, IoT, and Full-Stack engineering roles or technical discussions.",
      infoTitle: "Verified Channels",
      emailLabel: "Email",
      phoneLabel: "WhatsApp / Phone",
      locationLabel: "Location",
      locationVal: "Bekasi, West Java, Indonesia",
      affilLabel: "Education",
      affilVal: "S1 Telecommunications Engineering, Telkom University",
      socialTitle: "Profiles & Repositories",
      formTitle: "Send a Message",
      formSubtitle:
        "Messages submit directly via Formspree to my inbox. Required fields are marked with an asterisk (*).",
      nameLabel: "Your Full Name *",
      emailInputLabel: "Your Email Address *",
      subjectLabel: "Subject / Role *",
      messageLabel: "Message *",
      namePlaceholder: "Enter your full name",
      emailPlaceholder: "name@company.com",
      subjectPlaceholder: "Engineering role or project inquiry",
      messagePlaceholder: "Write the role details, timeline, or technical question...",
      sendBtn: "Send Message",
      sending: "Sending message...",
      successTitle: "Message delivered",
      successMsg: "Thank you. Your inquiry was sent and I will reply via email.",
      errorTitle: "Delivery failed",
      errorMsg:
        "Could not reach the mail service right now. Please email raihan.rahmat2019@gmail.com or message via WhatsApp directly.",
      validationMsg: "Please complete all required fields with a valid email address.",
    },
    footer: {
      degree: "S1 Telecommunications Engineering · Telkom University",
      rights: "All rights reserved.",
    },
  },

  id: {
    nav: {
      skipToContent: "Lewati ke konten utama",
      home: "Beranda",
      about: "Profil",
      experience: "Pengalaman",
      projects: "Proyek",
      skills: "Keahlian",
      certificates: "Sertifikasi",
      contact: "Kontak",
      resume: "Unduh CV",
      menuOpen: "Menu",
      menuClose: "Tutup",
      roleTag: "Telekomunikasi & Sistem",
      themeLight: "Ganti ke mode terang",
      themeDark: "Ganti ke mode gelap",
      langLabel: "Bahasa",
    },
    hero: {
      status: "Terbuka untuk posisi full-time engineering",
      academic: "S1 Teknik Telekomunikasi · Telkom University",
      greeting: "Muhammad Raihan Thaffan Hidayat",
      headline:
        "Membangun sistem visi komputer Edge AI, perangkat tertanam IoT, dan infrastruktur cloud terotomatisasi.",
      specialization:
        "DevOps & Kubernetes · Computer Vision · Embedded IoT · Full-Stack Web",
      bio1: "Lulusan S1 Teknik Telekomunikasi Telkom University yang berfokus pada pengembangan perangkat keras dan perangkat lunak andal, mulai dari perangkat tepi (edge) hingga kluster cloud.",
      bio2: "Berpengalaman langsung melalui riset industri di HUMIC Engineering, pengawasan proyek BUMN di PT LEN Industri (Persero), serta asisten praktikum di MBC Laboratory.",
      viewProjects: "Lihat Karya Rekayasa",
      downloadCV: "Unduh CV (PDF)",
      getInTouch: "Hubungi Raihan",
      portraitCaption: "S1 Teknik Telekomunikasi",
      stats: {
        internships: { label: "Magang Industri", sub: "PT LEN & HUMIC" },
        projects: {
          label: "Sistem Terdokumentasi",
          sub: "Edge AI · IoT · Web · PMO",
        },
        certs: {
          label: "Sertifikasi Resmi",
          sub: "IDN.ID · DeepLearning.AI · Dicoding",
        },
        focus: {
          label: "Domain Utama",
          sub: "DevOps · Vision · IoT · Web",
        },
      },
    },
    about: {
      index: "01",
      title: "Latar Belakang & Pendekatan Rekayasa",
      subtitle:
        "Menghubungkan sensor perangkat keras fisik, inferensi deep learning, dan deployment produksi yang terukur.",
      narrativeTitle: "Cara Saya Membangun Sistem",
      story1:
        "Pendidikan Teknik Telekomunikasi melatih saya melihat sistem secara menyeluruh: mulai dari pembacaan pin sensor mikrokontroler dan frame kamera di Raspberry Pi 5 hingga layanan web terkontainerisasi di server Linux.",
      story2:
        "Saat magang riset di HUMIC Engineering, saya merancang arsitektur PyTorch multi-cabang dengan Wav2Vec 2.0 dan atribusi SHAP pada dataset klinis suara, serta menjadi co-author makalah IEEE. Sebelumnya di PT LEN Industri (Persero), saya membangun dashboard pengawasan anggaran dan alur pelaporan lapangan.",
      story3:
        "Saat ini saya memadukan rekayasa aplikasi (React, Next.js, Flutter) dengan otomatisasi DevOps menggunakan Docker, Kubernetes (K3s), Terraform Workspaces, Jenkins CI/CD, dan SonarQube agar setiap sistem berjalan stabil di produksi.",
      specTitle: "Ringkasan Akademik & Kerja",
      higherEdu: "Pendidikan",
      eduInstitution: "Telkom University",
      eduDegree: "Sarjana Teknik (S.T.), S1 Teknik Telekomunikasi",
      eduPeriod: "2022 - 2026",
      eduDesc:
        "Fokus studi dan tugas akhir pada pengolahan sinyal digital, sistem mikrokontroler tertanam, jaringan komputer, dan machine learning pada perangkat edge.",
      locationLabel: "Domisili",
      locationVal: "Bekasi, Jawa Barat, Indonesia",
      practiceTitle: "Standar Kerja",
      practices: [
        {
          name: "Eksekusi Terukur",
          desc: "Pelacakan target yang rapi dari uji laboratorium hingga rilis produksi.",
        },
        {
          name: "Kode Reproducible",
          desc: "Linting otomatis, cakupan unit test, dan build berbasis kontainer.",
        },
        {
          name: "Adaptasi Lintas Stack",
          desc: "Terbiasa berpindah antara firmware C++, model PyTorch, dan kluster K8s.",
        },
        {
          name: "Kolaborasi Lintas Lab",
          desc: "Berpengalaman mengoordinasikan asisten praktikum dan tim rekayasa.",
        },
      ],
      pillarsTitle: "Pilar Keahlian Teknis",
      pillars: [
        {
          title: "Deep Learning & Computer Vision",
          description:
            "Arsitektur PyTorch (CNN, BiLSTM-MHA), deteksi objek YOLOv8n, pelacakan ByteTrack MOT, fusi fitur audio Wav2Vec 2.0, dan interpretabilitas SHAP.",
        },
        {
          title: "Sistem Tertanam & IoT",
          description:
            "Integrasi perangkat keras ESP32 dan Raspberry Pi 5 dengan sensor ultrasonik/kemiringan, kamera MIPI, firmware C++, dan telemetri cloud.",
        },
        {
          title: "Full-Stack Web & Mobile",
          description:
            "Aplikasi web responsif dengan Next.js, React, TypeScript, dan Tailwind CSS serta aplikasi mobile monitoring lintas platform dengan Flutter.",
        },
        {
          title: "DevOps & Analitik Data",
          description:
            "Docker, Kubernetes (K3s), Terraform IaC, pipeline Jenkins CI/CD, SonarQube, monitoring Prometheus/Grafana, dan analitik anggaran Looker Studio.",
        },
      ],
    },
    experience: {
      index: "02",
      title: "Pengalaman Kerja & Laboratorium",
      subtitle:
        "Magang rekayasa industri, riset AI klinis, pengajaran praktikum universitas, dan organisasi kemahasiswaan.",
      tabWork: "Industri & Riset",
      tabOrg: "Laboratorium & Organisasi",
      workList: [
        {
          role: "Deep Learning Engineer Intern",
          company: "HUMIC (Human Centric) Engineering",
          location: "Bandung",
          period: "Apr 2026 - Jul 2026",
          type: "Magang Riset",
          highlights: [
            "Merancang arsitektur PyTorch Multi-Branch 1D/2D CNN dan BiLSTM-MHA untuk deteksi depresi berbasis suara pada dataset DAIC-WOZ (189 partisipan) dengan 5-fold stratified cross-validation tingkat partisipan.",
            "Menggabungkan representasi Wav2Vec 2.0 (768 dimensi) bersama Mel-spectrogram dan MFCC (120 dimensi) dalam kepala fusi fitur multi-modal.",
            "Menangani ketimpangan kelas 2.3:1 menggunakan optimasi AdamW, penjadwalan ReduceLROnPlateau, dropout 0.4, dan weighted cross-entropy loss.",
            "Membangun pipeline SHAP GradientExplainer pada lapisan fusi CNN untuk memetakan kontribusi fitur audio spektral-temporal.",
            'Menjadi co-author makalah IEEE: "A Comparative Study of Audio Feature Representations and Fusion Methods Across Machine Learning and Deep Learning for Depression Detection".',
          ],
          tags: [
            "PyTorch",
            "Wav2Vec 2.0",
            "BiLSTM-MHA",
            "SHAP XAI",
            "Audio ML",
            "IEEE Paper",
          ],
        },
        {
          role: "Project Management Officer Intern",
          company: "PT LEN Industri (Persero)",
          location: "Bandung",
          period: "Jun 2025 - Sep 2025",
          type: "Magang BUMN",
          highlights: [
            "Membangun dashboard interaktif Google Looker Studio untuk pemantauan pencapaian proyek dan serapan anggaran secara real-time.",
            "Mengotomatisasi pengumpulan status proyek lapangan menggunakan AppSheet yang terhubung langsung ke Looker.",
            "Menyusun dokumen evaluasi berkala proyek untuk pelaporan jajaran manajemen.",
          ],
          tags: [
            "Google Looker Studio",
            "AppSheet",
            "Pengawasan Anggaran",
            "Pelaporan PMO",
          ],
        },
      ],
      orgList: [
        {
          role: "Asisten Divisi Praktikum",
          company: "MBC Laboratory",
          location: "Fakultas Teknik Elektro, Telkom University",
          period: "2025 - 2026",
          type: "Asisten Laboratorium",
          highlights: [
            "Mengajar sesi praktikum teknis secara langsung kepada mahasiswa sarjana di laboratorium.",
            "Menyusun modul panduan praktikum dan skenario konfigurasi perangkat lunak sebagai acuan utama mahasiswa.",
            "Mengelola instalasi perangkat lunak, penataan kabel, dan kesiapan perangkat kerja laboratorium.",
          ],
          tags: [
            "Pengajaran Praktikum",
            "Penyusunan Modul",
            "Infrastruktur Lab",
          ],
        },
        {
          role: "Anggota Divisi Hubungan Masyarakat",
          company: "TELERIUM",
          location: "Fakultas Teknik Elektro, Telkom University",
          period: "2023 - 2024",
          type: "Organisasi Fakultas",
          highlights: [
            "Menjadi penghubung komunikasi utama dalam koordinasi jadwal dan kebutuhan teknis antar laboratorium di Fakultas Teknik Elektro.",
            "Menyelaraskan informasi antara panitia kegiatan dan asisten laboratorium agar pelaksanaan acara berjalan tanpa kendala teknis.",
          ],
          tags: ["Koordinasi Antar Lab", "Komunikasi Stakeholder"],
        },
        {
          role: "Anggota Divisi Hubungan Masyarakat",
          company: "PERMISI",
          location: "Bekasi",
          period: "2022 - 2023",
          type: "Organisasi Mahasiswa Daerah",
          highlights: [
            "Mengoordinasikan kemitraan sekolah dan jadwal kunjungan pada program Education Roadshow SMA se-Bekasi.",
            "Menyampaikan sosialisasi program pendidikan Telkom University secara langsung kepada siswa dan guru BK.",
          ],
          tags: ["Koordinasi Sosialisasi", "Kemitraan Sekolah", "Komunikasi Publik"],
        },
      ],
    },
    projects: {
      index: "03",
      title: "Proyek Rekayasa Pilihan",
      subtitle:
        "Implementasi sistem produksi dan prototipe riset di bidang Edge AI, perangkat keras IoT, full-stack web, dan analitik korporat.",
      featuredLabel: "Studi Kasus Utama",
      archiveLabel: "Proyek Rekayasa Lainnya",
      emptyFilter: "Belum ada proyek pada kategori ini.",
      resetFilter: "Tampilkan semua proyek",
      filters: {
        All: "Semua Karya (6)",
        AI: "Computer Vision & AI",
        Web: "Full-Stack & DevOps",
        IoT: "Embedded IoT",
        Data: "Analitik Data",
      },
      inspectBtn: "Baca Studi Kasus",
      modalOverview: "Ringkasan Sistem",
      modalHighlights: "Arsitektur & Hasil Pengujian",
      modalStack: "Teknologi yang Digunakan",
      modalClose: "Tutup",
      modalLiveDemo: "Buka Aplikasi Live",
      modalVideo: "Tonton Demo Sistem (YouTube)",
      modalGitHub: "Lihat Repositori Kode",
      list: [
        {
          id: 1,
          featured: true,
          metric: "Akurasi 90,23% · Inferensi edge 146 ms",
          title:
            "Sistem Pemantauan & Penghitung Manusia Edge AI (YOLOv8n + ByteTrack)",
          subtitle:
            "Sistem okupansi ruangan terjaga privasi di Raspberry Pi 5 dengan aplikasi Flutter",
          category: "Computer Vision & Edge AI",
          tagCategory: "AI",
          period: "Feb 2026 - Agu 2026",
          description:
            "Membangun sistem penghitung orang berbasis Edge AI di Raspberry Pi 5 menggunakan YOLOv8n dan ByteTrack tanpa menyimpan identitas wajah, terhubung ke aplikasi mobile Flutter.",
          fullDescription:
            "Merancang sistem deteksi dan penghitungan okupansi manusia berbasis Edge AI yang berjalan penuh di Raspberry Pi 5 tanpa pengenalan wajah demi menjaga privasi. Melakukan fine-tuning YOLOv8n pada 5.130 citra (81,41% mAP@0.5, presisi 82,17%) dan menggabungkannya dengan ByteTrack serta logika garis virtual dua arah untuk mencegah penghitungan ganda. Mengirimkan data secara asinkron ke Firebase Realtime Database dan aplikasi Flutter Detectra, menghasilkan akurasi sistem 90,23% dengan waktu inferensi 146 ms.",
          features: [
            "Model YOLOv8n (FP16) hasil fine-tuning + pelacakan multi-objek ByteTrack di Raspberry Pi 5.",
            "Logika virtual line-crossing berbasis titik tengah (centroid) dua arah anti double-counting.",
            "Pemrosesan lokal menjaga privasi tanpa menyimpan rekaman wajah individu.",
            "Distribusi data dua jalur asinkron ke Firebase Realtime Database dan server Flask lokal.",
            "Aplikasi mobile Flutter (Detectra) untuk pemantauan okupansi langsung dan kendali perangkat.",
            "Teruji mencapai akurasi penghitungan 90,23% dengan latensi inferensi 146 ms per frame.",
          ],
          badge: "Tugas Akhir (Capstone)",
        },
        {
          id: 6,
          featured: true,
          metric: "Next.js 16 · Jenkins CI/CD · SonarQube Gate",
          title: "MyPundi - Platform Keuangan Pribadi & OCR Struk",
          subtitle:
            "Aplikasi finansial full-stack produksi dengan multi-akun, OCR Gemini, dan pipeline VPS otomatis",
          category: "Full-Stack Web & DevOps",
          tagCategory: "Web",
          period: "Sep 2026 - Sekarang",
          description:
            "Membangun dan men-deploy platform keuangan pribadi produksi dengan sinkronisasi multi-akun, pemindai struk belanja OCR AI, keamanan 2FA, dan pipeline CI/CD Jenkins + Docker.",
          fullDescription:
            "Mengembangkan MyPundi hingga berjalan aktif di server produksi menggunakan Next.js 16 (App Router, standalone build), React 19, TypeScript, dan Supabase PostgreSQL dengan Row Level Security. Mendukung pencatatan saldo lintas rekening bank, e-wallet, dan kas tunai, batas anggaran bulanan, pemindaian struk belanja otomatis via Gemini Vision OCR server-side, serta proteksi TOTP 2FA dan kunci PIN. Dilengkapi pengujian otomatis Vitest & Playwright, analisis SonarQube, dan deployment Jenkins CI/CD di Ubuntu VPS.",
          features: [
            "Arsitektur full-stack Next.js 16 App Router & TypeScript dengan proteksi Supabase RLS.",
            "Sinkronisasi saldo real-time untuk rekening bank (BCA, Mandiri), GoPay, dan uang tunai.",
            "Pemindai struk belanja server-side berbasis Google Gemini Vision untuk ekstraksi transaksi instan.",
            "Pipeline CI/CD Jenkins otomatis dengan laporan coverage Vitest, tes E2E Playwright, dan SonarQube.",
            "Keamanan berlapis melalui otentikasi dua faktor (TOTP 2FA), kunci layar PIN, dan ekspor CSV.",
          ],
          badge: "Produksi Aktif",
        },
        {
          id: 2,
          featured: true,
          metric: "DAIC-WOZ (189 subjek) · Co-Author IEEE",
          title: "Deteksi Depresi Berbasis Suara Multi-Modal dengan SHAP XAI",
          subtitle:
            "Riset deep learning audio klinis HUMIC Engineering & publikasi makalah IEEE",
          category: "Riset Deep Learning",
          tagCategory: "AI",
          period: "Apr 2026 - Jul 2026",
          description:
            "Merancang model PyTorch Multi-Branch CNN & BiLSTM-MHA yang menggabungkan Wav2Vec 2.0, Mel-spectrogram, dan MFCC dengan interpretabilitas SHAP pada data suara klinis.",
          fullDescription:
            "Mengembangkan pipeline deep learning di PyTorch (Multi-Branch 1D/2D CNN dan BiLSTM-MHA) untuk deteksi depresi berbasis wicara menggunakan dataset klinis DAIC-WOZ (189 partisipan) dengan validasi silang berstrata 5-lipat tingkat partisipan. Menggabungkan embedding Wav2Vec 2.0 (768 dimensi), Mel-spectrogram, dan MFCC (120 dimensi), menangani rasio kelas 2.3:1 lewat weighted cross-entropy dan AdamW, serta memetakan atribusi fitur menggunakan SHAP GradientExplainer untuk makalah riset berformat IEEE.",
          features: [
            "Arsitektur fusi Multi-Branch 1D/2D CNN dan BiLSTM-MHA dibangun di PyTorch.",
            "Penggabungan embedding Wav2Vec 2.0 (768-dim) dengan Mel-spectrogram dan MFCC 120-dim.",
            "Validasi silang 5-fold tingkat partisipan untuk mencegah kebocoran identitas pembicara.",
            "Mitigasi ketimpangan kelas 2.3:1 melalui weighted cross-entropy loss, dropout 0.4, dan AdamW.",
            "Visualisasi atribusi fitur audio spektral-temporal dengan SHAP GradientExplainer.",
          ],
          badge: "Riset IEEE",
        },
        {
          id: 3,
          featured: false,
          metric: "ESP32 · Multi-Sensor · Blynk Cloud",
          title: "Alat Bantu Navigasi Pintar Tunanetra Berbasis ESP32",
          subtitle: "Perangkat tertanam pendeteksi rintangan ultrasonik & pemantau jatuh",
          category: "Embedded IoT",
          tagCategory: "IoT",
          period: "Mar 2025 - Jun 2025",
          description:
            "Merancang prototipe alat bantu jalan tunanetra berbasis ESP32 dengan sensor jarak ultrasonik, pendeteksi kemiringan/jatuh, alarm buzzer, dan telemetri Blynk.io.",
          fullDescription:
            "Membangun perangkat bantu navigasi berbasis mikrokontroler ESP32 menggunakan bahasa C++ untuk membantu mobilitas penyandang tunanetra. Mengintegrasikan sensor ultrasonik untuk peringatan dini rintangan di depan pengguna, sensor kemiringan (tilt) untuk mendeteksi kondisi terjatuh, buzzer sebagai umpan balik suara langsung, serta koneksi Wi-Fi ke Blynk.io agar pendamping dapat memantau status alat dari jarak jauh.",
          features: [
            "Firmware C++ tertanam untuk pembacaan multi-sensor waktu nyata pada ESP32.",
            "Deteksi jarak rintangan menggunakan sensor ultrasonik dengan pola peringatan buzzer.",
            "Pemantauan keseimbangan dan deteksi jatuh darurat melalui sensor tilt.",
            "Pengiriman status telemetri nirkabel ke aplikasi cloud Blynk.io untuk pendamping.",
          ],
          badge: "Prototipe IoT",
        },
        {
          id: 4,
          featured: false,
          metric: "50 Koin Teratas · Live REST API",
          title: "CryptoMania Market Tracker",
          subtitle: "Aplikasi web pemantau harga dan kapitalisasi pasar aset kripto",
          category: "Front-End Web",
          tagCategory: "Web",
          period: "Mar 2025 - Jun 2025",
          description:
            "Membangun antarmuka web React responsif yang mengonsumsi REST API CoinGecko untuk menampilkan harga aktual, nilai pasar, dan tren 50 aset kripto teratas.",
          fullDescription:
            "Memimpin pengembangan sisi front-end CryptoMania menggunakan React.js, JavaScript ES6+, dan CSS responsif. Mengintegrasikan endpoint publik CoinGecko API secara asinkron untuk menyajikan data harga langsung, kapitalisasi pasar, deskripsi aset, dan perubahan nilai bagi 50 mata uang kripto utama, dideploy secara publik di Vercel.",
          features: [
            "Integrasi REST API langsung untuk data pasar 50 mata uang kripto teratas.",
            "Tabel pencarian responsif dan halaman rincian aset dibangun dengan React.js.",
            "Penanganan status muat data asinkron dan batas kuota API eksternal.",
            "Deployment produksi publik pada platform Vercel.",
          ],
          badge: "Aplikasi Web",
        },
        {
          id: 5,
          featured: false,
          metric: "PT LEN Industri (Persero)",
          title: "Dashboard Enterprise PMO & Pengawasan Anggaran",
          subtitle: "Sistem pemantauan serapan anggaran proyek & alur kerja AppSheet",
          category: "Analitik Korporat",
          tagCategory: "Data",
          period: "Jun 2025 - Sep 2025",
          description:
            "Mengembangkan dashboard Google Looker Studio dan aplikasi input lapangan AppSheet untuk pengawasan anggaran proyek secara real-time di PT LEN Industri.",
          fullDescription:
            "Merancang sistem visualisasi pemantauan proyek untuk divisi Project Management Office (PMO) selama magang di PT LEN Industri (Persero). Berfokus pada pengawasan realisasi vs. pagu anggaran proyek, pelacakan deviasi jadwal milestone, serta pembaruan status lapangan melalui AppSheet guna mempercepat pelaporan eksekutif.",
          features: [
            "Visualisasi Google Looker Studio untuk perbandingan anggaran dan realisasi multi-proyek.",
            "Pelacakan capaian milestone dan alokasi sumber daya proyek secara dinamis.",
            "Aplikasi input data seluler berbasis AppSheet untuk memangkas keterlambatan laporan manual.",
            "Standarisasi dokumen laporan kemajuan proyek bagi peninjauan manajemen.",
          ],
          badge: "Enterprise PMO",
        },
      ],
    },
    skills: {
      index: "04",
      title: "Stack Teknis & Kapabilitas Terapan",
      subtitle:
        "Pilih salah satu teknologi di bawah untuk melihat tingkat kemahiran dan penerapannya pada proyek nyata.",
      selectedHint: "Klik atau tekan Enter pada chip keahlian untuk melihat konteks penggunaannya.",
      activeLabel: "Keahlian terpilih",
      clusters: [
        {
          category: "DevOps, Cloud & Infrastruktur",
          description: "Orkestrasi kontainer, IaC multi-workspace, pipeline CI/CD, dan pemantauan server.",
          skills: [
            { name: "Docker & Compose", level: "Menengah", desc: "Multi-stage Dockerfile Alpine/Standalone, keamanan non-root user, dan manajemen stack layanan." },
            { name: "Kubernetes (K3s)", level: "Menengah", desc: "Isolasi multi-namespace, deployment RollingUpdate zero-downtime, NodePort, Secret, dan autoscaling HPA." },
            { name: "Terraform (IaC)", level: "Menengah", desc: "Penyediaan infrastruktur K8s berbasis workspace (staging & production) dengan konfigurasi .tfvars." },
            { name: "Jenkins CI/CD", level: "Menengah", desc: "Pipeline deklaratif untuk otomatisasi ESLint, coverage Vitest, SonarQube gate, push Docker Hub, dan rollout K8s." },
            { name: "SonarQube", level: "Menengah", desc: "Analisis kode statis otomatis, integrasi laporan LCOV, dan pemeriksaan celah keamanan kode." },
            { name: "Prometheus & Grafana", level: "Menengah", desc: "Pengumpulan metrik node-exporter & cAdvisor dengan dashboard visualisasi beban server." },
            { name: "Linux, Caddy & Bash", level: "Menengah", desc: "Administrasi Ubuntu VPS, reverse-proxy SSL Caddy, pemantauan kluster k9s, dan skrip otomasi shell." },
          ],
        },
        {
          category: "Deep Learning & Computer Vision",
          description: "Pelacakan objek pada perangkat edge, jaringan saraf audio klinis, dan XAI.",
          skills: [
            { name: "PyTorch (FP16)", level: "Menengah", desc: "Arsitektur Multi-Branch 1D/2D CNN, BiLSTM-MHA, dan optimasi inferensi presisi paruh (FP16)." },
            { name: "YOLOv8 / YOLOv8n", level: "Mahir", desc: "Kurasi dataset kustom (5.130 citra), fine-tuning model deteksi manusia, dan eksekusi di Raspberry Pi 5." },
            { name: "ByteTrack (MOT)", level: "Mahir", desc: "Pelacakan multi-objek terintegrasi dengan perhitungan garis lintasan virtual dua arah." },
            { name: "Wav2Vec 2.0 & Audio ML", level: "Menengah", desc: "Ekstraksi embedding suara self-supervised 768-dimensi yang difusikan dengan Mel-spectrogram & MFCC." },
            { name: "Explainable AI (SHAP)", level: "Menengah", desc: "Interpretasi kontribusi fitur spektral-temporal pada lapisan CNN dengan GradientExplainer." },
            { name: "OpenCV & Picamera2", level: "Menengah", desc: "Akuisisi citra kamera berulir (threaded), pemrosesan frame, dan perhitungan koordinat ROI." },
          ],
        },
        {
          category: "Full-Stack Web & Mobile",
          description: "Aplikasi web bertipe kuat, arsitektur SSR/REST, pengujian otomatis, dan aplikasi mobile.",
          skills: [
            { name: "Next.js 16 & React 19", level: "Menengah", desc: "App Router, Server Actions, standalone build, serta struktur komponen aksesibel." },
            { name: "TypeScript & JavaScript", level: "Menengah", desc: "Pengembangan full-stack bertipe aman, pengelolaan state asinkron, dan integrasi REST API." },
            { name: "Tailwind CSS", level: "Mahir", desc: "Sistem desain kustom, tema terang/gelap berstandar WCAG AA, dan tata letak responsif." },
            { name: "Vitest & Playwright", level: "Menengah", desc: "Pengujian unit dengan cakupan kode LCOV serta pengujian alur browser end-to-end otomatis." },
            { name: "Flutter & Dart", level: "Menengah", desc: "Aplikasi mobile pemantauan lintas platform (Detectra) terhubung ke Firebase Realtime DB." },
            { name: "Python", level: "Mahir", desc: "Pemodelan machine learning, pengolahan sinyal audio Librosa, dan layanan backend Flask." },
          ],
        },
        {
          category: "Embedded IoT, Data & Basis Data",
          description: "Firmware mikrokontroler, basis data relasional berproteksi RLS, dan dashboard BI.",
          skills: [
            { name: "Raspberry Pi 5", level: "Mahir", desc: "Komputasi Edge AI berbasis Linux, antarmuka kamera MIPI, dan optimasi latensi inferensi." },
            { name: "ESP32 & Arduino (C++)", level: "Menengah", desc: "Pembacaan sensor ultrasonik/tilt, pemicu alarm buzzer, dan komunikasi Wi-Fi ke cloud Blynk." },
            { name: "Supabase & PostgreSQL", level: "Menengah", desc: "Perancangan skema relasional, kebijakan Row Level Security (RLS), dan otentikasi TOTP 2FA." },
            { name: "Firebase Realtime DB", level: "Menengah", desc: "Sinkronisasi data telemetri berlatensi rendah antara perangkat edge dan aplikasi Flutter." },
            { name: "Looker Studio & AppSheet", level: "Menengah", desc: "Dashboard pengawasan anggaran proyek BUMN dan digitalisasi pelaporan lapangan PMO." },
            { name: "SQL & Dasar Jaringan", level: "Dasar", desc: "Kueri relasional, fungsi agregasi data, serta simulasi routing IP di Cisco Packet Tracer." },
          ],
        },
      ],
    },
    certs: {
      index: "05",
      title: "Lisensi & Sertifikasi Terverifikasi",
      subtitle:
        "Pelatihan intensif rekayasa infrastruktur, deep learning, dan kredensial fondasi pemrograman.",
      featuredLabel: "Sertifikasi Utama",
      foundationalLabel: "Kredensial Fondasi Teknis (Dicoding Indonesia)",
      issuedLabel: "Terbit",
      validLabel: "Masa Berlaku",
      list: [
        {
          featured: true,
          title: "Pelatihan DevOps Engineering (CI/CD, Docker, Jenkins & Monitoring)",
          issuer: "IDN.ID Training Center",
          issueDate: "Okt 2026",
          validity: "Okt 2026",
          description:
            "Pelatihan praktik intensif 32 jam mencakup manajemen kode Git, kontainerisasi Docker & Compose multi-tahap, pipeline CI/CD deklaratif Jenkins, quality gate SonarQube, serta pemantauan Prometheus & Grafana.",
        },
        {
          featured: true,
          title: "Deep Learning Specialization",
          issuer: "DeepLearning.AI",
          issueDate: "Agu 2026",
          validity: "Agu 2026",
          description:
            "Arsitektur jaringan saraf tiruan, model konvolusional dan sekuensial, regularisasi, penalaan hyperparameter, serta optimasi pelatihan deep learning.",
        },
        {
          featured: false,
          title: "Belajar Dasar AI",
          issuer: "Dicoding Indonesia",
          issueDate: "Nov 2024",
          validity: "Nov 2024 - Nov 2027",
          description:
            "Konsep inti kecerdasan buatan, alur kerja supervised/unsupervised learning, dan pemetaan solusi AI.",
        },
        {
          featured: false,
          title: "Memulai Pemrograman dengan Python",
          issuer: "Dicoding Indonesia",
          issueDate: "Nov 2024",
          validity: "Nov 2024 - Nov 2027",
          description:
            "Struktur data Python, modularisasi fungsi, pemrograman berorientasi objek (OOP), dan pengujian kode dasar.",
        },
        {
          featured: false,
          title: "Belajar Dasar Data Science",
          issuer: "Dicoding Indonesia",
          issueDate: "Okt 2024",
          validity: "Okt 2024 - Okt 2027",
          description:
            "Eksplorasi data, ringkasan statistik, pembersihan data mentah, dan penyusunan laporan analitis.",
        },
        {
          featured: false,
          title: "Belajar Dasar Structured Query Language (SQL)",
          issuer: "Dicoding Indonesia",
          issueDate: "Okt 2024",
          validity: "Okt 2024 - Okt 2027",
          description:
            "Perancangan tabel relasional, kueri JOIN, penyaringan data, dan agregasi pelaporan basis data.",
        },
      ],
    },
    contact: {
      index: "06",
      title: "Kontak & Diskusi Teknis",
      subtitle:
        "Terbuka untuk posisi rekayasa DevOps, Edge AI, IoT, maupun Full-Stack serta kolaborasi riset.",
      infoTitle: "Saluran Kontak Resmi",
      emailLabel: "Email",
      phoneLabel: "WhatsApp / Telepon",
      locationLabel: "Domisili",
      locationVal: "Bekasi, Jawa Barat, Indonesia",
      affilLabel: "Pendidikan",
      affilVal: "S1 Teknik Telekomunikasi, Telkom University",
      socialTitle: "Profil & Repositori",
      formTitle: "Kirim Pesan Langsung",
      formSubtitle:
        "Pesan dikirimkan langsung ke kotak masuk saya melalui Formspree. Kolom bertanda bintang (*) wajib diisi.",
      nameLabel: "Nama Lengkap Anda *",
      emailInputLabel: "Alamat Email Anda *",
      subjectLabel: "Subjek / Posisi *",
      messageLabel: "Isi Pesan *",
      namePlaceholder: "Masukkan nama lengkap Anda",
      emailPlaceholder: "nama@perusahaan.com",
      subjectPlaceholder: "Tawaran posisi engineering atau diskusi proyek",
      messagePlaceholder: "Tuliskan rincian peran, jadwal, atau topik teknis yang ingin dibahas...",
      sendBtn: "Kirim Pesan",
      sending: "Mengirim pesan...",
      successTitle: "Pesan terkirim",
      successMsg: "Terima kasih. Pesan Anda sudah diterima dan akan segera saya balas melalui email.",
      errorTitle: "Pengiriman gagal",
      errorMsg:
        "Layanan formulir sedang tidak dapat dijangkau. Silakan kirim email ke raihan.rahmat2019@gmail.com atau hubungi via WhatsApp.",
      validationMsg: "Mohon lengkapi seluruh kolom wajib dengan format alamat email yang benar.",
    },
    footer: {
      degree: "S1 Teknik Telekomunikasi · Telkom University",
      rights: "Hak cipta dilindungi.",
    },
  },
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem("portfolio_lang") || "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    document.documentElement.lang = lang === "id" ? "id" : "en";
  }, [lang]);

  const toggleLanguage = (selectedLang) => {
    setLang(selectedLang);
    try {
      localStorage.setItem("portfolio_lang", selectedLang);
    } catch {
      // Ignore storage write errors
    }
  };

  const t = translations[lang] || translations.en;

  return (
    <LanguageContext.Provider value={{ lang, setLang: toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
