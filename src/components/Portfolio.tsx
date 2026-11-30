"use client";

import React, { useEffect, useState } from "react";

interface Project {
  id: string;
  name: string;
  category:
    | "SaaS & CRMs"
    | "IoT & Hardware"
    | "Systems & Utilities"
    | "Aviation & EdTech"
    | "Design & Visuals";
  stack: string[];
  description: string;
  scope: string;
  capabilities: string[];
  externalUrl?: string;
}

const projectsData: Project[] = [
  {
    id: "alpha-calisthenics",
    name: "Alpha Calisthenics Platform",
    category: "SaaS & CRMs",
    stack: ["React", "Firebase Auth", "Google Drive API", "Paymob API"],
    description: "Custom calisthenics coaching website and athlete onboarding manager.",
    scope:
      "Coaching subscriptions portal with multi-step biometrics onboarding, video uploads directly to specific Google Drive directories, and Paymob payment gateway integration.",
    capabilities: [
      "English and Arabic localization",
      "Firebase Google Auth",
      "Coach mission dashboard",
      "Paymob webhook verification",
    ],
  },
  {
    id: "atplvector",
    name: "EASA Flight Theory Engine",
    category: "Aviation & EdTech",
    stack: ["TypeScript", "React", "TailwindCSS", "Gemini 2.5 Flash API"],
    description: "Interactive aviation theory preparation platform for EASA pilots.",
    scope:
      "Flight preparation study platform with progress trackers, weather METAR/TAF JSON decoders, and conversational ATC voice roleplays.",
    capabilities: [
      "ATC roleplay voice simulator",
      "Progress mastery tracker",
      "Aerofoil geometry force visualizer",
      "METAR and TAF decoder engine",
    ],
  },
  {
    id: "autodesk-fixer",
    name: "Autodesk Registry and License Scrubber",
    category: "Systems & Utilities",
    stack: ["C#", "WPF", "PowerShell"],
    description: "Graphical system utility for purging Autodesk licensing remnants.",
    scope:
      "Graphical cleaner application to silence lingering background services and scrub Autodesk keys from the Windows registry.",
    capabilities: [
      "UAC administrative auto-elevation",
      "Registry key sanitization",
      "ODIS silent uninstall sweeps",
      "Active process termination",
    ],
  },
  {
    id: "coptic-pascha",
    name: "Trilingual Liturgical Reader",
    category: "Design & Visuals",
    stack: ["React", "TailwindCSS", "Bible-API"],
    description: "Trilingual digital companion for Holy Week liturgical rites.",
    scope:
      "Liturgical reading application displaying synchronized parallel columns in English, Coptic, and Arabic Amiri fonts.",
    capabilities: [
      "Trilingual layout alignment",
      "Deacon hymn markers",
      "Dynamic font scaling controls",
      "External Bible search integration",
    ],
  },
  {
    id: "dec-tracker",
    name: "DEC Milestone and Activity Tracker",
    category: "SaaS & CRMs",
    stack: ["React 19", "Supabase", "C# Background Service", "Zoho Mail API"],
    description: "Milestone tracker and active monitoring dashboard for Dar Al Khalij Engineering.",
    scope:
      "Operational tracker tracing active milestones, integrated with a C# desktop time tracker logging window context switches.",
    capabilities: [
      "Supabase Realtime WebSockets",
      "Zoho business email sync",
      "Automated invoice creator",
      "C# idle time and title tracker",
    ],
  },
  {
    id: "egygrafx",
    name: "EGYGRAFX B2B Procurement Hub",
    category: "SaaS & CRMs",
    stack: ["React", "Vite", "Tailwind CSS v4", "Firebase", "Clerk"],
    description: "Serverless B2B printing equipment matchmaker platform.",
    scope:
      "Industrial printing matchmaker dashboard utilizing application sector filters and dynamic cost calculations.",
    capabilities: [
      "Application sector filter matrix",
      "Width and printhead parameter configurator",
      "Multi-currency ROI profit modeler",
      "Structured leads parser",
    ],
  },
  {
    id: "faa-test-guide",
    name: "FAA Knowledge Examination System",
    category: "Aviation & EdTech",
    stack: ["React", "Firestore", "LocalStorage"],
    description: "FAA pilot test simulator for the Egyptian Aviation Academy.",
    scope:
      "Interactive study engine backing candidate preparations for FAA Knowledge Exams.",
    capabilities: [
      "PPL, IR, CPL question selectors",
      "Firestore auto-sync",
      "Incorrect answers review queue",
      "Visual supplement graphic support",
    ],
  },
  {
    id: "feasibility-study",
    name: "TAQA Facilities Feasibility Modeler",
    category: "Design & Visuals",
    stack: ["Next.js", "Framer Motion", "Python"],
    description:
      "Asset feasibility platform comparing facility renewal versus reconstruction for TAQA distribution.",
    scope:
      "Interactive platform mapping refurbishment sunk costs versus reconstruction ROI projections.",
    capabilities: [
      "Refurbishment cost models",
      "Scroll-guided slide presentation decks",
      "Whisper speech-to-text transcribers",
      "Civil defense regulations checklists",
    ],
  },
  {
    id: "gameneg-storefront",
    name: "GAMÉN 3D Customization Storefront",
    category: "Design & Visuals",
    stack: ["React", "Three.js", "React Three Fiber", "Firebase"],
    description: "Interactive storefront showcasing hand-crafted accessories.",
    scope:
      "Retail storefront using procedural 3D model customization and interactive layouts.",
    capabilities: [
      "3D dynamic model visualizers",
      "Spring-based box emergence animations",
      "Horizontal scrolling collection timelines",
      "Isolated collection namespaces",
    ],
  },
  {
    id: "gameneg-landing",
    name: "GAMÉN Brand Experience",
    category: "Design & Visuals",
    stack: ["React", "TailwindCSS", "Framer Motion", "Web Audio API"],
    description: "Interactive brand showcase featuring wooden bowties and custom centerpieces.",
    scope:
      "Scroll-linked interactive page featuring 3D tilt customizers and timeline carving stories.",
    capabilities: [
      "3D tilt configuration",
      "Scroll-triggered unboxing transitions",
      "Synthesized ambient audio effects",
      "Layered component parallax",
    ],
  },
  {
    id: "inzan-platform",
    name: "INZAN Fitness Platform PWA",
    category: "SaaS & CRMs",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "Stripe", "Firebase"],
    description:
      "Fitness platform with portals for members, coaches, nutritionists, and administrators.",
    scope:
      "Fitness ecosystem incorporating recovery calculations and Stripe subscription portals.",
    capabilities: [
      "Recovery Coach and wearable data",
      "Trainer consultation calendar",
      "IoT temperature and lighting control panels",
      "Real-time Kitchen Display System (KDS)",
    ],
  },
  {
    id: "inzan-locker",
    name: "MQTT Smart Locker Gateway",
    category: "IoT & Hardware",
    stack: ["HTML", "MQTT", "Cloud Run", "SSH Secure Tunnels"],
    description: "MQTT smart locker middleware bridge.",
    scope:
      "Outbound secure tunnel connection routing mobile client check-outs to physical locker relays.",
    capabilities: [
      "Zero-login credential caching",
      "Pulsing solenoid coil guards",
      "Outbound Pinggy and Bore tunnels",
      "Apple Wallet pkpass generation",
    ],
  },
  {
    id: "joyful-mendel",
    name: "Saitek DirectInput Calibration Deck",
    category: "IoT & Hardware",
    stack: ["C++", "Windows Multimedia APIs", "Dear ImGui"],
    description: "Saitek flight yoke and rudder pedal direct calibration utility.",
    scope:
      "Low-level calibration desktop utility reading DirectInput offsets from connected Saitek flight hardware.",
    capabilities: [
      "WinMM USB hardware scan hooks",
      "Interactive yoke and rudder UI dashboard",
      "Calibration offset overrides",
      "Mathematical input response curves",
    ],
  },
  {
    id: "kaabapass",
    name: "Umrah Travel Booking Automator",
    category: "SaaS & CRMs",
    stack: ["React", "TypeScript", "Stripe", "ICAO Passport MRZ Parser"],
    description: "Direct Umrah travel booking system for US travelers.",
    scope:
      "Umrah bookings portal with client-side passport scanning parser and visa rule eligibility validators.",
    capabilities: [
      "Client passport photo scanner",
      "Affirm and Klarna installments",
      "Dynamic package configurator",
      "Visa rule validation engine",
    ],
  },
  {
    id: "matchmaking-crm",
    name: "PureMatch Broker CRM and Client Portal",
    category: "SaaS & CRMs",
    stack: ["React", "Deno", "Resend", "LocalStorage"],
    description: "Matchmaker CRM and anonymous candidate portal.",
    scope:
      "Privacy-focused matchmaking CRM providing candidate portals with three-stage client data privacy gates.",
    capabilities: [
      "Three-stage privacy gate handshake",
      "Isolated Deno email dispatcher",
      "Post-date chemistry feedback loops",
      "Automated staff follow-up check-ins",
    ],
  },
  {
    id: "mi5a-com",
    name: "Mitry Visuals Creative Portfolio",
    category: "Design & Visuals",
    stack: ["React", "TailwindCSS", "Formspree", "JSON Database"],
    description: "Interactive visual artist, pilot, and engineer portfolio dashboard.",
    scope:
      "Dynamic creative hub demonstrating portfolio galleries and in-app Instagram reel visual players.",
    capabilities: [
      "Dynamic catalog runtime load",
      "Categorized project index",
      "Embedded Instagram Reel modal",
      "Custom intro sequence",
    ],
  },
  {
    id: "mi5a-gh-pages",
    name: "WebGL Spatial Parallax Engine",
    category: "Design & Visuals",
    stack: ["HTML5", "CSS4", "JavaScript", "Framer Motion"],
    description: "Interactive creative portfolio with scroll parallax spatial grids.",
    scope:
      "Personal airspace site featuring cursor-following 3D perspective grids and timeline carousels.",
    capabilities: [
      "Canvas particle renderer",
      "Scroll-linked drag project carousel",
      "3D pointermove spatial grids",
      "CSS 3D perspective transforms",
    ],
  },
  {
    id: "mitrixio-portal",
    name: "MITRIXO SaaS Studio Gateway",
    category: "Design & Visuals",
    stack: ["Next.js 16", "Tailwind CSS 4", "Cloudflare Pages", "D1"],
    description: "Studio gateway, real-time portfolio index, and Cloudflare D1 intake portal.",
    scope:
      "Primary landing gateway for MITRIXO connecting live WebRTC tools, full studio registry, and D1 waitlist capture.",
    capabilities: [
      "Static export on Cloudflare Pages",
      "Edge Functions with D1 database",
      "Searchable 23-system ledger",
      "Live production telemetry embeds",
    ],
  },
  {
    id: "presentation-generator",
    name: "XML Document Slide Compiler",
    category: "Systems & Utilities",
    stack: ["Python", "python-docx", "python-pptx"],
    description: "Document-to-presentation automation engine.",
    scope:
      "Python pipeline analyzing Microsoft Word XML structures and building formatted PowerPoint slide decks.",
    capabilities: [
      "In-place XML image map parsing",
      "Multi-slide batch generation",
      "Adaptive vertical image placement",
      "Structured dark slide styling",
    ],
  },
  {
    id: "save-tarek",
    name: "Linguistic Humanizer Pipeline",
    category: "Systems & Utilities",
    stack: ["Python", "python-docx", "Gemini 3.5 API"],
    description: "Custom document rephrasing and semantic optimizer pipeline.",
    scope:
      "French text rephrasing service using Gemini API structured outputs to refine academic and professional docx documents.",
    capabilities: [
      "Microsoft Word file parser",
      "Syntactic inversion rephrasing model",
      "Tone cadence configuration",
      "Document layout preservation",
    ],
  },
  {
    id: "strike-boxing-crm",
    name: "Strike Boxing Member Management CRM",
    category: "SaaS & CRMs",
    stack: ["React 19", "Vite", "Firebase Firestore"],
    description: "Custom gym management platform and client pipelines.",
    scope:
      "Branch operations CRM tracing lead stages, payments, session balances, and coach schedulers.",
    capabilities: [
      "Lead conversion tracking maps",
      "Sequential Member ID transaction counter",
      "Instapay 12-digit reference check",
      "Super-admin role configurations",
    ],
  },
  {
    id: "syncwave",
    name: "SyncWave Multi-Device Audio Streamer",
    category: "IoT & Hardware",
    stack: ["C++", "Dear ImGui", "miniaudio"],
    description: "Windows GUI low-latency multi-device audio player.",
    scope:
      "C++ desktop application capturing loopback output and streaming to multiple output devices simultaneously with latency corrections.",
    capabilities: [
      "Dual playback device loopback stream",
      "Acoustic calibration mic estimations",
      "Low and high-pass Butterworth filters",
      "Manual phase-nulling alignments",
    ],
  },
  {
    id: "workout-mitrixo",
    name: "MITRIXO Health Coach MCP Server",
    category: "SaaS & CRMs",
    stack: ["Next.js", "Model Context Protocol", "OpenAI API"],
    description: "AI-powered fitness tracking application.",
    scope:
      "Fitness application bridging a Next.js client with an MCP server to log activities in natural language.",
    capabilities: [
      "Conversational activity logger",
      "SSE and HTTP Model Context Protocol tools",
      "Offline activity logs queue caching",
      "Python PDF regimen handout builder",
    ],
    externalUrl: "https://workout.mitrixo.com",
  },
];

const categories = [
  "All",
  "SaaS & CRMs",
  "IoT & Hardware",
  "Systems & Utilities",
  "Aviation & EdTech",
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
            Twenty-three completed SaaS products, IoT bridges, flight simulators, and visual platforms.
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
              placeholder="Filter by technology or keyword (React, MQTT, C++, WebRTC)..."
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
