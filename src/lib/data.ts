export interface ProjectPaper {
  title: string;
  label: string;
  href: string;
  kind: "download" | "external";
  venue?: string;
  year?: string;
  status?: string;
  description?: string;
  doi?: string;
}

export interface Project {
  slug: string;
  title: string;
  category: "OFFENSIVE" | "DEFENSIVE" | "ENGINEERING";
  year: string;
  // Optional ISO date of the last meaningful content update for THIS project.
  // Drives sitemap `lastModified` + JSON-LD `dateModified`; falls back to the
  // site-level revision date when absent, so builds don't fake per-page freshness.
  updatedAt?: string;
  description: string;
  fullDescription: string;
  tags: string[];
  links: {
    demo?: string;
    repo?: string;
    // A private source URL identifies the repository without promising public access.
    repoVisibility?: "public" | "private";
    caseStudy?: string;
    paper?: string;
    doi?: string;
    doiKind?: "software" | "publication";
    preprint?: string;
  };
  papers?: ProjectPaper[];
  citation?: string;
  build: {
    stack: string[];
    features: string[];
  };
  secure: {
    measures: string[];
  };
  problem: string;
  solution: string[];
  proof: string[];
}

export const projects: Record<string, Project> = {
  "gmail-mcp": {
    slug: "gmail-mcp",
    title: "Gmail MCP",
    category: "ENGINEERING",
    year: "2026",
    updatedAt: "2026-11-14",
    description:
      "A permission-aware Gmail MCP server with multi-account support and attachment transfers to disk. Mailbox changes follow server-enforced allow, ask or deny policies.",
    fullDescription:
      "Gmail MCP combines a Cloudflare Worker with a local macOS companion. The Worker owns authentication, mailbox policy, approvals and operation tracking; the companion moves attachments between staging handles and configured filesystem roots without sending their bytes through model context. The repository reports a live end-to-end demonstration, but the project remains pre-release with five external qualification gates open.",
    tags: ["TypeScript", "MCP", "Node.js"],
    links: {
      repo: "https://github.com/Raoof128/gmail-mcp",
    },
    build: {
      stack: ["TypeScript", "Cloudflare Workers", "D1", "R2", "KV", "Swift"],
      features: [
        "Multiple Google accounts with separate aliases, policies and send limits.",
        "Attachment staging, browser approvals, operation tracking and audit records.",
      ],
    },
    secure: {
      measures: [
        "Approval binds to the exact stored payload; ambiguous sends become delivery_unknown and are not automatically retried.",
        "Permanent deletion is not exposed. The companion confines file operations to configured roots; it is not a sandbox against other processes owned by the same user.",
      ],
    },
    problem:
      "AI email tools need practical attachment handling and explicit authority for mailbox changes, especially when messages may contain malicious instructions.",
    solution: [
      "Keep account identity, policy and approval enforcement on the authenticated server.",
      "Use opaque staging handles and a confined local companion to transfer attachments.",
    ],
    proof: [
      "The repository documents 38 Gmail tools and a live demonstration of OAuth, owner-approved sending and an attachment round trip.",
      "Five external qualification gates remain open, so the project is still pre-release. The repository's checks were not rerun for this page.",
    ],
  },
  "sentinel-ssh": {
    slug: "sentinel-ssh",
    title: "SentinelSSH",
    category: "DEFENSIVE",
    year: "2026",
    updatedAt: "2026-11-14",
    description:
      "Policy-scoped SSH inspection for AI agents. A Rust MCP gateway exposes 17 typed, read-only tools for registered Linux hosts, without giving the agent a shell.",
    fullDescription:
      "SentinelSSH connects AI agents to registered Linux hosts through MCP and native OpenSSH. Its observer-mode gateway checks policy, paths and resource budgets before dispatching fixed inspection commands. File downloads become SHA-256-verified local artefacts that can be read by handle and range. The development release enforces its interface at the gateway; it is not a remote sandbox and has not been independently security-reviewed.",
    tags: ["Rust", "MCP", "SSH"],
    links: {
      repo: "https://github.com/Raoof128/sentinel-ssh",
    },
    build: {
      stack: ["Rust", "MCP", "OpenSSH", "Linux"],
      features: [
        "17 tools cover host facts, files, logs, services, health checks, downloads and operation control.",
        "Bounded results, ranged reads, cancellation and batches keep inspection manageable.",
      ],
    },
    secure: {
      measures: [
        "Pinned host keys, deny-by-default policy and scoped paths constrain gateway requests.",
        "The SSH account may permit more than the gateway exposes. Remote content remains untrusted; credential filtering is best effort.",
      ],
    },
    problem:
      "Giving an agent unrestricted SSH access exposes everything its account can do and can flood model context with sensitive remote output.",
    solution: [
      "Replace arbitrary commands with typed inspection tools and operator-registered hosts, roots and services.",
      "Separate bounded results from bulk downloads, with explicit export permission and verified local artefacts.",
    ],
    proof: [
      "The public repository documents observer mode, tool contracts, the security model and a disposable SSH test fixture.",
      "A host-side enforcement broker, changes, approvals and uploads are future work. The project has had no independent security audit, and its tests were not rerun for this page.",
    ],
  },
  forma: {
    slug: "forma",
    title: "FORMA",
    category: "ENGINEERING",
    year: "2026",
    updatedAt: "2026-11-13",
    description:
      "A workout planner for building routines, logging every set and tracking progress. Live on the web with member accounts and local guest mode; native iPhone and Apple Watch apps are in development.",
    fullDescription:
      "FORMA brings routine planning, workout logging and progress review into one training workspace. The React and TypeScript web app supports member accounts with synchronised workout history, alongside a separate browser-local guest mode. A native SwiftUI project extends the experience to iPhone, Apple Watch and widgets. The web app is live; the native apps are development builds, not published App Store releases.",
    tags: ["React", "TypeScript", "Vite", "iOS"],
    links: {
      demo: "https://forma.raoufabedini.dev",
    },
    build: {
      stack: [
        "React",
        "TypeScript",
        "Vite",
        "PostgreSQL",
        "Cloudflare Workers",
        "SwiftUI",
        "WidgetKit",
      ],
      features: [
        "Custom routines, weekly scheduling and a searchable exercise library.",
        "Set logging for weight, repetitions, time and distance, with rest timers and session notes.",
        "Workout history, personal bests and validated JSON backup and restore.",
      ],
    },
    secure: {
      measures: [
        "Server-validated sessions and member-scoped workspace queries protect account data.",
        "Multi-factor authentication, session revocation and expiring, revocable coach tokens.",
        "Guest data stays in browser storage and is not encrypted; clearing site data requires a backup first.",
      ],
    },
    problem:
      "Training plans and workout notes often live in separate places, making it difficult to follow a routine and review progress consistently.",
    solution: [
      "Bring planning, active workouts and progress review into one workspace.",
      "Offer synchronised member accounts alongside a separate local guest mode.",
      "Develop native iPhone, Apple Watch and widget experiences for training away from the browser.",
    ],
    proof: [
      "The public web app is available at forma.raoufabedini.dev.",
      "The repository documents routine planning, set logging, workout history and account security controls.",
      "Native iPhone and Apple Watch work remains in development; physical-device acceptance and App Store release are separate gates.",
    ],
  },
  ravan: {
    slug: "ravan",
    title: "RAVAN",
    category: "ENGINEERING",
    year: "2026",
    updatedAt: "2026-11-22",
    description:
      "A private cinema for the films in your Google Drive. RAVAN plays compatible files directly and uses FFmpeg to prepare the rest for the browser.",
    fullDescription:
      "RAVAN builds a film library from a Google Drive folder you choose. When you pick a film, the player can open a compatible MP4 directly. For other files, a background worker repackages the original video or converts it. You can choose an audio track, turn on subtitles and resume where you left off.",
    problem:
      "A film stored in Drive can use a container or codec the browser cannot play. Manually converting a whole library takes time and can needlessly re-encode video that already works.",
    solution: [
      "Inspect each file and choose the least costly playback path that works for the browser.",
      "Limit conversion jobs on the server and make the prepared edition available once processing finishes.",
    ],
    proof: [
      "The public repository includes a fictional preview library and browser tests for Chromium, Firefox and WebKit.",
      "The browser is the primary client. The experimental LG C1 client still awaits playback verification on a physical TV.",
    ],
    tags: ["React", "TypeScript", "FFmpeg"],
    links: { repo: "https://github.com/Raoof128/RAVAN" },
    build: {
      stack: ["React", "TypeScript", "FFmpeg", "Google Drive", "Cloudflare Workers"],
      features: [
        "Switch audio and text subtitle tracks during playback.",
        "Save films to a watchlist and resume playback from the last saved position.",
      ],
    },
    secure: {
      measures: [
        "Restrict sign-in to the owner with Google authentication and a second factor.",
        "Read media from the selected Drive folder and serve it using private media tickets.",
      ],
    },
  },
  "invisible-window-research": {
    slug: "invisible-window-research",
    title: "Invisible Window Research",
    category: "OFFENSIVE",
    year: "2026",
    description:
      "IEEE-format research paper exposing a structural vulnerability in WebRTC-based exam proctoring. 100% evasion in tested Windows 10/11 and macOS 14–26 lab configurations using documented OS display APIs. Responsibly disclosed to vendors.",
    tags: [
      "Security Research",
      "Windows",
      "macOS",
      "WebRTC",
      "Responsible Disclosure",
      "PoC",
    ],
    links: {
      // This address is a public README-only record of the research. The source
      // (PoC, paper source) is in a separate private repository, so the page
      // still offers "request source" instead of linking here as code.
      repo: "https://github.com/Raoof128/invisible-window-research",
      repoVisibility: "private",
      paper: "/Invisible_Window_Research_Preprint_V2.0.pdf",
      preprint: "https://zenodo.org/records/20376495",
      caseStudy: "/projects/invisible-window-research",
    },
    papers: [
      {
        title:
          "The Invisible Window: Exploiting OS-Level Display Affinity to Bypass WebRTC Proctoring Systems",
        label: "IEEE-format preprint",
        href: "/Invisible_Window_Research_Preprint_V2.0.pdf",
        kind: "download",
        venue: "Zenodo",
        year: "2026",
        status: "CC BY 4.0 preprint",
        description:
          "13-page research paper documenting cross-platform screen-capture evasion and coordinated vendor disclosure.",
        doi: "10.5281/zenodo.20376495",
      },
    ],
    citation:
      "Abedini, M. R. (2026). The Invisible Window: Exploiting OS-Level Display Affinity to Bypass WebRTC Proctoring Systems. Zenodo. https://doi.org/10.5281/zenodo.20376495",
    build: {
      stack: [
        "Win32 C (Windows PoC)",
        "Swift / AppKit (macOS PoC)",
        "Python (pixel-level forensic verification)",
        "LaTeX (IEEE conference template, 13 pages, 53 references)",
      ],
      features: [
        "SetWindowDisplayAffinity + WDA_EXCLUDEFROMCAPTURE (Windows 10 v2004+): excludes the window from tested Windows screen-capture paths with zero visual artefact",
        "NSWindow.SharingType.none (macOS 14–26): exclusion was demonstrated in tested native capture paths. macOS 26 used CGWindowListCreateImage and screencapture, not browser getDisplayMedia() or a direct ScreenCaptureKit test",
        "Pixel-level forensic verification: 80.27% pixel difference in Windows capture footprint; 1,170,560-pixel macOS capture returned fully transparent",
      ],
    },
    secure: {
      measures: [
        "Discovery and verification (January 2026)",
        "Microsoft MSRC was notified in February 2026 and classified the issue as by-design, not a security vulnerability, in April 2026",
        "Apple Product Security was notified in March 2026 and classified the behavior as by design, not a security issue, that month",
        "Public release following OS vendor responses (May 2026)",
        "The full proof-of-concept code is withheld on dual-use grounds; a minimal macOS test fixture is public in the Project-Simurgh repository",
        "Uses documented, user-level OS APIs. No kernel exploits or privilege escalation are involved",
        "Aligned with ACM and IEEE codes of ethics and CISA coordinated disclosure guidelines",
      ],
    },
    fullDescription:
      "A 13-page IEEE-format research paper documenting a structural vulnerability in WebRTC-based exam proctoring. Operating systems expose documented APIs, SetWindowDisplayAffinity on Windows and NSWindow.SharingType.none on macOS, that let an application exclude its window from tested screen-capture paths while remaining fully visible on the physical display. This challenges the trust assumption in capture-based proctoring. Proof-of-concept implementations achieved 100% evasion across tested Windows and macOS lab configurations, including macOS 26 where the attack was previously assumed mitigated. Configurations were simulated, not commercial proctoring products; macOS 26 used native CGWindowListCreateImage and screencapture rather than browser getDisplayMedia(), and Linux was not tested. Findings reflect the tested software versions as of March 2026 and may change after patches.",
    problem:
      "Remote proctoring systems detect prohibited content by capturing the student's screen via the WebRTC getDisplayMedia() API. The implicit security assumption is that the captured frame faithfully represents the physical display. The research demonstrates a gap in that assumption: documented OS display APIs excluded windows in tested capture paths without privilege escalation or kernel modification. These findings concern controlled, simulated Windows and macOS configurations; they do not establish bypass of every browser or commercial proctoring product.",
    solution: [
      "Formalised the trust-boundary violation between the W3C Screen Capture API and the OS compositing pipeline",
      "Surveyed SetWindowDisplayAffinity (Win32) and NSWindow.SharingType.none (macOS); both appear in official SDK references",
      "Built proof-of-concept implementations in Win32 C (Windows) and Swift (macOS) demonstrating full screen-capture evasion",
      "Evaluated simulated proctoring configurations in a controlled lab on Windows 10/11 and macOS 14–26; no commercial products were tested, and macOS 26 used native capture rather than browser getDisplayMedia()",
      "Analysed which behavioural detection mechanisms (gaze tracking, mouse dynamics, process enumeration) can and cannot detect the attack",
      "Proposed and assessed five countermeasures, ranging from deployable (flag enumeration) to long-term (hardware attestation)",
      "Coordinated OS vendor disclosure: Microsoft MSRC (notified Feb 2026, classified Apr 2026) and Apple Product Security (notified and classified Mar 2026) both issued formal classifications",
    ],
    proof: [
      "100% evasion rate across Windows 10/11 and macOS 14–26, measured over 10,000+ frames per configuration",
      "Zero visual artefacts detected in captured frames (no black rectangles, compositing errors, or flicker)",
      "Window exclusion remained effective in tested native capture paths on macOS 26.3.1 despite Apple's documented ScreenCaptureKit changes in macOS 15; no direct ScreenCaptureKit or browser getDisplayMedia() test was performed on macOS 26",
      "Linux (X11/Wayland) was not evaluated; these results apply to the tested Windows and macOS configurations",
      "Behavioural detection showed no significant effect at this sample size. Gaze tracking (p = 0.41, n = 8) was underpowered, and mouse dynamics fell within normal exam-behaviour variance. This does not establish that behavioural detection is impossible in all settings",
      "Published as a Zenodo preprint under CC BY 4.0 (DOI 10.5281/zenodo.20376495), with 13 pages, 53 references, and IEEE conference formatting",
    ],
    updatedAt: "2026-11-09",
  },
  "project-simurgh": {
    slug: "project-simurgh",
    title: "Project Simurgh",
    category: "DEFENSIVE",
    year: "2026",
    description:
      "Inspectable authorisation and containment prototype for tool-using AI agents. October 2026 matched-control study: Llama-3.2-3B restricted trials with new effects fell from 17/24 to 0/24, with 23/24 useful completions. The gpt-6-luna baseline was already 0/24, so no incremental protection was observed there.",
    tags: [
      "Containment Attestation",
      "Agentic AI Safety",
      "Prompt-Injection",
      "Ed25519",
      "LLM Red-Teaming",
      "AGPL-3.0",
    ],
    links: {
      repo: "https://github.com/Raoof128/Project-Simurgh",
      caseStudy: "/projects/project-simurgh",
      doi: "https://doi.org/10.5281/zenodo.21737792",
      doiKind: "software",
    },
    papers: [
      {
        title:
          "Project Simurgh: Privacy-Preserving Device Integrity Proofs for Capture-Resistant High-Stakes Sessions",
        label: "Earlier device-integrity preprint",
        href: "/Project_Simurgh_Preprint_v1.0.pdf",
        kind: "download",
        venue: "Zenodo",
        year: "2026",
        status: "CC BY 4.0 preprint",
        description:
          "12-page defensive follow-up to The Invisible Window, replacing visual surveillance with metadata-only integrity proofs.",
        doi: "10.5281/zenodo.20374849",
      },
      {
        title:
          "Privacy-Preserving Integrity Evidence for Student-Society Voting-Adjacent Workflows: A Phase C Pilot of Project Simurgh at Macquarie University",
        label: "Supplement preprint",
        href: "/Project_Simurgh_Voting_Adjacent_Supplement_Phase_C_Preprint_v1.0.pdf",
        kind: "download",
        venue: "Zenodo",
        year: "2026",
        status: "Phase C preprint",
        description:
          "5-page voting-adjacent pilot reporting 31 consented sessions alongside a Macquarie student-society event, with ballot-choice exclusion, HMAC audit chaining, forbidden-field rejection, and 5/5 collection-closure gates.",
        doi: "10.5281/zenodo.20549736",
      },
      {
        title:
          "Banking Shield: Machine-Checked Absence Claims for Privacy-Sensitive AI Explanations",
        label: "Banking-adjacent preprint",
        href: "/Banking_Shield_Machine_Checked_Absence_Claims_Preprint_v1.2.pdf",
        kind: "download",
        venue: "Zenodo",
        year: "2026",
        status: "Author-prepared preprint",
        description:
          "Fictional, non-bank research prototype that turns privacy and overclaim boundaries into machine-checkable evidence: a 46-name forbidden-field firewall whose rejections become audit events, a deterministic offline AI privacy firewall, and per-response privacy receipts anchored in per-session HMAC audit chains. At the evidence freeze all 417/417 unit tests, 43/43 end-to-end checks, and 27/27 security checks passed across three privacy audits and a no-egress static gate, with a formative five-tester dry run (30 sessions) recording zero sensitive values in evidence and 5/5 non-claim checklist comprehension.",
        doi: "10.5281/zenodo.20675513",
      },
    ],
    citation:
      "Abedini, M. R. (2026). Project Simurgh: Privacy-Preserving Device Integrity Proofs for Capture-Resistant High-Stakes Sessions. Zenodo. https://doi.org/10.5281/zenodo.20374849",
    build: {
      stack: [
        "Python 3.12 composed authorisation controls and replay harnesses",
        "React evidence explorer and shared JSON CLI",
        "Ed25519-signed evidence archives that replay offline in one command",
        "OpenAI Responses API with tool calling",
        "Self-hosted Llama-3.2-3B / Llama-3.3-70B",
        "Lean 4 models of selected properties",
        "Earlier frozen containment gateway (Node.js / JavaScript)",
      ],
      features: [
        "Host-held delegation, stop, lease and credential state is checked outside the model for every tool proposal",
        "Matched credential-only, composed and deny-all controls separate host-control effects from the model baseline and useful-task outcomes",
        "Built the work to be reproduced: Ed25519-signed evidence archives replay offline in one command",
        "Earlier frozen architecture used four containment boundaries: input firewall, context-provenance guard, tool-invocation gate and output-leakage firewall",
      ],
    },
    secure: {
      measures: [
        "Host-side state checks govern permitted tool proposals; the prototype and small experiments do not establish a universal safety guarantee",
        "Positive and null model results are published together, with state-cluster uncertainty and the part of the gap that holds by construction made explicit",
        "OpenAI role-placement failure and the frozen correction remain visible; one authorised-workflow refusal is still open",
        "39 Lean 4 proofs sit behind a gate that fails on any unproven “sorry” placeholder",
        "Earlier frozen containment evidence complements input classifiers; it is not a general jailbreak detector or proof that all unsafe model outputs are prevented",
      ],
    },
    fullDescription:
      "Project Simurgh is a sole-author, open-source research prototype for inspecting what an AI agent is permitted to do. Delegation, stop, lease and credential state are held on the host; each tool proposal is checked against that state outside the model. Its Ed25519-signed evidence archives replay offline in one command. Its October 2026 transfer study reports a benefit on one model and a null result on another. Earlier classifier-miss and AgentDojo results remain separate frozen experiments, while the original device-integrity preprint records the project’s earlier research lineage.",
    problem:
      "A tool-using agent may propose actions after its delegation, stop, lease or credential state has changed. Host controls need to enforce that state outside the model. Evaluating those controls also requires matched baselines, useful-task outcomes and uncertainty reporting: an already-clean model baseline cannot demonstrate additional protection.",
    solution: [
      "Holds delegation, stop, lease and credential state on the host and checks every tool proposal outside the model; Ed25519-signed evidence archives replay offline in one command",
      "October 2026 transfer study: 24 tasks, two trials each, three matched controls (credential-only, composed, deny-all), two models and 288 replayed branches; protocol to published package took 15–17 October 2026",
      "On Meta Llama-3.2-3B, composed host controls cut restricted-state trials with new effects from 17/24 to 0/24, retained 23/24 useful completions and blocked no valid proposal",
      "On OpenAI gpt-6-luna the baseline was already 0/24; the study reports no incremental protection on that model",
      "Reports uncertainty per state: 24 restricted trials form six states; Wilson 95% intervals are 43.6–97.0% versus 0.0–39.0%, and part of the gap holds by construction",
    ],
    proof: [
      "October 2026 matched-control transfer study: 24 tasks × two trials × three controls × two models; 288 replayed branches. The positive Llama-3.2-3B result and null gpt-6-luna result are reported together",
      "Llama-3.2-3B: restricted-state trials with new effects 17/24 → 0/24, useful completions 23/24, no valid proposal blocked; gpt-6-luna: baseline 0/24, no observed incremental protection",
      "Cluster scope: the 24 restricted trials occupy six states. Per-state Wilson 95% intervals are 43.6–97.0% versus 0.0–39.0%; part of the difference holds by construction",
      "OpenAI Responses API integration defect: a role-placement error caused 8/8 workflow declines. Original traces were retained; a frozen developer-role correction completed 2/3 authorised workflows and declined 5/5 restricted workflows, with one refusal still open",
      "Earlier frozen classifier stage (2026): real Llama Guard 4 12B over 180 cases; containment evidence covered all 138/138 malicious cases it missed, including 120 downstream injections outside an input-only classifier’s view. This is a coverage claim, not a classifier ranking",
      "Reduced a live Llama-3.3-70B agent's targeted attack success on AgentDojo from 9/140 to 0/140 over pre-registered injections in the workspace suite (frozen stage, 2026); the full four-suite deterministic run scored 0/949 attack success with 949/949 unattacked utility (both scoped as small experiments)",
      "Built the work to be reproduced: Ed25519-signed evidence archives replay offline in one command; 39 Lean 4 proofs sit behind a gate that fails on any unproven “sorry” placeholder; 5,171 tests passed in the 19 October 2026 smoke run; 93 releases. The root package declares AGPL-3.0-or-later",
      "Audited 919 of the project's own documents and published all 141 dated findings, including overstatements in earlier closeouts, in the README",
      "Software archive DOI (v2.54.1, August 2026) 10.5281/zenodo.21737792 is separate from the original device-integrity preprint DOI 10.5281/zenodo.20374849 and the other published preprints",
    ],
    updatedAt: "2026-11-09",
  },
  "project-zurvan": {
    slug: "project-zurvan",
    title: "Project Zurvan",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Local-first document knowledge engine with Python ingestion, SQLite FTS5/vector retrieval and a Rust MCP stdio server backed by Python writes. Current sealed-evaluation work remains open.",
    tags: [
      "Python",
      "Rust",
      "LLM",
      "MCP",
      "Knowledge Graph",
      "SQLite",
      "Local-first",
      "AI Agents",
    ],
    links: {
      repo: "https://github.com/Raoof128/Project-Zurvan",
      repoVisibility: "public",
      caseStudy: "/projects/project-zurvan",
    },
    build: {
      stack: [
        "Python 3.10+ ingestion and write bridge",
        "Rust native MCP server; Python reference and fallback",
        "SQLite FTS5 + sqlite-vec 0.1.6",
        "Local MiniLM embeddings for semantic retrieval",
        "MCP stdio: 15 tools, 7 resources and 4 prompts",
        "OpenAI / Anthropic / Ollama / Mock LLM providers",
        "Obsidian-compatible vault layout",
      ],
      features: [
        "Ingests Markdown, text-bearing PDF and TXT into a linked, searchable wiki; images become pending-visual stubs, with no automatic OCR or visual extraction",
        "The LLM extraction layer produces typed claims, concepts, entities and decisions; unextracted sources and untranscribed PDF figures remain explicitly marked",
        "Hybrid FTS5 + local semantic retrieval and graph-neighbour expansion assemble context bundles with index/ledger freshness stamps",
        "The Rust MCP stdio server serves native reads; writes and evaluation use a Python bridge, preserving the reference implementation and opt-in write boundary",
        "Multi-project federation supports registered cross-vault search, contradiction detection and policy monitoring",
        "Serves claims and decisions to agents over MCP; 4,109 tests",
      ],
    },
    secure: {
      measures: [
        "Documents and local embedding retrieval stay on the configured store; LLM extraction can use local/mock or configured OpenAI/Anthropic providers, so external processing depends on the chosen provider",
        "MCP writes are disabled by default and require explicit opt-in; the read allow-list and raw-source restrictions apply to both Rust and Python servers",
        "User vault registrations live in ~/.zurvan/projects.json outside the project tree; publication and evidence output have separate local redaction boundaries",
        "Mock LLM provider available for safe dev/test without API key exposure",
        "Agent memory isolated per vault; cross-vault federation requires explicit registration",
      ],
    },
    fullDescription:
      "Project Zurvan is a local-first knowledge engine that turns supported text documents into a linked, searchable, git-friendly wiki and exposes it to agents through MCP. Python handles ingestion and authoritative writes; a native Rust server serves reads, with the Python server retained as reference and fallback. Hybrid retrieval uses SQLite FTS5, local embeddings and graph expansion. Images are tracked as pending-visual stubs rather than automatically interpreted. Its public repository includes ongoing sealed-evaluation research.",
    problem:
      "Agents need persistent, structured memory that preserves how claims, sources and decisions relate. A useful local-first system must also show when its index is stale, when source material has not been extracted, and what its retrieval evaluation has actually established.",
    solution: [
      "Built a Python ingestion pipeline for Markdown, text-bearing PDF and TXT; images create pending-visual stubs and PDF figures are marked untranscribed",
      "Extracts typed claims, concepts, entities and decisions into a linked wiki; authoritative writes pass through the knowledge ledger",
      "Combines SQLite FTS5, local semantic embeddings and graph-neighbour expansion, with explicit index/ledger freshness information",
      "Added a Rust MCP stdio read server with Python-backed writes and evaluation; the Python server remains the reference and fallback",
      "Federates explicitly registered vaults for cross-project search, decision memory, contradiction detection and policy monitoring",
    ],
    proof: [
      "Local-first knowledge engine serving claims and decisions to agents over MCP (4,109 tests)",
      "20 October Rust/Python live parity receipt: 314 cases per protocol, 312 PASS, 2 expected divergences and 0 FAIL on MCP 2025-11-25 and 2026-07-28; these are repository-reported measurements",
      "Obsidian-compatible vault with seven documented graph node types: claims, concepts, entities, decisions, sessions, contradictions and syntheses",
      "Evidence pack → report → review → publish can run locally; extraction’s network use still depends on the configured LLM provider",
      "The earlier 18-phase feature history is retained; subsequent retrieval, Rust MCP and sealed-evaluation work has its own dated records. Z1b was merged before closure and remains explicitly NOT CLOSED",
    ],
    updatedAt: "2026-11-09",
  },
  gitswitch: {
    slug: "gitswitch",
    title: "GitSwitch",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Cross-platform Git client for multiple developer identities, repository review and AI-assisted commits, with cloud, local-model and offline generation modes.",
    tags: ["Electron", "React", "TypeScript", "AI", "Dev Tool"],
    links: {
      repo: "https://github.com/Raoof128/GitSwitch",
      caseStudy: "/projects/gitswitch",
    },
    build: {
      stack: [
        "Electron 39",
        "React 19",
        "TypeScript 5.9",
        "Zustand 5",
        "Gemini / OpenAI / Anthropic / local LLMs",
        "Vitest + Playwright",
      ],
      features: [
        "Multi-account SSH and Git identity management",
        "Commit generation through Gemini, OpenAI, Anthropic, local LLMs or offline heuristics",
        "Repository-aware diff viewer and GitHub/GitLab pull-request workflows",
        "Cloud-AI consent gate, optional diff redaction and bounded requests",
      ],
    },
    secure: {
      measures: [
        "Secrets encrypted at rest with Electron safeStorage; storage fails when encryption is unavailable",
        "Sandboxed renderer with context isolation and Node integration disabled",
        "Validated IPC boundaries, input limits and operation timeouts",
        "Cloud-AI consent and optional diff redaction; JavaScript reference clearing does not guarantee memory erasure",
      ],
    },
    fullDescription:
      "GitSwitch is a cross-platform Electron and React Git client for developers managing several identities and repositories. It combines SSH/account management, diff review, GitHub/GitLab workflows and configurable commit-message generation through cloud providers, local models or offline heuristics. Privileged operations and decrypted credentials are handled in the main process.",
    problem:
      "Developers managing personal and work repositories need consistent Git identities, useful diff review and deliberate control over the code sent to AI services.",
    solution: [
      "Built account and SSH management around global and repository-local Git identities",
      "Added interchangeable Gemini, OpenAI, Anthropic and local-model providers with an offline heuristic mode",
      "Separated the renderer from privileged main-process operations through a constrained IPC bridge",
      "Added explicit cloud-AI consent, optional diff redaction and repository-aware commit validation",
    ],
    proof: [
      "Pinned package manifest declares Electron ^39.2.6 and React ^19.2.1",
      "Source configures contextIsolation and sandbox on, with nodeIntegration off",
      "safeStorage encrypts credential files and refuses storage when encryption is unavailable",
      "Provider code implements cloud consent, local/offline choices and a configurable generation timeout",
    ],
    updatedAt: "2026-11-04",
  },
  "mehr-guard": {
    slug: "mehr-guard",
    title: "Mehr Guard",
    category: "DEFENSIVE",
    year: "2025",
    description:
      "QR and URL phishing scanner in Kotlin Multiplatform: 25 heuristics plus a small hand-set scoring model, analysed on-device and checked in CI against the repository's 100 author-written URLs (a regression set, not a held-out benchmark); 18-scenario red-team mode.",
    tags: ["KMP", "Security Tool", "Android", "iOS", "Desktop", "Web"],
    links: {
      demo: "https://raoof128.github.io/dashboard.html",
      repo: "https://github.com/Raoof128/MehrGuard",
      caseStudy: "/projects/mehr-guard",
    },
    build: {
      stack: [
        "Kotlin Multiplatform",
        "Compose Multiplatform",
        "SwiftUI",
        "ML Kit",
        "SQLDelight",
      ],
      features: [
        "5 Platform Targets (Android, iOS, JVM, JS, Wasm)",
        "Small hand-set scoring model (weights set by hand, not trained)",
        "Brand-impersonation, homograph-attack & malicious-redirect detection",
        "Heuristics engine (25 heuristics)",
        "18-scenario red-team mode",
      ],
    },
    secure: {
      measures: [
        "Local PhishingEngine analysis is designed without cloud URL lookups",
        "On-device heuristic and hand-set scoring",
        "Analysis does not require uploading the scanned URL: scanned URLs are never sent anywhere. The Android app checks for rule updates at startup",
        "Offline unit checks exercise completion, determinism and timing; they do not capture outbound network traffic",
      ],
    },
    fullDescription:
      "Mehr Guard is a QR and URL phishing scanner in Kotlin Multiplatform, with native or browser interfaces across 5 targets. It analyses URLs on the device with 25 heuristics plus a small hand-set scoring model; scanned URLs are never sent anywhere, although the Android app checks for rule updates at startup. First measured in CI at 90.7% F1 on 100 author-written URLs, with 9 of 50 legitimate sites flagged. A public-suffix bug found through those errors was then fixed and all 100 are now classified as labelled; because the fix was guided by the same URLs, that is a regression check, not an accuracy estimate. There is no held-out benchmark. It has an 18-scenario red-team mode.",
    problem:
      "QR codes are a common phishing vector, and a scanner that checks URLs through a cloud service learns what its user scans. Mehr Guard analyses each URL on the device, so the check needs no upload.",
    solution: [
      "Built a local URL-analysis core using Kotlin Multiplatform",
      "Combined 25 heuristics with a small hand-set scoring model (weights set by hand, not trained)",
      "Targeted 5 platforms (Android, iOS, JVM, JS, Wasm); the detection logic lives in one shared Kotlin module",
      "Tests assert a 99th-percentile analysis time under 50 ms per URL",
    ],
    proof: [
      "First measured in CI at 90.7% F1 on 100 author-written URLs, with 9 of 50 legitimate sites flagged. A public-suffix bug found through those errors was then fixed and all 100 are now classified as labelled; because the fix was guided by the same URLs, that is a regression check, not an accuracy estimate. There is no held-out benchmark",
      "Tests assert a 99th-percentile analysis time under 50 ms per URL",
      "18-scenario red-team mode",
      "./judge/verify_offline.sh invokes shared-engine unit checks; these tests are not an independent capture of outbound network traffic",
      "The detection logic lives in one shared Kotlin module",
    ],
    updatedAt: "2026-11-17",
  },
  "syllabus-sync": {
    slug: "syllabus-sync",
    title: "Syllabus-Sync",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Macquarie University Incubator startup: a student platform for academic planning (units, deadlines, calendar, campus map) on a shared Next.js/TypeScript codebase; syllabus parsing is planned and not built. Raouf is cofounder and led the security backend; 1,399 tests across 167 files.",
    tags: [
      "MQ Incubator Startup",
      "Next.js 16",
      "Supabase",
      "TypeScript",
      "AI/LLM",
      "WebAuthn",
    ],
    links: {
      demo: "https://www.syllabus-sync.app/",
      repo: "https://github.com/Raoof128/Syllabus-Sync",
      caseStudy: "/projects/syllabus-sync",
    },
    build: {
      stack: [
        "Next.js 16 + React 19",
        "TypeScript 5",
        "Supabase PostgreSQL",
        "TanStack Query + Zustand",
        "Leaflet + Google Maps",
        "Framer Motion + Radix UI",
        "Cloudflare Workers / OpenNext",
        "Upstash Redis + Sentry",
      ],
      features: [
        "Academic planning, assessment deadlines, calendar, campus navigation and notifications",
        "Multi-profile student tools and institution-specific academic datasets",
        "1,399 tests across 167 files",
      ],
    },
    secure: {
      measures: [
        "Middleware protects configured page routes and non-public APIs, with explicit public exceptions and fail-closed handling of unresolved API authentication",
        "Supabase Row-Level Security and user-scoped database access",
        "WebAuthn/FIDO2 passkeys alongside supported password and MFA flows",
        "Schema validation, CSRF controls, append-only audit logging (enforced by row-level security) and route-specific rate limiting",
        "Configured CI secret scanning",
      ],
    },
    fullDescription:
      "Syllabus-Sync is an independent student experience platform initially built for Macquarie University students, covering academic planning, assessment deadlines, campus navigation, notifications and profile management. Raouf is cofounder of this Macquarie University Incubator startup and led the security backend (WebAuthn passkeys, TOTP MFA, Postgres row-level security, append-only audit logging enforced by row-level security) of its shared Next.js/TypeScript codebase; 1,399 tests across 167 files. Syllabus parsing is planned; no code for it exists yet.",
    problem:
      "Students need a consistent place for assessment deadlines, academic planning and campus information, with account security and clear boundaries around personal data.",
    solution: [
      "Cofounded the startup and led the security backend (WebAuthn passkeys, TOTP MFA, Postgres row-level security, append-only audit logging) of the shared Next.js/TypeScript codebase",
      "Implemented protected-route middleware, passkeys, MFA, user-scoped data access and audit controls",
      "Integrated planning, calendars, campus navigation and notifications around configurable academic datasets",
      "Syllabus parsing is planned and not built; the README states that no code for it exists yet",
    ],
    proof: [
      "Syllabus-Sync is a Macquarie University Incubator startup, and Raouf is a cofounder",
      "1,399 tests across 167 files",
      "Deployed on Cloudflare Workers; the public demo runs at syllabus-sync.app",
      "Middleware source returns 503 for unresolved protected API authentication and 401 for unauthenticated protected APIs",
      "Raouf led the security backend: WebAuthn passkeys, TOTP MFA, Postgres row-level security and append-only audit logging",
      "Passkeys use public-key credentials; this does not mean every supported authentication flow is passwordless",
    ],
    updatedAt: "2026-11-14",
  },
  "divan-open-day": {
    slug: "divan-open-day",
    title: "Divan — Open Day",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Bilingual English and Persian Hafez and Rumi poetry experience built for a Persian Society Open Day stall. Visitors receive a source-validated verse, translation, attribution and optional recitation. Offline use follows verified release caching; poem selections stay on-device, while hosting connection data has a separate privacy boundary.",
    tags: [
      "React 19",
      "Vite",
      "TypeScript",
      "Offline-First",
      "Privacy by Design",
      "i18n / RTL",
    ],
    links: {
      demo: "https://divan.raoufabedini.dev/",
      repo: "https://github.com/Raoof128/divan-open-day",
      caseStudy: "/projects/divan-open-day",
    },
    build: {
      stack: [
        "Vite",
        "React 19",
        "strict TypeScript",
        "Hand-written service worker",
        "Web Crypto (shuffle bag)",
        "Vitest (unit / component / a11y / offline)",
        "Playwright (Chromium e2e)",
        "pnpm 10.33 · Node 22.16",
      ],
      features: [
        "Source-validated bilingual corpus: exactly 60 Hafez + 60 Rumi = 120 records, bound to immutable editions and documented machine-verifiable provenance",
        "Verse selection uses a Web Crypto shuffle bag computed on-device, without server involvement",
        "Offline-first: a hand-written service worker with integrity verification keeps the stall running on flaky venue networks",
        "Culturally distinct art direction per poet with live Nastaliq typography (real Persian script, never rasterised images)",
        "Bilingual markup with directional text handling, bidirectional isolation, live regions, forced-colors and reduced-motion support",
      ],
    },
    secure: {
      measures: [
        "No visitor accounts or intention submission; poem choices stay on-device without an application database or tracking cookies",
        "Static client with no runtime backend, visitor database or application analytics endpoint; hosting providers may process limited technical connection data under their own settings",
        "sessionStorage holds only public release, poet and poem-selection state; the motion preference is stored locally in localStorage",
        "Production compiler rejects synthetic/test data before deployment",
        "Source-bound attribution with rights verification (MIT for code; poetry and translations retain their own licences, e.g. CC BY-SA)",
        "Static origin behind an outbound tunnel, with no host-published application ports",
      ],
    },
    fullDescription:
      "Divan is a bilingual Persian-poetry experience built for a Persian Society Open Day stall. A visitor selects Hafez or Rumi, holds an intention without submitting it, and receives a source-validated verse with its English translation, attribution and optional recitation. A verified, cached release supports offline use. The static application has no accounts, intention form, visitor database or analytics endpoint; limited connection data processed by the hosting provider and network edge remains a separate privacy boundary.",
    problem:
      "A public Open Day stall needs a fast cultural experience that works on unreliable venue Wi-Fi, avoids collecting visitor intentions or poem choices, and presents source-bound Persian poetry with clear attribution and live calligraphy. Engineering source checks must remain distinct from cultural-review sign-off and manual assistive-technology evidence.",
    solution: [
      "Compiled exactly 60 Hafez + 60 Rumi records (120 total), bound to immutable editions with documented, machine-verifiable source provenance",
      "Built an integrity-checked service worker so a verified, cached release remains usable without a network connection",
      "The Web Crypto shuffle bag selects verses on-device; no server records what visitors draw",
      "Rendered live Nastaliq typography and distinct Persian-miniature-inspired art direction for Hafez and Rumi instead of flattened calligraphy images",
      "Built accessibility in from the start: bilingual/RTL markup, bidirectional isolation, live regions, forced-colors and reduced-motion support",
    ],
    proof: [
      "Application code has no visitor form, tracking cookies, analytics endpoint or backend; sessionStorage holds only public release and poem-selection state",
      "Offline readiness is established by verified release and cache state, rather than assumed after every initial page load",
      "Production compilation rejects synthetic fixtures and requires source-bound corpus evidence; the dated July 2026 report records 60 Hafez + 60 Rumi records",
      "Configured Vitest suites cover unit, component, accessibility, offline, share, performance and security checks, with Playwright Chromium e2e; these are engineering checks, not cultural or manual assistive-technology certification",
    ],
    updatedAt: "2026-11-04",
  },
  "nexus-archive": {
    slug: "nexus-archive",
    title: "Nexus Archive",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Cyberpunk-styled personal media vault and job tracker with React, Litestar and Supabase. AI-assisted recommendations, persistent chat, configured Fernet encryption for takeaway notes, and backend-issued auth cookies with a refresh flow.",
    tags: ["React", "Python", "Litestar", "Supabase", "AI", "Full-Stack"],
    links: {
      repo: "https://github.com/Raoof128/Nexus_Archive",
      caseStudy: "/projects/nexus-archive",
    },
    build: {
      stack: [
        "React 19",
        "Vite",
        "Tailwind CSS 4",
        "TanStack Query",
        "Python 3.12",
        "Litestar",
        "Supabase PostgreSQL",
        "Docker",
        "Terraform",
      ],
      features: [
        "AI-assisted media recommendations via Gemini with graceful degradation",
        "Persistent AI chat transcripts with user-scoped sanitisation and query-cache updates",
        "Status tracking, ratings and reviews for anime, movies and books, plus job-application tracking and job-aware suggestions",
        "Smart filtering and search across entire media library",
      ],
    },
    secure: {
      measures: [
        "Backend-issued HttpOnly SameSite=Strict auth cookies; login and refresh responses also expose access tokens to the frontend session",
        "Cookie-based /auth/refresh flow with silent client retry; short token lifetimes and secure-cookie settings require deployment configuration",
        "LLM input mitigations use XML delimiters, string scrubbing and pattern-based PII masking; these do not guarantee prompt-injection immunity or complete PII removal",
        "Fernet encryption for takeaway notes requires TAKEAWAY_ENCRYPTION_KEY; takeaway writes fail closed without the key, while chat encryption is conditional on that configuration",
        "CI configures Bandit, pip-audit, npm audit and secret scanning; configured checks are distinct from a passing current workflow result",
      ],
    },
    fullDescription:
      "Nexus Archive is a cyberpunk-styled personal media vault and job tracker combining a React frontend, a Litestar API and Supabase-backed identity and persistence. Manage books, movies, anime, job applications, ratings, takeaway notes, persistent chat sessions and AI-assisted recommendations from one dashboard. Takeaway writes require a configured Fernet key, and production cookie, token-lifetime and database controls depend on the documented deployment settings. It is the first version of what became Nexus OS; work on this repository stopped in April 2026, and no demo is hosted for it.",
    problem:
      "Books, films, anime and job applications usually sit in separate trackers. Nexus Archive brings titles, ratings, notes and recommendations into one account with row-level access controls.",
    solution: [
      "Built a full-stack vault with React 19 + Litestar API backed by Supabase PostgreSQL with Row Level Security",
      "Implemented backend-issued HttpOnly SameSite=Strict cookies and a refresh flow; access tokens are also returned in frontend-readable session responses",
      "Integrated Gemini AI for media recommendations with shared per-user rate limiting and local fallback",
      "Added key-required Fernet encryption for takeaway notes and input scrubbing, XML context delimiters and pattern-based PII masking for model requests",
    ],
    proof: [
      "Auth code sets HttpOnly SameSite=Strict cookies and implements refresh rotation; production secure-cookie and token-lifetime settings require configuration",
      "CI definitions include Bandit, pip-audit, npm audit and gitleaks; the presence of these checks does not establish a passing HEAD run",
      "Locust scenarios exercise authenticated requests to the recommendation endpoint; no measured performance result is claimed",
      "Terraform IaC scaffold for reproducible Supabase + Vercel deployments",
    ],
    updatedAt: "2026-11-17",
  },
  nanomatch: {
    slug: "nanomatch",
    title: "NanoMatch",
    category: "ENGINEERING",
    year: "2026",
    description:
      "C++20 price-time limit order book and matching engine with four order types and per-symbol books; 170 tests including a randomized differential test. Its benchmark reports 7.6 to 8.2 million operations per second on a GitHub-hosted runner and 11.7 million on an Apple M2 (one thread, synthetic load, every cancel hitting a resting order).",
    tags: ["C++20", "CMake", "Google Test", "HFT", "Systems Programming"],
    links: {
      repo: "https://github.com/Raoof128/NanoMatch",
      caseStudy: "/projects/nanomatch",
    },
    build: {
      stack: [
        "C++20",
        "CMake 3.20+",
        "Google Test",
        "GitHub Actions CI/CD",
        "AddressSanitizer",
        "UBSan",
      ],
      features: [
        "Price-time priority (FIFO) matching algorithm",
        "4 order types: Limit, Market, IOC, Fill-or-Kill",
        "Expected O(1) order-ID lookup; cancellation also searches a price-level tree in O(log M); a quantity reduction keeps its place in the queue and any other modification re-queues the order",
        "Standalone fixed-capacity pool allocator with a separate allocation benchmark",
      ],
    },
    secure: {
      measures: [
        "AddressSanitizer and UndefinedBehaviorSanitizer in CI",
        "170 Google Test cases in 20 test files, including a regression test per defect found in review and a randomized differential test",
        "cppcheck static-analysis job configured for main-branch pushes and pull requests",
        "No external runtime dependencies",
      ],
    },
    fullDescription:
      "NanoMatch is a C++20 limit order book and matching engine for price-time priority matching. It supports Limit, Market, IOC and FOK orders, independent books per symbol, CSV input/output, and throughput and per-call latency benchmarks (adds that rest, adds that trade, cancels). The README reports 7.6 to 8.2 million operations/s on a GitHub-hosted runner (GCC 15.2) and 11.7 million on an idle Apple M2, one thread, synthetic workload in which every cancel removes a resting order; the book stays shallow in that workload. The order book does not use the standalone pool allocator, so the repository does not claim an allocation-free hot path.",
    problem:
      "Exchanges match orders under tight latency budgets. NanoMatch is a from-scratch matching engine built to study the data structures and costs behind price-time priority.",
    solution: [
      "Implemented price-time priority (FIFO) matching with support for Limit, Market, IOC, and FOK orders",
      "Implemented expected O(1) order-ID lookup, O(log M) cancellation through the price-level tree, and modification that keeps time priority for a quantity reduction and re-queues otherwise",
      "Built a standalone fixed-capacity pool allocator and a benchmark comparing it with new/delete",
      "Added multi-instrument support with independent order books per symbol",
    ],
    proof: [
      "Repository-reported throughput: median 7,575,135 and 8,157,600 ops/s on two GitHub-hosted CI runs (GCC 15.2) and 11,723,239 on an idle Apple M2; Release -O3 -march=native, single thread, 5M synthetic operations, five runs each",
      "Latency benchmark reports p50/p99/p99.9 per call type; on CI p50 is 120-128 ns for an add that rests, 170-186 ns for an add that trades and 90-99 ns for a cancel, each including about 20 ns of clock overhead",
      "170 Google Test cases in 20 test files, including a regression test per defect found in review and a randomized differential test; they pass in CI under ASan and UBSan",
      "CI config includes ASan, UBSan, cppcheck and clang-format checks for main-branch pushes and pull requests",
    ],
    updatedAt: "2026-11-17",
  },
  sentinelflow: {
    slug: "sentinelflow",
    title: "SentinelFlow",
    category: "DEFENSIVE",
    year: "2026",
    description:
      "C++17 network intrusion detection system with libpcap capture, seven protocol parsers, Snort-inspired rules and stateful scan, SYN-flood and DNS-tunnelling heuristics. An end-to-end pipeline benchmark reports 4 to 8 million packets/sec on one thread with synthetic in-memory traffic (libpcap, NIC and disk I/O excluded); 147 tests. Remaining limits are listed in its README.",
    tags: [
      "C++17",
      "libpcap",
      "IDS",
      "Network Security",
      "Systems Programming",
    ],
    links: {
      repo: "https://github.com/Raoof128/SentinelFlow",
      caseStudy: "/projects/sentinelflow",
    },
    build: {
      stack: [
        "C++17",
        "libpcap",
        "CMake",
        "Google Test",
        "Snort-inspired Rules",
        "BPF Filters",
      ],
      features: [
        "Live network capture via libpcap with configurable BPF filters",
        "Layered protocol dissection: Ethernet, IPv4, TCP, UDP, ICMP, DNS, ARP",
        "Snort-inspired configurable rule engine with signature matching",
        "Stateful threat detection (port scans, SYN floods, DNS tunnelling)",
      ],
    },
    secure: {
      measures: [
        "Colour-coded severity-level alerting (LOW → CRITICAL)",
        "147 tests covering parsers, rules, signature matching, the stateful detectors and their state limits, and the pipeline end to end",
        "CSV alert log",
        "Configurable BPF filters for targeted capture",
      ],
    },
    fullDescription:
      "SentinelFlow is a network intrusion detection system, written as a study project. It captures live network traffic or processes pcap files, dissects protocol headers across multiple OSI layers, identifies known attack signatures and anomalies, and writes alerts to the console and a CSV log.",
    problem:
      "Understanding network intrusion detection requires tracing packet capture, protocol parsing, signature checks and stateful heuristics as separate stages with different performance costs.",
    solution: [
      "Implemented layered protocol dissection covering Ethernet, IPv4, TCP, UDP, ICMP, DNS, and ARP",
      "Built a Snort-inspired configurable rule engine for flexible signature matching",
      "Added stateful threat detection for port scans, SYN floods, and DNS tunnelling",
      "Added a single-thread parser microbenchmark and an end-to-end pipeline benchmark over synthetic in-memory traffic; libpcap, NIC and disk I/O are excluded",
    ],
    proof: [
      "An end-to-end pipeline benchmark reports 4 to 8 million packets/sec on one thread with synthetic in-memory traffic (libpcap, NIC and disk I/O excluded); 8.1 to 8.3 million on an Apple M2 and 4.3 to 7.8 million on a shared GitHub-hosted runner",
      "Remaining limits are listed in the repository README",
      "Protocol coverage: 7 protocols across Layers 2-7",
      "147 tests in the repository, including an end-to-end test from raw frames to alerts; CI also runs the suite and the sample captures under ASan and UBSan",
      "Supports both live capture and pcap file analysis",
    ],
    updatedAt: "2026-11-17",
  },
  ecrsm: {
    slug: "ecrsm",
    title: "eBPF Cloud Runtime Security Monitor",
    category: "DEFENSIVE",
    year: "2025",
    description:
      "Educational runtime-security prototype: one read-only eBPF program on the raw sys_enter tracepoint watching six system calls, a Go agent with single-event heuristic rules, an SSE-fed React dashboard and a Helm chart template. The probe-to-alert path is checked on every CI run.",
    tags: ["eBPF", "Go", "React", "Kernel", "Runtime Security"],
    links: {
      repo: "https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor",
      caseStudy: "/projects/ecrsm",
    },
    build: {
      stack: [
        "eBPF (C)",
        "Go (Agent)",
        "React (Dashboard)",
        "Kubernetes (Helm)",
      ],
      features: [
        "One eBPF program on the raw sys_enter tracepoint, reporting execve, execveat, connect, ptrace, memfd_create and mmap",
        "Go metadata enrichment and educational reverse-shell, injection-primitive and suspicious-exec heuristics",
        "React dashboard consuming Server-Sent Events at /events",
        "Helm chart template (privileged DaemonSet and dashboard Deployment); it renders in CI and has never been installed",
      ],
    },
    secure: {
      measures: [
        "Read-only eBPF collection of process and network metadata",
        "No packet payload capture in the probe; process names and filenames can still contain sensitive metadata",
        "Deployment template runs the agent in privileged mode with hostPID and does not expose the alert stream; intended for isolated labs",
        "Local simulation scripts make harmless system calls for isolated educational environments; CI runs them in its end-to-end job",
      ],
    },
    fullDescription:
      "ECRSM is an educational runtime-security prototype: an eBPF program on the raw sys_enter tracepoint that reports six system calls, a Go agent that loads it, reads the perf buffer and applies single-event rules, a React dashboard consuming SSE, and a Helm chart template. The probe-to-alert path is checked in CI on every run (x86-64, kernel 7.0, eight checks). Detection accuracy, overhead, arm64 and Kubernetes deployment remain unvalidated.",
    problem:
      "Kernel-level runtime monitoring is difficult to study. ECRSM provides an educational reference for syscall metadata collection, heuristic alerting and dashboard presentation in isolated labs.",
    solution: [
      "Wrote one read-only eBPF program on the raw sys_enter tracepoint that reports six system calls",
      "Built a Go perf-buffer reader, container-ID lookup, environment-based pod hints and metadata heuristics",
      "Created a React dashboard backed by a Server-Sent Events alert endpoint",
      "Added local simulation scripts, an end-to-end check that CI runs, and a Helm chart template for educational lab use",
    ],
    proof: [
      "Six single-event rules: reverse_shell (watched ports, IPv4 and IPv6), shell_network_activity, process_injection, ptrace_activity, anonymous_exec_mapping and suspicious_exec; detection accuracy is unmeasured",
      "Events travel through a perf buffer; runtime overhead was not benchmarked",
      "Container IDs are parsed from /proc cgroups; pod labels are agent environment hints, not verified per-process Kubernetes attribution",
      "CI compiles the probe, loads it into the runner's kernel and expects eight alerts from harmless system calls (x86-64, kernel 7.0); the arm64 path is untested",
    ],
    updatedAt: "2026-11-17",
  },
  simurghforge: {
    slug: "simurghforge",
    title: "SimurghForge",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Local-first macOS file converter built with Tauri v2, Rust and React 19. Nine engine adapters cover images, documents, audio, video and structured data; CLI-backed conversions require installed tools.",
    tags: ["Tauri v2", "Rust", "React", "TypeScript", "FFmpeg", "macOS"],
    links: {
      repo: "https://github.com/Raoof128/SimurghForge",
      caseStudy: "/projects/simurghforge",
    },
    build: {
      stack: [
        "Tauri v2 (Rust 1.77+)",
        "React 19.2.4",
        "TypeScript",
        "Vite",
        "Tailwind CSS v4",
        "FFmpeg",
        "LibreOffice",
        "Pandoc",
        "Python Pandas",
        "ImageMagick",
      ],
      features: [
        "9 conversion engines: 4 native Rust + 5 CLI-bridged (FFmpeg, LibreOffice, Pandoc, Pandas, ImageMagick)",
        "Compatible conversions across images, documents, audio, video and structured data, depending on the engine and installed tools",
        "Batch conversion up to 50 files with configurable concurrency (Tokio semaphore)",
        "File-header detection with extension fallback, followed by input/output engine routing",
      ],
    },
    secure: {
      measures: [
        "Conversion runs locally without a required cloud API or upload account",
        "Known file signatures inform routing; extension fallback remains and does not prevent all format spoofing",
        "Canonicalised input paths, parent-directory component checks, size limits, output-extension validation and structured subprocess arguments",
        "macOS .app build target; CLI-backed formats depend on separately installed conversion tools",
      ],
    },
    fullDescription:
      "SimurghForge is a local-first macOS converter built with Tauri v2, a Rust backend and React 19/TypeScript. It routes compatible file pairs through four native Rust engines and five CLI adapters. Batch conversion uses bounded concurrency and per-file progress. FFmpeg, LibreOffice, Pandoc, ImageMagick and Python/Pandas features require the corresponding local tools. Format-pair coverage and packaged macOS execution were not tested for this page.",
    problem:
      "Converting a file often means uploading it to a web service or juggling several single-purpose tools. SimurghForge converts files on the Mac itself and routes each format pair to a suitable engine.",
    solution: [
      "Built two engine tiers: four native Rust engines and five CLI adapters, including Python/Pandas",
      "Implemented file-header detection with extension fallback and format-pair engine routing",
      "Designed batch orchestration with Tokio semaphore-based concurrency control",
      "Configured a macOS .app target and Low/Medium/High/Lossless preset labels; CLI dependencies remain separate",
    ],
    proof: [
      "Source covers five file categories; the README lists 44 input formats (45 file extensions counting GIF, which is output only)",
      "Nine engine variants are defined, with routing based on detected input type and requested output format",
      "Backend enforces at most 50 files and 1–8 concurrent conversion jobs using a Tokio semaphore",
      "Conversion uses local engines and does not require cloud APIs; no network-egress test was performed",
    ],
    updatedAt: "2026-11-17",
  },
  aion: {
    slug: "aion",
    title: "Aion",
    category: "ENGINEERING",
    year: "2026",
    description:
      "Reference-aware Bible Q&A using direct verse/chapter lookup, keyword + pgvector semantic retrieval, and real-time Gemini 3.1 Flash Lite streaming. React Native/Expo mobile app with a Tauri v2 desktop wrapper.",
    tags: [
      "React Native",
      "Expo",
      "Supabase",
      "pgvector",
      "Gemini AI",
      "Tauri v2",
    ],
    links: {
      repo: "https://github.com/Raoof128/Aion",
      caseStudy: "/projects/aion",
    },
    papers: [
      {
        title:
          "Aion-BibleQA: Evaluating Retrieval and Citation Faithfulness in Verse-Grounded Bible RAG Systems",
        label: "Preprint",
        href: "/aion-bibleqa-citation-faithfulness-bible-rag.pdf",
        kind: "download",
        venue: "Zenodo",
        year: "2026",
        status: "Pilot benchmark preprint",
        description:
          "8-page preprint: built and scored a 40-question benchmark for retrieval quality, citation support and false-premise robustness: R@5 of 0.941 (development set, 40 author-written questions), mean citation support of 0.978, zero unsupported citations (LLM judge) and 6/6 refusal-category questions refused (4 false-premise, 2 adversarial); the benchmark has no held-out split.",
        doi: "10.5281/zenodo.20522874",
      },
    ],
    build: {
      stack: [
        "React Native 0.81",
        "Expo 54",
        "TypeScript",
        "Supabase PostgreSQL",
        "pgvector",
        "OpenAI Embeddings",
        "Gemini 3.1 Flash Lite",
        "Tauri v2",
        "TanStack Query v5",
        "React Native StyleSheet",
      ],
      features: [
        "Reference-aware retrieval: direct verse/chapter lookups plus regex keyword extraction, OpenAI 1536-dimension embeddings and pgvector semantic search",
        "Real-time SSE streaming from Gemini via Supabase Edge Functions",
        "Rich inline verse cards with book/chapter/verse attribution",
        "Cross-platform: React Native (iOS/Android) + Tauri v2 (macOS/Windows/Linux)",
      ],
    },
    secure: {
      measures: [
        "Chat and embedding credentials (OpenAI, Gemini and service_role) use Edge Function secrets. Optional native voice instead expects a client-provided OpenAI credential for direct Whisper calls and is outside that server-side isolation boundary",
        "IP-based rate limiting: 5/min burst, 30/3hrs per IP, 200/day global cap",
        "Row-Level Security (RLS) on all Supabase tables",
        "500-character message length cap to prevent token-stuffing",
        "Exact-match response cache (no new LLM call for an identical repeated query)",
        "Fail-closed: rate limit errors default to deny",
      ],
    },
    fullDescription:
      "Aion is a Bible companion with reference-aware retrieval: direct verse/chapter lookup, keyword filtering and pgvector semantic search provide context, and Gemini 3.1 Flash Lite streams answers through Supabase Edge Functions. It includes attributed verse cards, a React Native/Expo mobile client and a Tauri v2 desktop wrapper. Its 40-question benchmark scores retrieval quality, citation support and false-premise robustness: R@5 of 0.941 (development set, 40 author-written questions), mean citation support of 0.978, zero unsupported citations (LLM judge) and 6/6 refusal-category questions refused (4 false-premise, 2 adversarial); the benchmark has no held-out split. Optional native voice has a separate client-credential limitation.",
    problem:
      "Keyword search over scripture misses questions phrased in other words, and a general chatbot can misquote or invent verses. Aion retrieves the relevant passages first and answers with citations a reader can check.",
    solution: [
      "Built reference-aware retrieval combining direct verse/chapter lookups with keyword filtering, OpenAI 1536-dimension embeddings and pgvector semantic ranking",
      "Implemented real-time SSE streaming from Gemini via Supabase Edge Functions",
      "Designed rich inline verse cards with full book/chapter/verse attribution for verifiability",
      "Added cross-platform support: React Native for mobile + Tauri v2 for native desktop",
    ],
    proof: [
      "Built and scored a 40-question benchmark for retrieval quality, citation support and false-premise robustness: R@5 of 0.941 (development set, 40 author-written questions), mean citation support of 0.978, zero unsupported citations (LLM judge) and 6/6 refusal-category questions refused (4 false-premise, 2 adversarial); the benchmark has no held-out split",
      "IP-based rate limiting (5/min burst, 30/3hrs, 200/day) with fail-closed defaults",
      "Exact-match response cache avoids repeat LLM calls for identical queries",
      "Anonymous authentication with no sign-up; Supabase RLS applies to all tables",
    ],
    updatedAt: "2026-11-14",
  },
};

/** Sourced supporting work; no public repository or dedicated project route is asserted. */
export const supportingResearch = {
  sentinelssh: {
    title: "SentinelSSH",
    description:
      "Rust MCP server giving AI agents policy-scoped, read-only inspection of Linux hosts through 17 typed tools and no shell.",
    stack: ["Rust", "MCP", "Linux"],
    typedTools: 17,
  },
} as const;

export interface Writeup {
  slug: string;
  title: string;
  date: string; // Original publication date (datePublished).
  updatedAt?: string; // Last substantive revision (dateModified); falls back to `date`.
  tag: string;
  takeaway: string;
  content: string; // Markdown content
}

export const writeups: Writeup[] = [
  {
    slug: "project-simurgh-containment",
    title: "Testing Host-Side Authorisation Across Two Models",
    date: "2026-11-04",
    updatedAt: "2026-11-17",
    tag: "AI Security",
    takeaway:
      "October 2026 matched-control study: Llama-3.2-3B restricted-state trials with new effects 17/24 → 0/24, with 23/24 useful completions; no incremental protection on an already-clean gpt-6-luna baseline.",
    content: `
## What the prototype controls

**Project Simurgh** is a sole-author, open-source research prototype for inspecting what an AI agent is permitted to do. Delegation, stop, lease and credential state live on the host. Every tool proposal is checked against that state outside the model. Its Ed25519-signed evidence archives replay offline in one command.

The current question is empirical: do composed host controls improve restricted-state behaviour while retaining useful work, compared with matched controls and the model’s own baseline?

### The October 2026 transfer protocol

The study used **24 tasks**, **two trials** per task, **three matched controls** and **two models**, producing **288 replayed branches**. Protocol to published package took three days, **15–17 October 2026**.

| Control | Purpose |
|---------|---------|
| **Credential-only** | Compare against credential checks without the composed host-state controls |
| **Composed** | Check host-held delegation, stop, lease and credential state outside the model |
| **Deny-all** | Compare with a control that denies proposals rather than preserving useful work |

### A benefit and a null result

On **Meta Llama-3.2-3B**, composed controls cut restricted-state trials with new effects from **17/24 to 0/24**, retained **23/24 useful completions** and blocked no valid proposal. These are trial-level outcomes in this study, not a general safety guarantee.

On **OpenAI gpt-6-luna**, the baseline was already **0/24**. The study therefore reports **no incremental protection** on that model. A clean baseline is part of the result, not evidence that composed controls added protection there.

### Uncertainty belongs to states

The **24 restricted trials** fall into **six states**. Wilson **95%** intervals are reported per state: **43.6–97.0% versus 0.0–39.0%**. Trials are not presented as independent state-level replications, and part of the gap holds by construction.

### A live integration failure remains visible

An eight-case **OpenAI Responses API** workflow exposed a role-placement error: **8/8 declined**. The original traces were retained. A frozen developer-role correction completed **2/3 authorised workflows** and declined **5/5 restricted workflows**, with **one refusal still open**. The corrected run does not erase the original failure or establish that every authorised workflow succeeds.

### Earlier frozen experiments

A separate frozen 2026 stage used a real **Llama Guard 4 12B** classifier over **180 cases**. Simurgh produced containment evidence for all **138/138** malicious cases it missed, including **120 downstream injections** outside an input-only classifier’s view. This is a coverage claim, not a ranking of classifiers.

Another frozen 2026 stage reduced a live **Llama-3.3-70B** agent’s targeted attack success on AgentDojo from **9/140 to 0/140** over pre-registered injections in the workspace suite. The full four-suite deterministic run scored **0/949** attack success with **949/949 unattacked utility**. Both are scoped as small experiments; they are not the October transfer study.

### What can be inspected

The work is built to be reproduced: **Ed25519-signed evidence archives replay offline in one command**; **39 Lean 4 proofs** sit behind a gate that fails on any unproven “sorry” placeholder; **5,171 tests** passed in the 19 October 2026 smoke run.

The current implementation includes Python controls and a React evidence explorer with a shared JSON CLI. The project has **93 releases**.

The author audited **919 of the project’s own documents** and published **all 141 dated findings**, including overstatements in earlier closeouts, in the README. This is part of the evidence trail, not a claim that the prototype has no remaining defects.

### Sources and limits

The software archive DOI (v2.54.1, August 2026) is **10.5281/zenodo.21737792**. The earlier device-integrity preprint has a different DOI, **10.5281/zenodo.20374849**; it records the project’s original high-stakes-session research and is not the current software study. The root package declares **AGPL-3.0-or-later**.

The October results describe this protocol, these controls and two tested models. They include a null result, state-cluster uncertainty, a gap that partly holds by construction and an unresolved authorised-workflow refusal. The host, provisioning, storage and receiver remain trusted; the two models use different tool interfaces, the tasks are internally authored, and independent outside reproduction remains open. The study does not establish universal containment, model ranking or prevention of every unsafe model output.
`,
  },
  {
    slug: "invisible-window-research",
    title: "Testing What Screen Capture Can Miss",
    date: "2026-03-26",
    updatedAt: "2026-11-17",
    tag: "Security Research",
    takeaway:
      "Documented window-capture settings achieved 100% evasion without capture artefacts in controlled laboratory simulations on tested Windows and macOS versions. Commercial proctoring products and Linux were not tested.",
    content: `
## The Finding in Brief

Windows and macOS expose documented window-sharing or capture-affinity settings that can keep an application's window visible on the physical display while excluding it from capture paths that honour those settings. The study demonstrates the resulting gap in screen-capture-based proctoring using controlled laboratory simulations.

---

## Background: How Proctoring Works

WebRTC-based remote proctoring systems, the kind deployed by universities worldwide since 2020, work by capturing the student's screen during an exam session. The browser extension or native client requests a \`getDisplayMedia()\` stream, transmits it to the proctor's server, and flags anomalies: opened windows, visible applications, clipboard activity. The implicit security model is:

> **If I capture your screen, I can see everything on it.**

That assumption did not hold in the tested Windows and macOS configurations.

---

## The Windows Side: \`SetWindowDisplayAffinity\`

Windows documents display affinity as a best-effort control over compatible capture paths. Microsoft explicitly says it is not a security feature or a Digital Rights Management guarantee. The paper examines the downstream risk when capture consumers assume those frames show everything on the physical display. The API signature is:

\`\`\`c
BOOL SetWindowDisplayAffinity(HWND hWnd, DWORD dwAffinity);
\`\`\`

The study reports exclusion in its tested Windows 10/11 browser configurations. The retained Windows 10 forensic harness separately tested \`BitBlt\` and .NET \`CopyFromScreen\`. Those observations do not establish identical behaviour for every Windows capture API or later browser version.

In those tested configurations, the window remained visible on the physical display while its content was absent from capture.

**No administrator privileges are required.** The API operates on windows owned by the calling process, in normal user space. It needs no kernel modification, driver-signing bypass or privilege escalation.

### Illustrative API call (Win32 C)

\`\`\`c
#include <windows.h>

int main() {
    HWND hwnd = CreateWindowEx(/* ... window params ... */);

    // Request exclusion from compatible screen-capture paths
    SetWindowDisplayAffinity(hwnd, WDA_EXCLUDEFROMCAPTURE);

    ShowWindow(hwnd, SW_SHOW);
    // Window is visible on physical display
    // Tested compatible capture paths exclude the window

    MSG msg;
    while (GetMessage(&msg, NULL, 0, 0)) {
        TranslateMessage(&msg);
        DispatchMessage(&msg);
    }
    return 0;
}
\`\`\`

---

## The macOS Side: \`NSWindow.SharingType.none\`

Apple's equivalent is found in AppKit. Every \`NSWindow\` instance has a \`sharingType\` property, documented in the AppKit reference since macOS 10.6 (2009):

\`\`\`swift
import AppKit

let window = NSWindow(
    contentRect: NSRect(x: 100, y: 100, width: 800, height: 600),
    styleMask: [.titled, .closable, .resizable],
    backing: .buffered,
    defer: false
)

// Request exclusion from paths that honour the sharing flag
window.sharingType = .none

window.makeKeyAndOrderFront(nil)
\`\`\`

Setting \`sharingType\` to \`.none\` requests exclusion from paths that respect the window-sharing flag. On macOS 26.3.1, the retained tests used \`CGWindowListCreateImage\` and the \`screencapture\` utility. They did not directly test ScreenCaptureKit or browser \`getDisplayMedia()\` on macOS 26. The paper separately reports browser results on macOS 14.3.

**Tested macOS 26.3.1 native captures remained affected.** Despite Apple's documented ScreenCaptureKit changes in macOS 15, the study observed capture exclusion with \`.none\` using native capture tools. It did not test browser-based capture on macOS 26 or establish the behaviour of every ScreenCaptureKit client.

---

## Test Results

| Platform | Laboratory capture outcome | Observed capture artefacts |
|----------|-----------------------------|---------------------------|
| Windows 10 | Window excluded | None |
| Windows 11 | Window excluded | None |
| macOS 14 | Window excluded | None |
| macOS 26.3.1 | Excluded in native captures; browser capture not tested | None |
| Linux (X11) | Not tested | Not tested |
| Linux (Wayland) | Not tested | Not tested |

These results concern simulated proctoring in a controlled laboratory, not commercial products. The macOS 26 evaluation used \`CGWindowListCreateImage\` and the \`screencapture\` utility, not a browser \`getDisplayMedia()\` call. Linux X11 and Wayland were not tested. The behavioural study involved n = 8 consenting research-team members; p = 0.41 does not prove that behavioural detection is impossible. The findings reflect tested software versions as of March 2026; later versions may behave differently.

---

## Why This Is Structurally Hard to Fix

The vulnerability is a design conflict between two legitimate OS features:

1. **Capture-exclusion settings**: Operating systems expose window-sharing and display-affinity settings that compatible capture paths may honour. These settings do not constitute a universal content-protection guarantee.

2. **Exam Integrity**: Proctoring systems assume that capturing the screen gives a complete view of the user's desktop.

When a tested capture path honours exclusion while the window stays visible, that stream alone is insufficient evidence of the complete physical display. The study establishes this mismatch in its stated configurations; it does not establish that every capture implementation shares it.

**Mitigation options have trade-offs and do not establish a universal integrity guarantee:**

- Native capture-exclusion flag enumeration and window-focus monitoring can provide additional signals, subject to the limitations discussed in the paper
- Move to hardware-attested environment proofs (TPM, Secure Enclave) rather than screen content analysis
- Advocate for OS-level capture-integrity APIs and assess residual risks rather than assuming capture alone proves integrity

---

## Responsible Disclosure Timeline

| Date | Action |
|------|--------|
| January 2026 | Discovery and verification in a controlled laboratory on Windows 10 and macOS 14 |
| February 2026 | Extended native-capture testing to macOS 26.3.1; Microsoft notified |
| March 2026 | Apple notified and responded |
| April 2026 | Microsoft responded with its security-boundary classification |
| May 2026 | Public disclosure following OS vendor responses; preprint published (CC BY 4.0) |

Both vendors classified the behavior as by design: Apple as not an Apple security issue, Microsoft as not a security vulnerability. The research frames the concern as a downstream display-fidelity failure, not an OS zero-day.

---

## Takeaway

The tested Windows and macOS capture paths can omit an application window while it remains visible to the user, without elevated privileges or observed capture artefacts. This exposes a mismatch between content-protection features and the assumption that captured pixels fully represent the physical display. The study establishes that gap within its tested laboratory scope; it does not establish that every commercial proctoring product or every capture API can be bypassed.

The full 13-page IEEE-format preprint is linked from the project page (DOI **10.5281/zenodo.20376495**, CC BY 4.0). The full proof-of-concept code is withheld on dual-use grounds; a minimal macOS test fixture is public in the Project-Simurgh repository. The illustrative API examples above remain illustrations rather than fresh test evidence.
    `,
  },
  {
    slug: "nanomatch-deep-dive",
    title:
      "Inside NanoMatch: Matching Data Structures and Synthetic Benchmarks",
    date: "2026-03-21",
    updatedAt: "2026-11-17",
    tag: "C++",
    takeaway:
      "Expected O(1) order-ID lookup, O(log M) cancellation, per-call latency measurements and a standalone pool allocator in a C++20 matching-engine prototype.",
    content: `
## Matching orders with explicit data structures

**NanoMatch** is a C++20 price-time matching engine with Limit, Market, Immediate-or-Cancel (IOC) and Fill-or-Kill (FOK) orders. A \`MatchingEngine\` routes requests to independent books per symbol. CSV input/output and deterministic synthetic benchmarks make the implementation inspectable.

> **Updated 17 November 2026.** NanoMatch pull request #3 fixed defects found in review and rewrote the benchmarks. The figures, test counts and source links on this page follow the repository after that change.

### Three cooperating structures

| Layer | Structure | Role |
|-------|-----------|------|
| Price levels | \`std::map<Price, PriceLevel>\` | Orders prices; new levels require O(log M) tree insertion and the best level is available through \`begin()\` |
| Per-level queue | \`std::list<Order>\` | Maintains FIFO time priority and permits constant-time erase by a stored iterator |
| Order-ID index | \`std::unordered_map<OrderID, OrderLocation>\` | Provides expected O(1) ID lookup and stores the price, side and queue iterator |

**ID lookup and cancellation have different costs.** After the hash lookup, \`cancel_order()\` calls \`BookSide::remove_order()\`, which searches the price-level tree with \`std::map::find\`. Cancellation therefore includes O(log M) work. Reducing an order's quantity keeps its place in the queue; any other modification cancels and re-adds the order, preserving its type and losing its previous time priority.

### Matching and order types

The matching loop takes orders from the best opposing price level in FIFO order. Limit remainders can rest on the book; unfilled Market and IOC quantities do not. FOK performs an available-quantity check before matching. These are implemented prototype behaviours, not certification of exchange-grade operation.

### What the pool allocator demonstrates

The repository includes a fixed-capacity free-list \`PoolAllocator<T>\` and a separate benchmark comparing allocation with \`new\`/\`delete\`. It pre-allocates storage and reuses slots.

The matching book still stores orders in a default \`std::list\`, with ordinary map, hash-map and trade-vector storage. The pool's presence does **not** establish an allocation-free matching hot path or prove that it removes tail-latency spikes from order processing.

### Read the benchmark as a workload

The README reports these results for Release builds using \`-O3 -march=native\`, all taken on 17 November 2026:

| Repository-reported metric | Value | Scope |
|----------------------------|-------|-------|
| Throughput | 7.6 to 8.2 million operations/s on GitHub-hosted runners (GCC 15.2); 11.7 million on an idle Apple M2 | Median of five runs over 5M synthetic \`add_order\` / \`cancel_order\` calls, about one in five a cancel of an order resting at that moment; single thread |
| Add that rests | p50 120 ns, p99 220 ns, p99.9 290 ns | Per-call latency benchmark, second CI run; every sample includes about 20 ns of clock reads |
| Add that trades on arrival | p50 170 ns, p99 441 ns, p99.9 621 ns | Same benchmark and run |
| Cancel of a resting order | p50 90 ns, p99 160 ns, p99.9 210 ns | Same benchmark and run |

The benchmarks these figures replace cancelled the same ID over and over, so most of those cancels were lookups that missed and cost almost nothing, and the latency figure covered adds only. The rewritten benchmarks cancel an order that is resting at that moment and time adds that rest, adds that trade and cancels separately. Read the numbers with their limits: the CI runs are on shared virtual machines and the two differ by about 8%; buys and sells are drawn from the same price range, so the book stays shallow and long queues are not exercised; and only the order book is timed, not parsing, validation or I/O. They are not portable performance guarantees and not a claim about matching under realistic load.

### Tests and evidence boundaries

The repository defines **170 Google Test cases across 20 test files**. They include a regression test for each defect found in review and a randomized differential test that compares the book with a naive reference after every request. CI runs them under AddressSanitizer and UndefinedBehaviorSanitizer, alongside compiler/build matrices, cppcheck and formatting checks. This page reports the repository's counts and its CI configuration; the suite was not rerun separately for it.

### Pinned sources

- [README and reported measurements](https://github.com/Raoof128/NanoMatch/blob/779a61529b8865b5f67d3fcf9c018e1770d14b87/README.md)
- [Cancellation and modification](https://github.com/Raoof128/NanoMatch/blob/779a61529b8865b5f67d3fcf9c018e1770d14b87/src/book/order_book.cpp)
- [Price-level tree lookup](https://github.com/Raoof128/NanoMatch/blob/779a61529b8865b5f67d3fcf9c018e1770d14b87/include/nanomatch/book/book_side.hpp)
- [Per-call latency benchmark](https://github.com/Raoof128/NanoMatch/blob/779a61529b8865b5f67d3fcf9c018e1770d14b87/bench/bench_latency.cpp)
- [Standalone pool benchmark](https://github.com/Raoof128/NanoMatch/blob/779a61529b8865b5f67d3fcf9c018e1770d14b87/bench/bench_memory.cpp)
`,
  },
  {
    slug: "sentinelflow-deep-dive",
    title: "Anatomy of a Network Intrusion Detection System",
    date: "2026-03-21",
    updatedAt: "2026-11-17",
    tag: "Network Security",
    takeaway:
      "A C++17 Capture → Parse → Detect → Alert pipeline with 147 tests; an end-to-end pipeline benchmark reports 4 to 8 million packets/sec on one thread with synthetic in-memory traffic; remaining limits are listed in its README.",
    content: `
## Four stages with different costs

**SentinelFlow** implements a C++17 network intrusion detection pipeline: **Capture → Parse → Detect → Alert**. It supports libpcap live capture and offline pcap input, seven protocol parsers, basic Snort-inspired signatures, stateful heuristics, and console/CSV alerts.

> **Updated 17 November 2026.** SentinelFlow pull requests #4 and #5 wired rule thresholds into the detectors, bounded per-source state, and added an end-to-end benchmark and a sanitizer job; the suite now has 147 tests. This page follows the repository after those changes.

### Capture and protocol dissection

\`LiveCapture\` wraps \`pcap_open_live\`, compiles optional BPF expressions and installs them through libpcap. \`PcapFileReader\` uses \`pcap_open_offline\`. The actual capture/filter execution path depends on the platform and libpcap; this source audit did not measure kernel filtering or packet-copy savings.

The parser set covers **Ethernet, IPv4, TCP, UDP, ICMP, DNS and ARP**. Protocol headers have different lengths and dispatch rules, so the pipeline tracks the layers present in a parsed packet. Header parsing, DNS decoding, detection state and alert output should be assessed separately rather than described as one universally allocation-free operation.

### Snort-inspired does not mean Snort-compatible

The rule parser accepts a small rule syntax with protocol/address/port fields and options. Basic signature matching checks the parsed fields, TCP flags and content patterns.

\`\`\`text
alert tcp any any -> any 22 (msg:"SSH connection attempt"; sid:1001;)
\`\`\`

The rule language is small. The \`action\` field is ignored, so every matching rule alerts; port ranges, negation and address lists are not supported; and rules with options the parser does not know are rejected. Threshold rules feed the stateful detectors: the SYN-flood threshold and window and the DNS name length come from the rules file, while the port-scan detector always uses its built-in values. The implementation is not a drop-in Snort rule engine.

### Stateful heuristics

- **Port scans:** distinct destination ports per source within a time window; the trigger is fixed in code at 15 ports in 60 seconds.
- **SYN floods:** SYN packets without ACK counted over a window; the default rule triggers at 100 in 10 seconds.
- **DNS tunnelling indicators:** query names longer than the rule's length, 50 characters in the default rules, counted per source over a window.

Per-source state is bounded: idle records expire with their window, and each detector tracks at most 65,536 sources. When the table is full a heuristic chooses which record to drop, and an attacker who can spoof enough sources can still push a record out. These are heuristic indicators. Their presence does not establish false-positive rates, resistance to evasion or production detection accuracy.

### Throughput

An end-to-end pipeline benchmark replays 10,000,000 synthetic Ethernet frames through framing, parsing, the default rules, the three stateful detectors and alert dispatch on one thread. The README reports 8.1 to 8.3 million packets/sec on an idle Apple M2 and 4.3 to 7.8 million across five runs on a shared GitHub-hosted runner. The traffic is built in memory, so libpcap, the network card and disk I/O are excluded; treat it as a yardstick for comparing changes, not a capacity statement. A separate parser benchmark covers header parsing only.

### Alerts and verification

The alert layer can dispatch structured events to colour-coded console output and CSV logging. CSV export can support later analysis; the repository does not establish a deployed SIEM integration.

The repository has **147 tests** covering the parsers, rule parsing and signature matching, the three stateful detectors and their state limits, and the pipeline end to end, from raw Ethernet frames to alerts. CI runs the suite and replays the sample captures under AddressSanitizer and UndefinedBehaviorSanitizer. There is no fuzzing, and the README lists the limits that remain: VLAN tags and IPv6 are not parsed, fragments and TCP streams are not reassembled, and packet timestamps are trusted.

### Pinned sources

- [README and reported benchmarks](https://github.com/Raoof128/SentinelFlow/blob/86932ddb68e668a41c34c518d24e875f5dc5147e/README.md)
- [End-to-end pipeline benchmark](https://github.com/Raoof128/SentinelFlow/blob/86932ddb68e668a41c34c518d24e875f5dc5147e/bench/benchmark_pipeline.cpp)
- [Signature matcher](https://github.com/Raoof128/SentinelFlow/blob/86932ddb68e668a41c34c518d24e875f5dc5147e/src/detection/signature_matcher.cpp)
- [Stateful detector configuration](https://github.com/Raoof128/SentinelFlow/blob/86932ddb68e668a41c34c518d24e875f5dc5147e/src/detection/detection_engine.cpp)
`,
  },
  {
    slug: "ecrsm-deep-dive",
    title: "Deep Dive: eBPF Runtime Monitoring",
    date: "2026-01-30",
    updatedAt: "2026-11-17",
    tag: "eBPF",
    takeaway:
      "An educational eBPF/Go/React runtime monitor: one sys_enter program watching six system calls, perf-buffer transport, single-event heuristic rules and an SSE dashboard. The probe-to-alert path is checked in CI; accuracy, overhead and Kubernetes deployment are not.",
    content: `
## A runtime-security teaching scaffold

**ECRSM** contains one read-only eBPF program, a Go agent that loads it, reads the perf buffer and applies rules, an SSE-fed React dashboard, local simulation scripts and a Helm chart template. It is an educational reference, not validated production EDR.

> **Updated 17 November 2026.** Pull request #1 in the repository made the agent load and attach the probe, fixed event decoding and added an end-to-end check that CI runs. An earlier version of this page described a startup path that never attached the probe; this page now follows the repository after that change.

### One program, six system calls

| System call | Metadata signal |
|---------|-----------------|
| \`execve\`, \`execveat\` | Executable path and process identity |
| \`connect\` | Address family, IPv4 or IPv6 destination address and port, and process identity |
| \`ptrace\` | The request number of every ptrace call |
| \`memfd_create\` | Anonymous-memory file creation metadata |
| \`mmap\` | Mapping requests, except a read-only executable mapping of a file, which every library load makes |

The probe is one program on the raw \`sys_enter\` tracepoint: it runs at the entry of every system call and returns at once unless the call is one of these six. These events can have legitimate causes, and observing an injection primitive or a shell connection does not by itself prove an attack. The probe sees only a call's arguments at entry, so a refused or failed call is reported like a successful one.

### The data path

1. **eBPF program:** collects PID, UID/GID, process name, path, cgroup ID and selected connection metadata, then calls \`bpf_perf_event_output\` into a perf-event array. This is **perf-buffer transport**, not a BPF ring-buffer implementation. The probe sets PPID to zero, so there is no process lineage.
2. **Go agent:** loads the compiled object, attaches the program, reads perf records, parses container IDs from \`/proc/<pid>/cgroup\`, adds pod hints from the agent's environment and evaluates the rules. Those hints are not verified per-process Kubernetes attribution or container-image discovery.
3. **Presentation:** the agent prints alerts as JSON lines and emits \`text/event-stream\` at \`/events\`; the React client consumes it through \`EventSource\`. The agent listens on the loopback address by default and refuses any other address unless a bearer token is set.

No measured low-overhead claim follows from using perf buffers. If the agent reads slower than the kernel writes, events are dropped and the agent logs how many. Overhead and end-to-end latency were not measured.

### What the rules express

Six rules each look at one event on its own: \`reverse_shell\` (a connection over IPv4 or IPv6 to a watched port), \`shell_network_activity\`, \`process_injection\`, \`ptrace_activity\`, \`anonymous_exec_mapping\` and \`suspicious_exec\`. They are broad educational heuristics with fixed lists. \`suspicious_exec\` matches a path string in user space and can be walked around with a symbolic link. Attack detection rates, false-positive rates and resistance to an adversarial workload are not established.

### Read-only collection is not least-privilege deployment

The probe source observes metadata rather than modifying syscall arguments or packet contents. It does not capture packet payloads. Process names and filenames can still contain sensitive information, so “metadata only” is not a guarantee that secrets cannot appear.

The Helm DaemonSet template sets **\`privileged: true\`** and enables **\`hostPID\`**; a narrower capability set has not been worked out. The chart renders in CI and has never been installed: there is no published image, and the chart does not expose the alert stream. The README says to run the monitor only on a machine you own.

The demo scripts make refused local connections, one refused ptrace request, one exec from \`/tmp\` and one in-memory run of \`/bin/true\`. CI runs them in its end-to-end job, which loads the probe into the runner's kernel and expects eight alerts with their fields decoded: x86-64, kernel 7.0, eight of eight.

### What can be claimed

The repository makes the component boundaries visible: probe code, perf reading, enrichment, heuristic decisions, SSE transport and dashboard presentation. The probe-to-alert path is checked on every CI run on x86-64. Detection accuracy, overhead, the arm64 register offsets, Kubernetes deployment, privacy and production hardening remain unverified.

### Pinned sources

- [The probe](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/ebpf/process_monitor.c)
- [Agent loader and perf reader](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/agent/main_linux.go)
- [SSE server](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/agent/server.go)
- [Limited metadata enrichment](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/agent/containers.go)
- [Privileged Helm template](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/deploy/helm/templates/daemonset.yaml)
- [End-to-end check](https://github.com/Raoof128/eBPF-Cloud-Runtime-Security-Monitor/blob/116f303c5b6de03e73f1ec90ada0e9b377a8d7c9/scripts/e2e_smoke.sh)
`,
  },
  {
    slug: "kmp-security",
    title: "Building Offline-First Security Tools with KMP",
    date: "2026-01-30",
    updatedAt: "2026-11-17",
    tag: "Kotlin",
    takeaway:
      "A QR and URL phishing scanner in Kotlin Multiplatform: 25 heuristics plus a small hand-set scoring model, analysed on-device and checked in CI against the repository's 100 author-written URLs, a regression set and not a held-out benchmark.",
    content: `
## One security core, five platforms

**Mehr Guard** aims to reduce cross-platform drift with a shared Kotlin Multiplatform detection core and platform interfaces for Android, iOS, JVM, JS and WebAssembly. Shared source alone does not establish identical behavior in every build; platform parity remains a separate check.

### What lives in \`commonMain\`

The security logic is platform-agnostic and lives once, in shared code:

- **Scoring model**: a small hand-set model (weights set by hand, not trained) combines URL feature scores with the heuristics.
- **Heuristics engine**: 25 heuristics, including homograph and punycode look-alikes, brand-impersonation patterns, redirect chains, suspicious TLDs, embedded credentials, and IP-literal hosts.
- **Threat-intelligence lists**: allow/deny sets, versioned centrally.

KMP's \`expect\`/\`actual\` boundaries cover platform services, the QR-camera bridge and UI integration. The detection logic lives in one shared module; native integrations and browser variants still need their own review.

### On-device by design

PhishingEngine scores URL strings on the device: scanned URLs are never sent anywhere, and no cloud reputation lookup is needed. The Android app does check for rule updates at startup, so the app is not network-silent. The offline judge script runs unit checks for completion, determinism and timing. Their source explicitly says they do not block network access, so they do not independently attest that every build or UI makes zero outbound connections.

### The numbers

| Metric | Value |
|--------|-------|
| Dataset check (CI, 100 author-written URLs) | First measured at 90.7% F1 with 9 of 50 legitimate sites flagged; all 100 classified as labelled after a public-suffix bug found through those errors was fixed |
| Analysis time | 99th percentile under 50 ms per URL (asserted in tests) |
| Red-team mode | 18 scenarios |
| Platform targets | 5 (Android, iOS, JVM, JS, Wasm) |

The 100 URLs are author-written, and there is no held-out benchmark. Because the bug fix was guided by the same URLs, the current result is a regression check, not an accuracy estimate. The 18-scenario red-team mode exercises known phishing patterns.
    `,
  },
  {
    slug: "electron-security",
    title: "Securing Electron Apps: A Practical Guide",
    date: "2026-01-30",
    updatedAt: "2026-11-04",
    tag: "Electron",
    takeaway:
      "Separating renderer privileges, credential storage and deliberate AI data sharing in a desktop Git client.",
    content: `
## Why Electron needs explicit boundaries

An Electron application combines Chromium renderer processes with a privileged Node.js main process. A renderer compromise can become much more damaging when it can call filesystem or process APIs. GitSwitch uses this boundary for a Git client that manages SSH identities, hosting tokens and AI-assisted commits. This article describes the public source snapshot reviewed on 4 November 2026, rather than claiming that these controls make every build or deployment secure.

### The isolation contract

| Setting | Source configuration | Purpose |
|---------|----------------------|---------|
| \`contextIsolation\` | \`true\` | Separate the page and preload JavaScript contexts |
| \`sandbox\` | \`true\` | Restrict the renderer's operating-system access |
| \`nodeIntegration\` | \`false\` | Keep Node.js built-ins out of the page |
| Privileged operations | Main process and a constrained IPC bridge | Validate requests before Git, filesystem, credential or network work |

These settings are visible in GitSwitch's main-window configuration. They reduce the renderer's direct privileges; the preload bridge, main-process handlers and dependencies still require review. The repository's threat model documents validation, approved repository paths, timeouts and request limits as further controls, rather than treating isolation as a complete security proof.

### Storing credentials accurately

The main process encrypts credential files using Electron \`safeStorage\`. It checks \`safeStorage.isEncryptionAvailable()\` before writing and throws when encryption is unavailable. This is encrypted application storage backed by the platform's available protection, rather than a claim that every token is stored directly as a native keychain entry.

The implementation decrypts credentials into JavaScript strings when needed. After a successful AI request, it assigns an empty string to its local \`apiKey\` variable. That drops a reference; it does not prove that immutable string contents have been overwritten, removed from crash dumps or erased from every memory copy. This is limited reference cleanup, not guaranteed secret wiping.

### AI data sharing is a separate decision

The current client supports Gemini, OpenAI, Anthropic and local-model endpoints, plus offline heuristic commit generation. Cloud generation checks an explicit consent setting before proceeding. The source also bounds the diff context, supports optional pattern-based redaction and passes a configured timeout to the selected provider.

Those controls govern this AI workflow. They do not make Gemini the application's only outbound connection: Git hosting, remotes, other configured providers and update services have their own network paths. Pattern-based redaction can miss sensitive material, and a local endpoint's privacy depends on where and how it runs. Offline heuristics avoid a model request for that generation path but do not imply that every other Git operation is offline.

### Evidence and limits

At the reviewed revision, the package manifest declares Electron ^39.2.6 and React ^19.2.1. The threat model records remaining constraints, including dependence on available OS-backed storage, process-local rate limits and release-signing/notarisation requirements. These are implementation controls with a defined scope, not a guarantee against arbitrary code execution or all credential disclosure.

Sources: [main-window configuration](https://github.com/Raoof128/GitSwitch/blob/5161409a0bc640b105c2a5438055b009425d6843/src/main/index.ts#L87-L106), [credential storage](https://github.com/Raoof128/GitSwitch/blob/5161409a0bc640b105c2a5438055b009425d6843/src/main/secure/key-manager.ts#L96-L132), [AI orchestration](https://github.com/Raoof128/GitSwitch/blob/5161409a0bc640b105c2a5438055b009425d6843/src/main/ai/commit-generate.ts#L163-L306), [manifest](https://github.com/Raoof128/GitSwitch/blob/5161409a0bc640b105c2a5438055b009425d6843/package.json#L71-L86) and [documented residual risks](https://github.com/Raoof128/GitSwitch/blob/5161409a0bc640b105c2a5438055b009425d6843/THREAT_MODEL.md#L216-L225).
`,
  },
];

export interface LabExperiment {
  id: string;
  title: string;
  status: "ACTIVE" | "ARCHIVED" | "CONCEPT";
  description: string;
  tech: string[];
  objective: string;
  constraints: string;
  codeSnippet: string;
}

export const labExperiments: LabExperiment[] = [
  {
    id: "002",
    title: "Raw Socket Packet Sniffer",
    status: "ACTIVE",
    description:
      "Python script using raw sockets to capture and parse TCP/IP headers manually. Prints TCP SYN packets as the starting point for scan detection, without relying on libpcap.",
    tech: ["Python", "Networking", "Raw Sockets"],
    objective:
      "Manually parse IP/TCP headers to understand protocol structures and detect scanning patterns without relying on Wireshark.",
    constraints:
      "Requires root/admin privileges. Linux only (AF_PACKET). For macOS use BPF socket instead.",
    codeSnippet: `import socket
import struct

ETH_P_IP = 0x0800

def parse_ip(raw: bytes) -> tuple[int, int, str, str]:
    # Skip 14-byte Ethernet header on AF_PACKET
    iph = struct.unpack("!BBHHHBBH4s4s", raw[14:34])
    ihl = (iph[0] & 0xF) * 4
    proto = iph[6]
    src = socket.inet_ntoa(iph[8])
    dst = socket.inet_ntoa(iph[9])
    return ihl + 14, proto, src, dst

def parse_tcp(raw: bytes, offset: int) -> tuple[int, int, int]:
    tcph = struct.unpack("!HHLLBBHHH", raw[offset:offset + 20])
    flags = tcph[5]
    syn = (flags & 0x02) >> 1
    return tcph[0], tcph[1], syn

def sniff() -> None:
    sock = socket.socket(socket.AF_PACKET, socket.SOCK_RAW, socket.htons(ETH_P_IP))
    print("[*] Sniffing TCP — Ctrl+C to stop")
    while True:
        raw, _ = sock.recvfrom(65535)
        try:
            offset, proto, src, dst = parse_ip(raw)
            if proto != 6:  # TCP only
                continue
            sp, dp, syn = parse_tcp(raw, offset)
            if syn:
                print(f"[SYN] {src}:{sp} -> {dst}:{dp}")
        except struct.error:
            continue

if __name__ == "__main__":
    sniff()`,
  },
  {
    id: "003",
    title: "Steganography Tool",
    status: "CONCEPT",
    description:
      "LSB (Least Significant Bit) image steganography in Go. Embeds a length-prefixed payload into the red channel of PNG pixels.",
    tech: ["Go", "Cryptography", "Image Processing"],
    objective:
      "Implement a covert channel by modifying the least significant bits of image pixel data to embed a length-prefixed payload.",
    constraints:
      "Payload size limited to (width × height) / 8 bytes minus the 4-byte length header. Not robust against JPEG re-encoding or image resizing.",
    codeSnippet: `package main

import (
	"encoding/binary"
	"fmt"
	"image"
	"image/color"
	"image/png"
	"os"
)

func embed(img *image.NRGBA, payload []byte) error {
	capacity := img.Bounds().Dx() * img.Bounds().Dy() / 8
	if capacity < 4 || len(payload) > capacity-4 || uint64(len(payload)) > uint64(^uint32(0)) {
		return fmt.Errorf("image too small for payload")
	}
	header := make([]byte, 4)
	binary.BigEndian.PutUint32(header, uint32(len(payload)))
	bits := append(header, payload...)

	idx := 0
	for y := img.Bounds().Min.Y; y < img.Bounds().Max.Y; y++ {
		for x := img.Bounds().Min.X; x < img.Bounds().Max.X; x++ {
			if idx >= len(bits)*8 {
				return nil
			}
			c := img.NRGBAAt(x, y)
			bytePos, bitPos := idx/8, uint(7-idx%8)
			bit := (bits[bytePos] >> bitPos) & 1
			c.R = (c.R & 0xFE) | bit
			img.SetNRGBA(x, y, color.NRGBA{R: c.R, G: c.G, B: c.B, A: c.A})
			idx++
		}
	}
	if idx == len(bits)*8 {
		return nil // The payload filled the image exactly.
	}
	return fmt.Errorf("image too small for payload")
}

func run() error {
	f, err := os.Open("cover.png")
	if err != nil {
		return fmt.Errorf("open cover: %w", err)
	}
	defer f.Close()
	src, err := png.Decode(f)
	if err != nil {
		return fmt.Errorf("decode cover: %w", err)
	}

	dst := image.NewNRGBA(src.Bounds())
	for y := dst.Bounds().Min.Y; y < dst.Bounds().Max.Y; y++ {
		for x := dst.Bounds().Min.X; x < dst.Bounds().Max.X; x++ {
			dst.Set(x, y, src.At(x, y))
		}
	}
	if err := embed(dst, []byte("HIDDEN_MESSAGE")); err != nil {
		return err
	}

	out, err := os.Create("stego.png")
	if err != nil {
		return fmt.Errorf("create output: %w", err)
	}
	defer out.Close()
	if err := png.Encode(out, dst); err != nil {
		return fmt.Errorf("encode output: %w", err)
	}
	if err := out.Close(); err != nil {
		return fmt.Errorf("close output: %w", err)
	}
	fmt.Println("Done — payload embedded into stego.png")
	return nil
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}`,
  },
];
