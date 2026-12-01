"use client";

import React, { useRef, useState } from "react";
import Portfolio from "@/components/Portfolio";
import BrandDNA from "@/components/BrandDNA";
import FounderProfile from "@/components/FounderProfile";

export default function HomeClient() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const emailInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      setStatus("error");
      setStatusMessage("Enter your work email address first.");
      emailInputRef.current?.focus();
      return;
    }

    if (!emailRegex.test(trimmed)) {
      setStatus("error");
      setStatusMessage("That address looks incomplete. Use name@company.com.");
      emailInputRef.current?.focus();
      return;
    }

    setStatus("submitting");
    setStatusMessage("");
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json()) as { error?: string };

      if (response.ok) {
        setStatus("success");
        setStatusMessage("Added to the MITRIXO studio launch queue.");
        setEmail("");
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Could not save your address. Try again in a minute.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Connection failed. Check your network and try again.");
    }
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="site-header" id="top">
        <div className="container site-header__bar">
          <a href="#top" className="brand-mark" aria-label="MITRIXO home">
            <img src="/logo.png" width={120} height={32} alt="MITRIXO" />
          </a>

          <nav className="site-nav" aria-label="Primary">
            <a href="#products" className="nav-link">
              Products
            </a>
            <a href="#portfolio" className="nav-link">
              Work
            </a>
            <a href="#brand-dna" className="nav-link">
              Origin
            </a>
            <a href="#founder" className="nav-link">
              Founder
            </a>
            <a
              href="https://videocall.mitrixo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              VideoCall
            </a>
            <a
              href="https://workout.mitrixo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Workout
            </a>
            <a href="#inquire" className="nav-link text-accent">
              Inquire
            </a>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "Close menu" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-nav" className="mobile-drawer" aria-label="Mobile primary">
            <div className="container">
              <ul className="mobile-drawer__list">
                <li>
                  <a href="#products" className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                    Products
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                    Work
                  </a>
                </li>
                <li>
                  <a href="#brand-dna" className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                    Origin
                  </a>
                </li>
                <li>
                  <a href="#founder" className="mobile-drawer__link" onClick={() => setMenuOpen(false)}>
                    Founder
                  </a>
                </li>
                <li>
                  <a
                    href="https://videocall.mitrixo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-drawer__link"
                  >
                    VideoCall
                  </a>
                </li>
                <li>
                  <a
                    href="https://workout.mitrixo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-drawer__link"
                  >
                    Workout
                  </a>
                </li>
                <li>
                  <a href="#inquire" className="mobile-drawer__link text-accent" onClick={() => setMenuOpen(false)}>
                    Inquire
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        <section className="hero">
          <div className="container hero__grid">
            <div className="hero__copy">
              <h1>Software systems built from silicon to cloud.</h1>
              <p className="lead text-ink-2">
                MITRIXO engineers custom SaaS platforms, IoT middleware, and visual products.
              </p>
              <div className="hero__actions">
                <a href="#inquire" className="btn btn--primary">
                  Start a project
                </a>
                <a href="#portfolio" className="btn btn--quiet">
                  Browse 31 systems
                </a>
              </div>
            </div>

            <div className="panels ledger-hero" aria-label="MITRIXO studio overview">
              <div className="panel-cell panel-cell--recessed ledger-hero__top">
                <span className="reading">31</span>
                <p className="text-sm text-muted">Shipped client and studio systems in the active registry</p>
              </div>

              <div className="ledger-hero__split">
                <div>
                  <span className="measured text-cool">videocall.mitrixo.com</span>
                  <p className="text-sm text-ink-2">
                    Encrypted WebRTC conferencing and Watch Party rooms on Cloudflare edge workers.
                  </p>
                  <a
                    href="https://videocall.mitrixo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Open VideoCall
                  </a>
                </div>

                <div>
                  <span className="measured text-cool">workout.mitrixo.com</span>
                  <p className="text-sm text-ink-2">
                    Conversational fitness logger powered by Model Context Protocol and Next.js.
                  </p>
                  <a
                    href="https://workout.mitrixo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-link"
                  >
                    Open Workout
                  </a>
                </div>
              </div>

              <div className="panel-cell panel-cell--recessed ledger-hero__foot">
                <a href="#founder" className="inline-link text-accent">
                  Michael Mitry
                </a>
                <a href="mailto:hello@mitrixo.com" className="measured inline-link">
                  hello@mitrixo.com
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="products" className="band-deep">
          <div className="container">
            <div className="section-head">
              <h2>Live software in production</h2>
              <p className="lead text-ink-2">
                Peer-to-peer video rooms running directly on edge sockets, available without signups or installs.
              </p>
            </div>

            <div className="product-split">
              <figure className="capture-frame">
                <img
                  src="/captures/videocall.png"
                  width={1280}
                  height={800}
                  alt="MITRIXO VideoCall live room launcher screen showing private conference controls"
                  loading="eager"
                />
              </figure>

              <div className="product-specs">
                <div>
                  <h3>MITRIXO VideoCall</h3>
                  <p className="text-ink-2" style={{ marginTop: "var(--space-sm)" }}>
                    Direct peer-to-peer video calls up to 10 participants with Watch Together video sync, collaborative whiteboard, screen sharing, and local recording.
                  </p>
                </div>

                <dl className="spec-list">
                  <div className="spec-row">
                    <dt>Infrastructure</dt>
                    <dd className="measured text-cool">Cloudflare Workers, Durable Objects</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Transport</dt>
                    <dd className="measured text-cool">WebRTC mesh, SRTP, DTLS</dd>
                  </div>
                  <div className="spec-row">
                    <dt>Room capacity</dt>
                    <dd className="measured">10 peers</dd>
                  </div>
                </dl>

                <div>
                  <a
                    href="https://videocall.mitrixo.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--quiet"
                  >
                    Open VideoCall
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Portfolio />

        <BrandDNA />

        <FounderProfile />

        <section id="inquire" className="section-block section-block--ruled">
          <div className="container inquire-grid">
            <div className="dna-copy">
              <h2>Work with MITRIXO</h2>
              <p className="lead text-ink-2">
                Send architectural requirements directly by email, or leave your work address for release updates and availability.
              </p>
              <div>
                <a href="mailto:hello@mitrixo.com" className="measured inline-link">
                  hello@mitrixo.com
                </a>
              </div>
            </div>

            <div className="panels">
              <div className="panel-cell">
                <form onSubmit={handleSubmit} className="inquire-form" noValidate>
                  <label htmlFor="waitlist-email" className="inquire-form__label">
                    Work email
                  </label>

                  <div className="inquire-form__row">
                    <input
                      ref={emailInputRef}
                      id="waitlist-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="name@company.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (status === "error") setStatus("idle");
                      }}
                      disabled={status === "submitting"}
                      aria-invalid={status === "error"}
                      aria-describedby="waitlist-help"
                      className="field"
                    />
                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      aria-busy={status === "submitting"}
                      className="btn btn--primary"
                    >
                      {status === "submitting" ? "Sending..." : "Request contact"}
                    </button>
                  </div>

                  <p
                    id="waitlist-help"
                    role="status"
                    aria-live="polite"
                    className={
                      status === "error"
                        ? "signup__help signup__help--error"
                        : status === "success"
                        ? "signup__help signup__help--ok"
                        : "signup__help"
                    }
                  >
                    {status !== "idle" ? statusMessage : ""}
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div className="footer-colophon">
            <img src="/logo.png" width={120} height={32} alt="MITRIXO" style={{ height: "32px", width: "auto" }} />
            <p className="text-sm text-muted">
              MITRIXO Enterprise Software House and SaaS Product Studio. Incorporating Mitry Visuals creative studio. Studio Edition 2026.
            </p>
          </div>

          <div className="footer-links">
            <a href="#portfolio" className="nav-link">
              System Portfolio
            </a>
            <a
              href="https://videocall.mitrixo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              VideoCall
            </a>
            <a
              href="https://workout.mitrixo.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              Workout Platform
            </a>
            <a
              href="https://mi5a.com"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-link"
            >
              mi5a.com
            </a>
            <a href="mailto:hello@mitrixo.com" className="nav-link">
              hello@mitrixo.com
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
