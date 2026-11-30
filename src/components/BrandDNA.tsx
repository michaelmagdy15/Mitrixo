"use client";

import React from "react";

const formulaBlocks = [
  {
    symbol: "M",
    title: "Mitry Signature",
    body: "Rooted in the family name of creator Michael Mitry, representing accountability, personal integrity, and visual art mastery.",
  },
  {
    symbol: "01",
    title: "Problem Solvers",
    body: "Operating as system magicians. We do not work within the boundaries of standard templates. If a technical challenge exists, we solve it.",
  },
  {
    symbol: "1/0",
    title: "Binary Foundations",
    body: "The letters I and O represent 1 and 0: the baseline binary code that powers all computation.",
  },
  {
    symbol: "X",
    title: "The X Bridge",
    body: "The letter X stands as the crossing vector between the 1 and the 0, bridging hardware, software, inputs, and outputs.",
  },
];

export default function BrandDNA() {
  return (
    <section id="brand-dna" className="band-elevated">
      <div className="container dna-grid">
        <div className="dna-copy">
          <h2>The magician in the machine</h2>
          <p className="text-ink-2">
            MITRIXO is a direct formula of engineering capability and identity, bridging complex software logic, low-level computation, and physical hardware inputs.
          </p>
          <div className="dna-quote">
            <blockquote>
              “As developers, we operate as magicians in the matrix: any problem that comes across, we solve.”
            </blockquote>
            <cite>Michael Magdy Mitry, founder</cite>
          </div>
        </div>

        <div className="panels dna-cells">
          {formulaBlocks.map((item) => (
            <div key={item.title} className="dna-cell">
              <span className="dna-cell__symbol" aria-hidden="true">
                {item.symbol}
              </span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
