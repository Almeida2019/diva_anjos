"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const categories = [
  {
    id: "massage",
    label: "Massage Therapy",
    treatments: [
      {
        name: "Foot & Leg Ritual",
        duration: "60 min",
        price: "R 350",
        description: "A deeply relaxing foot and leg massage using warm botanical oils to relieve tension and restore circulation.",
        image: "/images/sections/service_foot_massage.webp",
      },
      {
        name: "Full Body Relaxation",
        duration: "90 min",
        price: "R 650",
        description: "A holistic full-body massage using a blend of African essential oils and warm stones to melt away stress.",
        image: "/images/sections/service_full_body_massage.webp",
      },
      {
        name: "Hot Stone Therapy",
        duration: "75 min",
        price: "R 550",
        description: "Heated volcanic stones are placed on key energy points to ease muscle tension and promote deep relaxation.",
        image: "/images/sections/Hot%20Stone%20Therapy.webp",
      },
    ],
  },
  {
    id: "skincare",
    label: "Advanced Skincare",
    treatments: [
      {
        name: "Photon Skin Rejuvenation",
        duration: "45 min",
        price: "R 550",
        description: "LED photon therapy promotes collagen production and reduces pigmentation for a radiant, youthful complexion.",
        image: "/images/sections/service_skin_rejuvenation.webp",
      },
      {
        name: "Hydra Glow Facial",
        duration: "60 min",
        price: "R 480",
        description: "A multi-step facial using our signature Radiance line to deeply hydrate and illuminate your skin.",
        image: "/images/sections/service_hydra_glow_facial.webp",
      },
      {
        name: "Detox & Purify Treatment",
        duration: "50 min",
        price: "R 420",
        description: "A deep-cleansing facial using activated charcoal and botanical extracts to purify and revitalise.",
        image: "/images/sections/service_detox_purify.webp",
      },
    ],
  },
  {
    id: "experiences",
    label: "Signature Experiences",
    treatments: [
      {
        name: "Romantic Picnic Experience",
        duration: "3 hours",
        price: "R 1,200",
        description: "An intimate outdoor picnic setup with gourmet fare, champagne, and a couples massage under the African sky.",
        image: "/images/sections/service_romantic_picnic.webp",
      },
      {
        name: "Sisterhood Spa Day",
        duration: "Half day",
        price: "R 450/pp",
        description: "Gather your tribe for a day of pampering including foot rituals, facials, and light refreshments.",
        image: "/images/sections/service_spa_day_group.webp",
      },
      {
        name: "Bridal Glow Package",
        duration: "Full day",
        price: "R 2,500",
        description: "The ultimate pre-wedding treatment package including a full facial, body scrub, mani-pedi, and makeup trial.",
        image: "/images/sections/service_bridal_glow.webp",
      },
    ],
  },
];

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("massage");
  const activeCategory = categories.find((c) => c.id === activeTab)!;

  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          height: "60vh",
          minHeight: "400px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Image
          src="/images/sections/service_spa_day_group.webp"
          alt="Spa Services"
          fill
          className="cover-media-motion"
          style={{ objectFit: "cover" }}
          priority
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(62,29,35,0.5), rgba(62,29,35,0.75))",
          }}
        />
        <div className="reveal-item p-text" style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
          <span style={{ fontFamily: "var(--font-script)", fontSize: "1.3rem", color: "var(--color-gold)" }}>
            Indulge In
          </span>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              color: "#FDFBF7",
              fontWeight: 700,
              marginTop: "0.25rem",
            }}
          >
            Our Treatments
          </h1>
          <div
            className="reveal-item"
            style={{
              width: "80px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              margin: "1.25rem auto 0",
            }}
          />
        </div>
      </section>

      {/* Service Tabs */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div className="container-narrow">
          {/* Tab Navigation */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "0.5rem",
              marginBottom: "4rem",
              flexWrap: "wrap",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                style={{
                  padding: "0.8rem 2rem",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  border: activeTab === cat.id ? "2px solid var(--color-gold)" : "2px solid rgba(212,175,55,0.2)",
                  background: activeTab === cat.id ? "linear-gradient(135deg, var(--color-burgundy), var(--color-burgundy-light))" : "transparent",
                  color: activeTab === cat.id ? "#FDFBF7" : "var(--color-burgundy)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Treatment Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: "2rem",
            }}
          >
            {activeCategory.treatments.map((treatment, idx) => (
              <div
                key={idx}
                className={`reveal-item delay-${(idx + 1) * 100}`}
                style={{
                  background: "var(--color-card)",
                  border: "1px solid rgba(212,175,55,0.1)",
                  overflow: "hidden",
                  transition: "all 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-6px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(92,44,53,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="image-hover-frame" style={{ position: "relative", height: "220px" }}>
                  <Image
                    src={treatment.image}
                    alt={treatment.name}
                    fill
                    className="p-img image-hover-zoom"
                    style={{ objectFit: "cover" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "40%",
                      background: "linear-gradient(transparent, rgba(62,29,35,0.4))",
                    }}
                  />
                </div>
                <div style={{ padding: "1.75rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }}>
                    <h3
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.25rem",
                        color: "var(--color-burgundy)",
                      }}
                    >
                      {treatment.name}
                    </h3>
                    <span
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.1rem",
                        fontWeight: 700,
                        color: "var(--color-gold)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {treatment.price}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-rose)",
                      display: "block",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {treatment.duration}
                  </span>
                  <p style={{ fontSize: "0.9rem", lineHeight: 1.7, color: "var(--color-charcoal-light)" }}>
                    {treatment.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Booking CTA */}
          <div
            className="reveal-item"
            style={{
              marginTop: "5rem",
              padding: "3rem",
              background: "linear-gradient(135deg, var(--color-footer-start), var(--color-footer-end))",
              textAlign: "center",
            }}
          >
            <span style={{ fontFamily: "var(--font-script)", fontSize: "1.2rem", color: "var(--color-gold-light)" }}>
              Ready to relax?
            </span>
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                color: "#FDFBF7",
                margin: "0.5rem 0 1.5rem",
              }}
            >
              Book Your Treatment Today
            </h3>
            <Link
              href="/contact"
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
                color: "var(--color-burgundy-dark)",
              }}
            >
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
