"use client";

import React, { useEffect, useState } from "react";

interface Project {
  id: string;
  name: string;
  category:
    | "SaaS & CRMs"
    | "Aviation & EdTech"
    | "AI & Systems"
    | "IoT & Hardware"
    | "Design & Visuals";
  stack: string[];
  description: string;
  scope: string;
  capabilities: string[];
  externalUrl?: string;
}

const projectsData: Project[] = [
  {
    id: "inzan-athletics",
    name: "INZAN Athletics Website and Platform",
    category: "SaaS & CRMs",
    stack: ["React", "TypeScript", "Tailwind CSS v4", "Firebase", "Stripe", "Cloudflare Pages"],
    description:
      "Official website and athlete ecosystem for INZAN Athletics High Performance Training Centre in Egypt.",
    scope:
      "Commercial performance centre web flagship paired with member, coach, nutritionist, and admin portals featuring Stripe billing and recovery tools.",
    capabilities: [
      "Commercial web presence deployed on Cloudflare Pages",
      "Role-specific member, coach, and nutritionist portals",
      "Wearable recovery coaching and consultation scheduling",
      "Real-time Kitchen Display System (KDS)",
    ],
    externalUrl: "https://inzanathletics.com",
  },
  {
    id: "mitrixo-gym-crm",
    name: "MITRIXO Gym CRM (Strike Boxing and INZAN)",
    category: "SaaS & CRMs",
    stack: ["React 19", "TypeScript", "Firebase", "Express", "Cloudflare Pages"],
    description:
      "Multi-tenant club CRM powering Strike Boxing Club and INZAN Athletics with billing and QR access.",
    scope:
      "Branch operations platform managing leads, sales rep commissions, memberships, attendance QR scans, contracts, and shift reconciliation across clubs.",
    capabilities: [
      "Lead pipeline and multi-agent commission attribution",
      "Sequential Member ID counters and Instapay verification",
      "Automated contract PDF exports and audit logging",
      "Multi-branch super-admin role permissions",
    ],
    externalUrl: "https://inzanathletics.mitrixo.com",
  },
  {
    id: "inzan-ops-system",
    name: "INZAN OPS Management OS",
    category: "SaaS & CRMs",
    stack: ["React", "TypeScript", "Cloudflare Pages", "Cloudflare D1"],
    description:
      "Internal staff operations workspace architected for INZAN Athletics on serverless edge infrastructure.",
    scope:
      "Dedicated operational management system alongside the live gym CRM and mobile app for coordinating daily floor tasks, checklists, and staff handoffs.",
    capabilities: [
      "Multi-role workspace for Admin, Manager, Coach, and Front Desk",
      "Daily operational SOP checklists and shift handoff logs",
      "Shared data alignment with live INZAN CRM collections",
      "Serverless persistence on Cloudflare D1",
    ],
  },
  {
    id: "mitrixo-videocall",
    name: "MITRIXO VideoCall",
    category: "SaaS & CRMs",
    stack: ["Cloudflare Workers", "Durable Objects", "WebRTC", "HTML5"],
    description:
      "Private peer-to-peer WebRTC conferencing and Watch Party rooms running on Cloudflare edge workers.",
    scope:
      "Zero-signup P2P video meeting platform supporting up to 10 encrypted peers with synchronized video watching, shared whiteboard, and screen annotation.",
    capabilities: [
      "Encrypted SRTP and DTLS peer mesh video up to 10 participants",
      "Synchronized YouTube and local media Watch Party playback",
      "Live screen drawing, whiteboard, and P2P file transfer",
      "SQLite Durable Objects signaling on Cloudflare edge",
    ],
    externalUrl: "https://videocall.mitrixo.com",
  },
  {
    id: "mitrixo-quotes",
    name: "MITRIXO Quotation Studio",
    category: "SaaS & CRMs",
    stack: ["Cloudflare Pages", "Pages Functions", "Cloudflare D1", "WebCrypto"],
    description:
      "Cloud commercial quotation platform with HMAC admin login, templates, and shareable client links.",
    scope:
      "Edge-hosted proposal manager on Cloudflare Pages and D1 enabling instant itemized software quotes, custom recurring payment terms, and live status tracking.",
    capabilities: [
      "WebCrypto HMAC-SHA256 HttpOnly cookie admin session",
      "Shareable token-gated client quotation views and PDF printouts",
      "Custom reusable package templates and billing schedules",
      "Live status workflow across draft, sent, and accepted states",
    ],
    externalUrl: "https://quotes.mitrixo.com",
  },
  {
    id: "mitrixo-echo",
    name: "MITRIXO Echo",
    category: "SaaS & CRMs",
    stack: ["React 19", "TypeScript", "Supabase", "C# Companion", "Zoho Mail API"],
    description:
      "Engineering milestone, timesheet, and financial tracker deployed for consultancies across Cairo and Abu Dhabi.",
    scope:
      "Consultancy management platform combining Supabase realtime milestones, RLS client portals, automated invoicing, and a Windows C# active-window time tracker.",
    capabilities: [
      "Multi-branch milestone tracking across Abu Dhabi and Cairo",
      "Supabase Realtime sync with Row Level Security client portals",
      "Windows C# companion daemon logging active work hours",
      "Automated Excel/PDF reporting and Zoho Mail alerts",
    ],
  },
  {
    id: "vbt-portal",
    name: "VBT Sports Team and Church Portal",
    category: "SaaS & CRMs",
    stack: ["React", "Vite", "Capacitor", "Firebase FCM", "Cloudflare Pages"],
    description:
      "Mobile portal for Value Blessings Team church services, youth sports camps, and QR door check-ins.",
    scope:
      "Church service and sports camp web/mobile platform handling Friday RSVPs, servant station signups, door QR attendance, and push notifications.",
    capabilities: [
      "Friday service RSVP and serving station claims",
      "Instant door QR code scanner and check-in roster",
      "Youth sports camp teams, schedules, and match updates",
      "Push messaging via Capacitor FCM",
    ],
    externalUrl: "https://vbt.mitrixo.com",
  },
  {
    id: "mitrixo-workouts",
    name: "MITRIXO Workouts",
    category: "SaaS & CRMs",
    stack: ["Next.js", "Cloudflare Pages", "Pages Functions", "Cloudflare D1", "MCP", "Clerk Auth"],
    description:
      "Fitness and nutrition platform with 20 programs, 16 meal plans, trainer dashboards, and a D1-backed MCP server.",
    scope:
      "Full-stack training platform hosted on Cloudflare Pages and D1 with Streamable HTTP Model Context Protocol tools, AI coaching, trainer client assignments, and PDF exports.",
    capabilities: [
      "20 structured workout programs and 16 nutrition plans",
      "Natural-language activity logging via Cloudflare D1 MCP tools",
      "Trainer admin console for client program assignment",
      "Automated PDF workout and meal regimen builder",
    ],
    externalUrl: "https://workout.mitrixo.com",
  },
  {
    id: "alpha-calisthenics",
    name: "Alpha Calisthenics Platform",
    category: "SaaS & CRMs",
    stack: ["React 19", "Node.js", "Express", "Firebase", "Google Drive API", "Paymob API"],
    description:
      "Bilingual calisthenics coaching website and athlete dashboard with Paymob checkout and Drive video uploads.",
    scope:
      "Coaching subscriptions platform with English and Arabic views, three-step biometric onboarding, automated Google Drive form-check folders, and coach controls.",
    capabilities: [
      "English and Arabic bilingual coaching interface",
      "Biometric onboarding and 500MB form-check uploads to Drive",
      "Paymob card integration with HMAC webhook validation",
      "Coach mission console for assigning programs and links",
    ],
  },
  {
    id: "kaabapass",
    name: "KaabaPass",
    category: "SaaS & CRMs",
    stack: ["React", "TypeScript", "Stripe", "ICAO Passport MRZ Parser"],
    description:
      "Automated Umrah booking platform for US travelers with browser passport scanning and installments.",
    scope:
      "Self-serve Umrah travel portal combining client-side ICAO passport MRZ extraction, visa eligibility checks, package builders, and Stripe/Affirm payments.",
    capabilities: [
      "Client-side passport photo MRZ scanner",
      "Stripe, Affirm, and Klarna checkout gateways",
      "Interactive package, flight, and hotel SmartBuilder",
      "Automated visa eligibility validation rules",
    ],
    externalUrl: "https://kaabapass-com.vercel.app",
  },
  {
    id: "matchmaking-crm",
    name: "PureMatch Broker CRM and Client Portal",
    category: "SaaS & CRMs",
    stack: ["React", "Deno", "Resend", "LocalStorage"],
    description:
      "Matchmaking coordinator CRM and anonymous candidate portal with three-stage privacy gates.",
    scope:
      "Privacy-first matchmaking broker dashboard pairing internal client matching workflows with anonymous candidate portals that unlock details only upon mutual consent.",
    capabilities: [
      "Three-stage mutual consent disclosure handshake",
      "Isolated Deno transactional email dispatcher via Resend",
      "Post-date chemistry feedback collection workflows",
      "Automated staff follow-up scheduling",
    ],
  },
  {
    id: "egygrafx",
    name: "EGYGRAFX B2B Procurement Hub",
    category: "SaaS & CRMs",
    stack: ["React", "Vite", "Tailwind CSS v4", "Firebase", "Clerk"],
    description:
      "B2B large-format printing machinery configurator and multi-currency ROI procurement hub.",
    scope:
      "Industrial printing hardware matchmaker matching printheads, media widths, application sectors, and dynamic investment payback calculators.",
    capabilities: [
      "Application sector and substrate compatibility matrix",
      "Machine width and industrial printhead configurator",
      "Multi-currency unit economics and profit modeler",
      "Structured B2B sales lead parsing",
    ],
  },
  {
    id: "atplvector",
    name: "ATPL Vector",
    category: "Aviation & EdTech",
    stack: ["TypeScript", "React 19", "Vite", "Clerk", "Firebase", "Gemini 2.5 Flash", "MCP"],
    description:
      "EASA ATPL and PPL flight theory preparation suite with 14 subject labs and an AI ATC tutor.",
    scope:
      "Interactive aviation ground school combining syllabus mastery tracking, PANS-OPS hold calculators, METAR/TAF JSON decoders, and ICAO ATC radio roleplay.",
    capabilities: [
      "Conversational ICAO ATC radio simulator via Gemini 2.5 Flash",
      "Aerofoil, Altimeter, Hold Entry, and MCDU geometry labs",
      "Custom EASA regulation search Model Context Protocol server",
      "Single-device session protection and exam sitting planner",
    ],
    externalUrl: "https://atplvector.com",
  },
  {
    id: "skyweave",
    name: "SkyWeave Real-Weather & Optics Engine",
    category: "Aviation & EdTech",
    stack: [".NET 8", "C#", "WPF", "SimConnect", "AtmosphereMod 0.8.0", "Leaflet", "Cloudflare Pages"],
    description:
      "Free MIT open-source real-weather injection, 6-DOF airframe physics, and optical shader studio for MSFS 2024.",
    scope:
      "Out-of-process SimConnect weather platform with 3 operation modes (Direct, Live Preset, Atmosphere Only), 4-model NWP fusion, Tablet Web EFB, and Collins WXR-2100 tilt radar.",
    capabilities: [
      "4-station IDW METAR blending with HRRR, ICON-EU, GFS, and ECMWF upper air",
      "Burnham-Hallock wake vortices, solar-angle thermals, and GA/Airliner 6-DOF presets",
      "AtmosphereMod 0.8.0 DXIL optical shaders with 16 seasonal solar slots and night dimming",
      "Keyless NASA GIBS, GOES, and EUMETSAT satellite overlay plus NOAA NHC cyclone tracking",
    ],
    externalUrl: "https://skyweave.mitrixo.com",
  },
  {
    id: "mfc-dispatch",
    name: "MFC Dispatch (Misr Flying College)",
    category: "Aviation & EdTech",
    stack: ["React", "TypeScript", "Cloudflare Pages", "Cloudflare D1", "jsPDF", "Electron"],
    description:
      "Daily flight sortie schedule, C172R Weight and Balance, and ICAO flight plan suite for Misr Flying College.",
    scope:
      "Aviation academy dispatch platform covering the 24-aircraft EAA C172R fleet (`SU-BNT` to `SU-BTS`), bilateral Word/PDF flight releases, and live METAR/TAF monitoring.",
    capabilities: [
      "Conflict-checked daily sortie board with read-only viewer mode",
      "24-aircraft C172R Weight and Balance Figure 6-6/6-7 CG envelope plotter",
      "Bilingual Egypt NANSC and ICAO Doc 4444 flight plan exporter",
      "Electron Windows offline build synced with Cloudflare D1",
    ],
    externalUrl: "https://mfc-flight-ops.pages.dev",
  },
  {
    id: "aerosphere",
    name: "AeroSphere Studio",
    category: "Aviation & EdTech",
    stack: ["Electron", "TypeScript", "React 19", "SQLite", "WASM"],
    description:
      "Desktop co-op, career tracker, and dynamic LOD performance suite for Microsoft Flight Simulator 2024.",
    scope:
      "Unified Electron desktop client pairing WASM simulator hooks, shared cockpit coordination, and dynamic Level-of-Detail FPS tuning with cloud profiles.",
    capabilities: [
      "Shared cockpit co-op synchronization across pilot clients",
      "Real-time Dynamic LOD frame-rate stabilizer engine",
      "Persistent SQLite flight career logbooks and profiles",
      "Background delta auto-updater and cloud auth",
    ],
  },
  {
    id: "faa-test-guide",
    name: "FAA Knowledge and C172R Exam System",
    category: "Aviation & EdTech",
    stack: ["React", "TypeScript", "Firestore", "Cloudflare Pages"],
    description:
      "FAA PPL, IR, CPL, and C172R emergency procedures exam simulator for aviation cadets.",
    scope:
      "Interactive test-prep platform built for the Egyptian Aviation Academy with offline Firestore question banks, missed-item review queues, and figure supplements.",
    capabilities: [
      "PPL, IR, CPL, and C172R limitations question modes",
      "Firestore question sync with offline review persistence",
      "Missed-questions remediation queue",
      "Embedded aviation chart and supplement figure viewer",
    ],
    externalUrl: "https://c172r-quiz.pages.dev",
  },
  {
    id: "vegas-davinci-link-pro",
    name: "Vegas DaVinci Link Pro",
    category: "AI & Systems",
    stack: ["Python", "Model Context Protocol", "VEGAS Pro SDK", "DaVinci Resolve API"],
    description:
      "Bidirectional VEGAS Pro and DaVinci Resolve live bridge, XML sanitizer, and AI action scout.",
    scope:
      "Zero-telemetry offline editorial suite eliminating broken timelines between VEGAS Pro and Resolve via in-app NLE live links, MCP AI control, and motion scouting.",
    capabilities: [
      "Bidirectional live timeline streaming between VEGAS and Resolve",
      "Open-source NLE MCP server for Claude Desktop and Cursor",
      "Hardware-accelerated AI action scout cutting `[AI SELECTS]` tracks",
      "FCP XML v4/v5 sanitizer fixing Windows paths and framerates",
    ],
  },
  {
    id: "ai-mission-control",
    name: "AI Mission Control",
    category: "AI & Systems",
    stack: ["Python", "FastAPI", "Ollama CUDA", "LiteLLM", "ComfyUI", "n8n", "Cloud Run"],
    description:
      "Multi-device LAN local AI orchestrator linking RTX 4080 desktop and RTX 3070 laptop agents.",
    scope:
      "Private distributed AI ecosystem routing reasoning, coding, vision, and ComfyUI image models across dedicated home GPUs with SQLite task queues and Telegram control.",
    capabilities: [
      "Ollama CUDA and LiteLLM routing across Desktop and Laptop nodes",
      "FastAPI orchestrator with durable SQLite WAL task queue",
      "Integrated Open WebUI, ComfyUI API, and n8n Docker automation",
      "Telegram bot commands and Cloud Run polling worker agents",
    ],
  },
  {
    id: "autodesk-cleanup",
    name: "Autodesk Cleanup",
    category: "AI & Systems",
    stack: ["PowerShell", "XAML", "WPF", ".NET Framework", "Windows Registry"],
    description:
      "Elevated Windows WPF and PowerShell utility scrubbing stubborn Autodesk installations and registry keys.",
    scope:
      "Standalone portable administrator GUI that halts background licensing services, runs silent ODIS uninstalls, clears FLEXnet stores, and unblocks Windows IFEO installer locks.",
    capabilities: [
      "Automatic UAC Administrator elevation with live log GUI",
      "Service and background process termination sweeps",
      "Deep HKLM/HKCU Registry and IFEO unblocking cleaner",
      "Compiled standalone portable executable via ps2exe",
    ],
  },
  {
    id: "roadmappers",
    name: "Roadmappers",
    category: "AI & Systems",
    stack: ["Next.js 16", "React 19", "Turso LibSQL", "Drizzle ORM", "Whop SDK"],
    description:
      "Mentor learning roadmap platform built with Next.js 16, Turso LibSQL, and Whop SDK checkout.",
    scope:
      "Structured curriculum and skill-roadmap marketplace connecting technical mentors and students with gated Whop OAuth access, step progress checklists, and talent placement views.",
    capabilities: [
      "Whop SDK OAuth and automated course checkout gating",
      "Turso LibSQL edge database with Drizzle ORM schema",
      "Mentor roadmap builder and student checklist progress",
      "Verified completion portfolios for technical hiring",
    ],
  },
  {
    id: "syncwave",
    name: "SyncWave Audio Streamer",
    category: "IoT & Hardware",
    stack: ["C++", "Dear ImGui", "miniaudio", "CMake"],
    description:
      "Low-latency C++ Windows desktop utility streaming synchronized loopback audio to multiple devices.",
    scope:
      "Native C++ audio engine routing real-time loopback playback simultaneously across wired and Bluetooth endpoints with manual latency compensation and Butterworth filters.",
    capabilities: [
      "Simultaneous dual-output Windows audio loopback playback",
      "Microphone acoustic delay estimation and offset tuning",
      "Low-pass and high-pass Butterworth DSP filter stages",
      "Dear ImGui real-time phase and buffer telemetry panel",
    ],
  },
  {
    id: "inzan-locker",
    name: "MQTT Smart Locker Gateway",
    category: "IoT & Hardware",
    stack: ["Node.js", "MQTT", "Docker", "Cloudflare Tunnels", "PKPass"],
    description:
      "IoT middleware bridging cellular mobile PWAs securely to local gym MQTT locker hardware relays.",
    scope:
      "Zero-login physical relay controller connecting cellular web clients through outbound tunnels to hardware MQTT brokers with solenoid coil safety timers.",
    capabilities: [
      "Outbound Cloudflare and SSH tunnel hardware routing",
      "Auto-pulsing solenoid coil duration protection",
      "Zero-login cached credentials embedded in Apple Wallet passes",
      "Real-time relay unlock confirmation logging",
    ],
  },
  {
    id: "saitek-calibration",
    name: "Saitek DirectInput Calibration Deck",
    category: "IoT & Hardware",
    stack: ["C++", "Windows Multimedia APIs", "Dear ImGui", "MSFS SDK"],
    description:
      "Low-level Windows hardware calibration and simulator response suite for flight yokes and pedals.",
    scope:
      "Native C++ USB DirectInput utility reading raw sensor offsets from Saitek flight hardware with custom deadzone mapping, accompanied by MSFS C# atmospheric mods.",
    capabilities: [
      "WinMM USB hardware polling and raw axis diagnostics",
      "Mathematical response sensitivity curve configuration",
      "Offset calibration overrides for yokes and rudder pedals",
      "C# simulator environmental enhancement companion utilities",
    ],
  },
  {
    id: "chordmini",
    name: "ChordMini AI Music Analyzer",
    category: "IoT & Hardware",
    stack: ["Next.js", "TypeScript", "React", "Web Audio", "LLM Inference"],
    description:
      "Real-time chord recognition, beat tracking, lyrics transcription, and instrument visualizer web app.",
    scope:
      "Music theory web application extracting beat-synced chord progressions from uploaded audio and YouTube links with live piano roll and guitar fret diagrams.",
    capabilities: [
      "Automated beat tracking and chord progression detection",
      "Interactive piano keyboard and guitar diagram overlays",
      "Time-synced lyrics transcription pipeline",
      "Context-aware LLM harmonic structure explanations",
    ],
  },
  {
    id: "archiza",
    name: "ARCHIZA Studio Website",
    category: "Design & Visuals",
    stack: ["TypeScript", "React", "Cloudflare Pages", "Custom Motion"],
    description:
      "Global flagship site for ARCHIZA architecture, engineering, and turnkey design studio across Cairo, Milano, and Dubai.",
    scope:
      "Editorial architecture studio presentation built for founder Mulham Aziza, showcasing residential and commercial works across three international studio offices.",
    capabilities: [
      "Multi-city studio showcase for Cairo, Milano, and Dubai",
      "Curated architectural and turnkey interior galleries",
      "Fast edge static delivery on Cloudflare Pages",
      "Direct studio consultation and inquiry routing",
    ],
    externalUrl: "https://archiza.co",
  },
  {
    id: "gamen-world",
    name: "GAMÉN World",
    category: "Design & Visuals",
    stack: ["React", "TypeScript", "Three.js", "React Three Fiber", "Firebase", "Cloudflare Pages"],
    description:
      "Interactive 3D customization storefront for GAMÉN handcrafted wooden bowties and luxury accessories.",
    scope:
      "Brand experience and e-commerce storefront on Cloudflare Pages (`www.gamen.world` / `gamen.world`) using real-time Three.js 3D previews, scroll-linked unboxing sequences, and Web Audio sound synthesis.",
    capabilities: [
      "Interactive React Three Fiber 3D accessory customizer",
      "Scroll-linked layered unboxing choreography",
      "Synthesized Web Audio ambient tactile feedback",
      "Collection namespaces backed by Firebase",
    ],
    externalUrl: "https://gamen.world",
  },
  {
    id: "maba3rafsh",
    name: "MABA3RAFSH Party Game",
    category: "Design & Visuals",
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS v4", "Cloudflare D1", "QRCode"],
    description:
      "Multiplayer Egyptian-Arabic 2D mobile party game PWA on Cloudflare Pages with QR room joining.",
    scope:
      "Touch-first smartphone party game featuring a chaos wheel, group mini-games, bluff rounds, and instant QR lobby joins without app downloads.",
    capabilities: [
      "Instant QR code lobby generation and phone join flow",
      "Interactive chaos wheel and synchronized round timers",
      "Bilingual Arabic and English mobile-first game UI",
      "Edge room state persisted via Cloudflare D1",
    ],
    externalUrl: "https://maba3rafsh.pages.dev",
  },
  {
    id: "synccity",
    name: "SyncCity Multiplayer Game Kit",
    category: "Design & Visuals",
    stack: ["TypeScript", "React", "Vite", "Capacitor", "Swift", "Node.js"],
    description:
      "3D synthwave multiplayer city monorepo with shared server invariants, web shell, and iOS Game Center kit.",
    scope:
      "Full multiplayer city architecture workspace containing protocol specs, server invariant test harnesses, Web shell, and Swift Game Center native bridges.",
    capabilities: [
      "Shared multiplayer vehicle and character state protocol",
      "Monorepo server, web shell, and shared packages workspaces",
      "Swift iOS Game Center and Capacitor native templates",
      "Verified server invariant test harness",
    ],
  },
  {
    id: "coptic-pascha",
    name: "Coptic Pascha Guide",
    category: "Design & Visuals",
    stack: ["React 19", "TypeScript", "Vite 6", "Tailwind CSS v4", "bible-api.com"],
    description:
      "Trilingual digital Holy Week liturgical reader displaying English, Coptic, and Arabic side by side.",
    scope:
      "Liturgical study and sanctuary companion displaying aligned parallel columns in English, Unicode Coptic, and diacritic Arabic across all hours of Holy Week.",
    capabilities: [
      "Synchronized English, Coptic, and Arabic Amiri text layout",
      "Deacon Mode liturgical cues and day/night hour switcher",
      "Accessibility font scaler (`SM` through `XL`)",
      "Integrated live Bible verse lookup and Pascha prayers",
    ],
  },
  {
    id: "mi5a-portfolio",
    name: "Mitry Visuals Creative Portfolio (mi5a.com)",
    category: "Design & Visuals",
    stack: ["React 19", "Vite 6", "Formspree", "JSON CMS", "GitHub Pages"],
    description:
      "Founder filmmaking, VFX, photography, and full-stack software portfolio powered by runtime JSON catalogs.",
    scope:
      "Multidisciplinary creative and technical hub showcasing international Society of PLAY VFX reels, photography, architectural work, and software services with inline reel playback.",
    capabilities: [
      "Runtime JSON content and compiled project catalog loader",
      "Inline Instagram Reel modal player preserving session flow",
      "Service scope pricing modals and Formspree lead intake",
      "Bilingual and multi-discipline credentials presentation",
    ],
    externalUrl: "https://mi5a.com",
  },
];

const categories = [
  "All",
  "SaaS & CRMs",
  "Aviation & EdTech",
  "AI & Systems",
  "IoT & Hardware",
  "Design & Visuals",
] as const;

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const filteredProjects = projectsData.filter((project) => {
    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !query ||
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
      project.stack.some((tech) => tech.toLowerCase().includes(query)) ||
      project.capabilities.some((cap) => cap.toLowerCase().includes(query));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="portfolio" className="section-block">
      <div className="container">
        <div className="section-head section-head--compact">
          <h2>Shipped systems registry</h2>
          <p className="lead text-ink-2">
            Thirty shipped SaaS platforms, aviation dispatch tools, local AI labs, and visual products.
          </p>
        </div>

        <div className="portfolio-controls">
          <div>
            <label htmlFor="portfolio-search" className="visually-hidden">
              Filter systems by name, technology, or capability
            </label>
            <input
              id="portfolio-search"
              name="portfolio-search"
              type="search"
              placeholder="Filter by technology or keyword (React, Cloudflare, Python, MCP, C++)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="field"
            />
          </div>

          <div className="chip-row" role="group" aria-label="Filter by system category">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className="filter-chip"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="registry-meta" role="status" aria-live="polite">
          <span>
            Showing <span className="measured text-cool">{filteredProjects.length}</span> of{" "}
            <span className="measured">{projectsData.length}</span> systems
          </span>
          {searchQuery && <span>Filtered by query</span>}
        </div>

        <ul className="panels ledger-list">
          {filteredProjects.map((project) => (
            <li key={project.id} className="ledger-item">
              <div className="ledger-item__meta">
                <h3>{project.name}</h3>
                <span className="ledger-item__category">{project.category}</span>
              </div>

              <p className="ledger-item__desc">{project.description}</p>

              <div className="ledger-item__stack">
                {project.stack.slice(0, 3).map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="stack-tag">+{project.stack.length - 3}</span>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="btn btn--quiet"
                >
                  Inspect
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {activeProject && (
        <div
          className="dialog-backdrop"
          onClick={() => setActiveProject(null)}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="dialog-panel"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dialog-header">
              <div>
                <p className="text-sm text-muted">{activeProject.category}</p>
                <h3 id="project-dialog-title" style={{ marginTop: "var(--space-2xs)" }}>
                  {activeProject.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="btn btn--quiet"
              >
                Close
              </button>
            </div>

            <div>
              <p className="text-sm text-muted" style={{ marginBottom: "var(--space-xs)" }}>
                Project scope
              </p>
              <p className="text-ink-2">{activeProject.scope}</p>
            </div>

            <div>
              <p className="text-sm text-muted" style={{ marginBottom: "var(--space-xs)" }}>
                Technical capabilities
              </p>
              <ul className="dialog-list">
                {activeProject.capabilities.map((cap) => (
                  <li key={cap}>{cap}</li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-sm text-muted" style={{ marginBottom: "var(--space-xs)" }}>
                Technology stack
              </p>
              <div className="ledger-item__stack">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="stack-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {activeProject.externalUrl && (
              <div style={{ paddingTop: "var(--space-sm)", borderTop: "var(--rule-hair) solid var(--color-rule)" }}>
                <a
                  href={activeProject.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--primary"
                >
                  Open application
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
