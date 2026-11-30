"use client";

import React from "react";

const founderStats = [
  { value: "9+", label: "Years across design, film, and code" },
  { value: "67+", label: "Delivered visual and software projects" },
  { value: "27+", label: "Clients worldwide" },
];

const credentials = [
  {
    label: "Filmmaking and VFX",
    detail:
      "Society of PLAY (2024 to Present) and Mitry Visuals: international campaigns, After Effects, Premiere Pro, DaVinci Resolve, Blender, and Cinema4D.",
  },
  {
    label: "Commercial Aviation",
    detail:
      "Licensed Commercial Pilot (CPL, EASA Certified): EASA regulations, IFR procedures, and PANS-OPS.",
  },
  {
    label: "Architecture",
    detail:
      "B.Sc. Architecture and Environmental Design, Arab Academy for Science and Technology (2024). Graduation project “ReviveTech” (Grade A-), plus architectural training at ProfilerZ Consultant and Hill International.",
  },
  {
    label: "Engineering Stack",
    detail:
      "React 19, TypeScript, Next.js, Tailwind CSS v4, Node.js, C++, C#, Python, Cloudflare Workers and D1, Firebase, and Supabase.",
  },
];

export default function FounderProfile() {
  return (
    <section id="founder" className="section-block">
      <div className="container">
        <div className="section-head">
          <h2>Founded by Michael Magdy Mitry</h2>
          <p className="lead text-ink-2">
            Architect, EASA-certified commercial pilot, filmmaker, and full-stack engineer based in New Cairo, Egypt.
          </p>
        </div>

        <div className="founder-grid">
          <div className="founder-aside">
            <figure className="founder-portrait">
              <img
                src="/founder.png"
                width={1381}
                height={1621}
                alt="Michael Magdy Mitry, founder of MITRIXO"
              />
            </figure>

            <div className="founder-identity">
              <p className="text-accent" style={{ fontWeight: 500 }}>
                Michael Magdy Mitry
              </p>
              <p className="text-sm text-muted">New Cairo, Egypt</p>
            </div>

            <div className="founder-links">
              <a
                href="https://mi5a.com"
                target="_blank"
                rel="noopener noreferrer"
                className="measured inline-link text-cool"
              >
                mi5a.com
              </a>
              <a
                href="https://linkedin.com/in/michaelmagdymitry"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                LinkedIn
              </a>
              <a
                href="https://instagram.com/mitry.visuals"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="panels">
            <div className="founder-stats">
              {founderStats.map((stat) => (
                <div key={stat.label}>
                  <span className="reading text-cool">{stat.value}</span>
                  <p className="text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="panel-cell">
              <p className="text-ink-2">
                A background across Architecture, Commercial Aviation, and Filmmaking defines how MITRIXO builds software. From EASA flight training engines and custom club CRMs to commercial VFX pipelines at Society of PLAY, every engagement combines spatial structure with production code.
              </p>
            </div>

            <div className="panel-cell panel-cell--recessed">
              <dl className="spec-list">
                {credentials.map((item) => (
                  <div key={item.label} className="spec-row">
                    <dt>{item.label}</dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
