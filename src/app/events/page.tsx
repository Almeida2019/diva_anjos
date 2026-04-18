"use client";

import Image from "next/image";
import Link from "next/link";

const events = [
  {
    title: "Brunch & Bubbly",
    price: "R 650 / person",
    image: "/images/sections/events_table_setting.webp",
    description:
      "An unforgettable morning of gourmet brunch, flowing champagne, and soul-nourishing sisterhood. Our signature event brings together luxury cuisine, curated cocktails, and live entertainment in an intimate setting.",
    inclusions: [
      "Three-course gourmet brunch",
      "Unlimited champagne & mimosas",
      "Live music & entertainment",
      "Complimentary spa access",
      "Gift bag with Diva Anjos products",
    ],
  },
  {
    title: "Private Spa Parties",
    price: "From R 3,500",
    image: "/images/sections/events_sisterhood.webp",
    description:
      "Transform our sanctuary into your private oasis. Perfect for bridal showers, milestone birthdays, and corporate wellness retreats. We customise every detail to create your dream celebration.",
    inclusions: [
      "Exclusive venue hire (up to 15 guests)",
      "Customised treatment menu",
      "Personalised décor & setup",
      "Catering & beverages",
      "Dedicated event coordinator",
    ],
  },
];

const galleryTeaser = [
  "/images/sections/event_catering_display.webp",
  "/images/sections/events_table_setting.webp",
  "/images/sections/events_sisterhood.webp",
  "/images/sections/service_bridal_glow.webp",
];

export default function EventsPage() {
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
          src="/images/sections/events_sisterhood.webp"
          alt="Signature Events"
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
            Celebrate With Us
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
            Signature Events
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

      {/* Event Cards */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div className="container-narrow" style={{ display: "flex", flexDirection: "column", gap: "4rem" }}>
          {events.map((event, idx) => (
            <div
              key={idx}
              className={`reveal-item delay-${(idx + 1) * 100}`}
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "3rem",
                alignItems: "stretch",
                background: "var(--color-card)",
                border: "1px solid rgba(212,175,55,0.1)",
                overflow: "hidden",
              }}
            >
              <div className="image-hover-frame" style={{ position: "relative", minHeight: "400px" }}>
                <Image src={event.image} alt={event.title} fill className="p-img image-hover-zoom" style={{ objectFit: "cover" }} />
              </div>
              <div style={{ padding: "2.5rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--color-gold)",
                  }}
                >
                  Diva Anjos Experience
                </span>
                <h2
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                    color: "var(--color-burgundy)",
                    margin: "0.75rem 0",
                  }}
                >
                  {event.title}
                </h2>
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.3rem",
                    fontWeight: 700,
                    color: "var(--color-gold)",
                    display: "block",
                    marginBottom: "1rem",
                  }}
                >
                  {event.price}
                </span>
                <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "var(--color-charcoal-light)", marginBottom: "1.5rem" }}>
                  {event.description}
                </p>
                <div style={{ marginBottom: "2rem" }}>
                  <h4
                    style={{
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--color-burgundy)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    What&apos;s Included:
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0 }}>
                    {event.inclusions.map((item, i) => (
                      <li
                        key={i}
                        style={{
                          fontSize: "0.9rem",
                          color: "var(--color-charcoal-light)",
                          padding: "0.35rem 0",
                          display: "flex",
                          alignItems: "center",
                          gap: "0.5rem",
                        }}
                      >
                        <span style={{ color: "var(--color-gold)", fontSize: "0.7rem" }}>✦</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href="/contact" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                  RSVP Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Teaser */}
      <section
        className="section-padding"
        style={{ background: "linear-gradient(180deg, var(--color-warm-cream), var(--color-warm-white))" }}
      >
        <div className="container-narrow">
          <div className="reveal-item" style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span
              style={{
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              Past Moments
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0",
              }}
            >
              Event Highlights
            </h2>
            <div className="gold-line" />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1rem",
            }}
          >
            {galleryTeaser.map((src, idx) => (
              <div
                className={`reveal-item image-hover-frame delay-${(idx + 1) * 100}`}
                key={idx}
                style={{
                  position: "relative",
                  height: "280px",
                  overflow: "hidden",
                  cursor: "pointer",
                  transition: "transform 0.4s ease",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1.02)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "scale(1)";
                }}
              >
                <Image src={src} alt={`Event highlight ${idx + 1}`} fill className="p-img image-hover-zoom" style={{ objectFit: "cover" }} />
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: "rgba(62,29,35,0.15)",
                    transition: "background 0.3s ease",
                  }}
                />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "2.5rem" }}>
            <Link href="/gallery" className="btn-outline">
              View Full Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
