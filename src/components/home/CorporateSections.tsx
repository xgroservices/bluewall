"use client";

import BusinessStatistics from "@/components/home/BusinessStatistics";

import { useState } from "react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";

const capabilities = [
  {
    name: "Marine & Maritime Solutions",
    description: "Integrated maritime solutions addressing operational, technical and commercial requirements."
  },
  {
    name: "Industrial Solutions & Manufacturing",
    description: "Industrial capabilities supporting manufacturing and operational requirements."
  },
  {
    name: "Engineering Inspection & Quality Control",
    description: "Engineering inspection and quality control services supporting project requirements."
  },
  {
    name: "Marine & Industrial Inspection",
    description: "Inspection solutions across marine assets and industrial environments."
  },
  {
    name: "Engineering & Technical Services",
    description: "Technical and engineering support for diverse industrial and maritime requirements."
  },
  {
    name: "Global Procurement & Sourcing",
    description: "International sourcing and procurement of equipment, materials and industrial supplies."
  },
  {
    name: "Marine Equipment & Ship Supplies",
    description: "Marine equipment and operational supplies for commercial vessels."
  },
  {
    name: "Industrial Materials",
    description: "Sourcing and supply of materials for industrial and manufacturing applications."
  },
  {
    name: "Project Management",
    description: "Coordinated project support across technical, procurement and operational activities."
  },
  {
    name: "International Trading & Distribution",
    description: "Trading and distribution solutions connecting suppliers with international business requirements."
  }
];

const sectors = [
  { name: "Marine & Maritime", color: "#008dce" },
  { name: "Shipping", color: "#367dcb" },
  { name: "Industrial Manufacturing", color: "#35ab91" },
  { name: "Engineering", color: "#007d87" },
  { name: "Procurement & Supply", color: "#62b9df" },
  { name: "International Trade", color: "#365cc7" }
];

export default function CorporateSections() {
  const [active, setActive] = useState<number | null>(null);
  const [activeSector, setActiveSector] = useState<number | null>(null);

  return (
    <div className="corporate-editorial">

      <section id="about" className="ce-intro">
        <div className="ce-container">
          <h2 className="ce-intro-title">
            Integrated solutions
            <br/>
            <span>for a connected global industry.</span>
          </h2>

          <div className="ce-intro-grid">
            <div aria-hidden="true"/>
            <div className="ce-intro-copy">
              <p>
                We bring together marine, industrial and engineering
                capabilities to address complex business requirements
                across international markets.
              </p>
              <p>
                From technical services and quality control to global
                procurement and distribution, AYDINIX connects expertise,
                resources and opportunities through an integrated approach.
              </p>
              <a className="ce-link" href="#services">
                Discover our capabilities <ArrowUpRight size={17}/>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="ce-capabilities">
        <div className="ce-container ce-two-col">

          <div className="ce-description">
            <span className="ce-label">What we do</span>
            <p>
              We combine technical capabilities, industrial solutions
              and global sourcing to support businesses across
              marine, manufacturing and engineering sectors.
            </p>
          </div>

          <div className="ce-services-list">
            {capabilities.map((service, index) => (
              <div className="ce-service-item"
                   id={`service-${index}`}
                   key={service.name}>
                <button
                  className="ce-service-button"
                  aria-expanded={active === index}
                  aria-controls={`ce-detail-${index}`}
                  onClick={() => setActive(active === index ? null : index)}
                >
                  <span>{service.name}</span>
                  {active === index
                    ? <Minus size={19} strokeWidth={1.4}/>
                    : <Plus size={19} strokeWidth={1.4}/>}
                </button>

                <div
                  id={`ce-detail-${index}`}
                  className={`ce-service-detail ${active === index ? "expanded" : ""}`}
                  aria-hidden={active !== index}
                >
                  <div>
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      <BusinessStatistics />

      <section
  id="industries"
  className="ce-sectors ce-interactive-sectors"
  onMouseLeave={() => setActiveSector(null)}
>
  <div className="ce-sector-ambient" aria-hidden="true">
    {sectors.map((sector, index) => (
      <div
        key={sector.name}
        className={`ce-sector-glow ${activeSector === index ? "visible" : ""}`}
        style={{
          background: `radial-gradient(ellipse at bottom left, ${sector.color} 0%, ${sector.color}55 27%, transparent 72%)`
        }}
      />
    ))}
  </div>

  <div className="ce-container ce-two-col">

    <div className="ce-description">
      <span className="ce-label">
        Sectors we support
      </span>

      <p>
        Our integrated capabilities bring together technical
        expertise, industrial resources and global sourcing
        across diverse commercial sectors.
      </p>
    </div>

    <div className="ce-sector-list">
      {sectors.map((sector, index) => (
        <button
          type="button"
          key={sector.name}
          className={`ce-sector ce-interactive-sector ${activeSector === index ? "selected" : ""}`}
          style={{
            color: activeSector === index ? sector.color : undefined
          }}
          onMouseEnter={() => setActiveSector(index)}
          onFocus={() => setActiveSector(index)}
          onBlur={() => setActiveSector(null)}
          onClick={() => setActiveSector(index)}
          aria-pressed={activeSector === index}
        >
          {sector.name}
        </button>
      ))}
    </div>

  </div>
</section>

    </div>
  );
}