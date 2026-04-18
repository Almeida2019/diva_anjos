"use client";

import { useState } from "react";
import Image from "next/image";

const galleryImages = [
  { src: "/images/sections/gallery_brunch_spread.webp", alt: "Brunch Spread", category: "events" },
  { src: "/images/sections/events_table_setting.webp", alt: "Table Setting", category: "events" },
  { src: "/images/sections/events_sisterhood.webp", alt: "Sisterhood Celebration", category: "events" },
  { src: "/images/sections/Hot%20Stone%20Therapy.webp", alt: "Foot Massage Treatment", category: "spa" },
  { src: "/images/sections/service_hydra_glow_facial.webp", alt: "Skin Rejuvenation", category: "spa" },
  { src: "/images/sections/service_bridal_glow.webp", alt: "Romantic Picnic Setup", category: "experiences" },
  { src: "/images/sections/service_spa_day_group.webp", alt: "Group Spa Day", category: "spa" },
  { src: "/images/sections/about_spa_interior.webp", alt: "Spa Interior", category: "spa" },
  { src: "/images/sections/contact_reception.webp", alt: "Reception Area", category: "spa" },
  { src: "/images/sections/about_diva_portrait.webp", alt: "Founder Portrait", category: "brand" },
  { src: "/images/sections/event_catering_display.webp", alt: "Catering Display", category: "events" },
  { src: "/images/sections/events_table_setting.webp", alt: "Event Décor", category: "events" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "spa", label: "Spa" },
  { id: "experiences", label: "Experiences" },
  { id: "brand", label: "Brand" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = activeFilter === "all" ? galleryImages : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section
        style={{
          position: "relative",
          height: "50vh",
          minHeight: "350px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        <Image
          src="/images/sections/gallery_brunch_spread.webp"
          alt="Gallery"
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
            Visual Stories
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
            Gallery
          </h1>
          <div
            style={{
              width: "80px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              margin: "1.25rem auto 0",
            }}
          />
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div className="container-narrow">
          {/* Filters */}
          <div className="reveal-item" style={{ display: "flex", justifyContent: "center", gap: "0.5rem", marginBottom: "3rem", flexWrap: "wrap" }}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                style={{
                  padding: "0.6rem 1.5rem",
                  fontFamily: "var(--font-body)",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  border: activeFilter === filter.id ? "2px solid var(--color-gold)" : "2px solid rgba(212,175,55,0.15)",
                  background: activeFilter === filter.id ? "linear-gradient(135deg, var(--color-burgundy), var(--color-burgundy-light))" : "transparent",
                  color: activeFilter === filter.id ? "#FDFBF7" : "var(--color-burgundy)",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                }}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div
            style={{
              columns: "3 300px",
              columnGap: "1rem",
            }}
          >
            {filtered.map((img, idx) => (
              <div
                className={`reveal-item image-hover-frame delay-${((idx % 5) + 1) * 100}`}
                key={idx}
                onClick={() => setLightboxIdx(idx)}
                style={{
                  breakInside: "avoid",
                  marginBottom: "1rem",
                  overflow: "hidden",
                  cursor: "pointer",
                  position: "relative",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={600}
                  height={idx % 3 === 0 ? 700 : idx % 3 === 1 ? 500 : 600}
                  className="image-hover-zoom"
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(62,29,35,0)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "background 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(62,29,35,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(62,29,35,0)";
                  }}
                >
                  <svg
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="1.5"
                    style={{ opacity: 0, transition: "opacity 0.3s ease" }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.opacity = "1";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.opacity = "0";
                    }}
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    <line x1="11" y1="8" x2="11" y2="14" />
                    <line x1="8" y1="11" x2="14" y2="11" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.9)",
            zIndex: 100,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            cursor: "pointer",
            animation: "fadeIn 0.3s ease",
          }}
        >
          <button
            onClick={() => setLightboxIdx(null)}
            style={{
              position: "absolute",
              top: "1.5rem",
              right: "1.5rem",
              background: "none",
              border: "none",
              color: "#FDFBF7",
              fontSize: "2rem",
              cursor: "pointer",
              padding: "0.5rem",
            }}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          {/* Prev */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev! > 0 ? prev! - 1 : filtered.length - 1));
            }}
            style={{
              position: "absolute",
              left: "1.5rem",
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "#FDFBF7",
              fontSize: "1.5rem",
              cursor: "pointer",
              padding: "0.5rem 1rem",
              borderRadius: "50%",
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <Image
            src={filtered[lightboxIdx].src}
            alt={filtered[lightboxIdx].alt}
            width={900}
            height={700}
            style={{ maxWidth: "90vw", maxHeight: "85vh", objectFit: "contain" }}
            onClick={(e) => e.stopPropagation()}
          />
          {/* Next */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((prev) => (prev! < filtered.length - 1 ? prev! + 1 : 0));
            }}
            style={{
              position: "absolute",
              right: "1.5rem",
              background: "rgba(255,255,255,0.1)",
              border: "none",
              color: "#FDFBF7",
              fontSize: "1.5rem",
              cursor: "pointer",
              padding: "0.5rem 1rem",
              borderRadius: "50%",
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
