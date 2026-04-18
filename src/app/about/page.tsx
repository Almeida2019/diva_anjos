"use client";

import Image from "next/image";

const values = [
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8l-6.2 4.5 2.4-7.4L2 9.4h7.6z" />
      </svg>
    ),
    title: "Luxury",
    description: "Every detail is crafted to deliver an exceptional, premium experience that you deserve.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: "Sisterhood",
    description: "We believe in the power of women lifting women. Our space nurtures bonds that last a lifetime.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    title: "Wellness",
    description: "Holistic treatments that restore balance to your body, mind, and spirit in a nurturing environment.",
  },
  {
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 21h8M12 15V3M5 10l7 5 7-5" />
      </svg>
    ),
    title: "Celebration",
    description: "Life's milestones deserve to be honoured. We create unforgettable moments of joy and beauty.",
  },
];

export default function AboutPage() {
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
          src="/images/sections/about_spa_interior.webp"
          alt="Our Sanctuary"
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
          <span
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "1.3rem",
              color: "var(--color-gold)",
            }}
          >
            Discover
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
            Our Sanctuary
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

      {/* Brand Story */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div
          className="container-narrow"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div className="reveal-item p-text">
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              The Story
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0",
                lineHeight: 1.2,
              }}
            >
              A Legacy of Beauty, Grace & Empowerment
            </h2>
            <div className="gold-line-left" />
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "var(--color-charcoal-light)",
                margin: "1.5rem 0 1rem",
              }}
            >
              Diva Anjos was founded with a vision to create more than just a spa — it is a sanctuary where
              the modern South African woman can retreat from the demands of daily life and reconnect with her
              inner radiance.
            </p>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "var(--color-charcoal-light)",
                marginBottom: "1rem",
              }}
            >
              Inspired by the rich botanical heritage of South Africa, particularly the majestic King Protea,
              our treatments and products blend ancient African wellness traditions with cutting-edge beauty
              innovations.
            </p>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: 1.9,
                color: "var(--color-charcoal-light)",
              }}
            >
              The name &ldquo;Diva Anjos&rdquo; — meaning &ldquo;Divine Angels&rdquo; — captures our belief
              that every woman carries an innate divinity. Our mission is to help her reveal it, celebrate it,
              and share it with the world.
            </p>
          </div>

          <div className="reveal-item delay-100 image-hover-frame" style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: "-15px",
                right: "-15px",
                width: "100%",
                height: "100%",
                border: "2px solid rgba(212,175,55,0.3)",
                zIndex: 0,
              }}
            />
            <Image
              src="/images/brand/about_diva_portrait.png"
              alt="Diva Anjos Founder"
              width={500}
              height={600}
              className="p-img image-hover-zoom"
              style={{
                width: "100%",
                height: "auto",
                objectFit: "cover",
                position: "relative",
                zIndex: 1,
              }}
            />
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section
        className="section-padding"
        style={{ background: "linear-gradient(180deg, var(--color-warm-cream), var(--color-warm-white))" }}
      >
        <div className="container-narrow">
          <div className="reveal-item p-text" style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              What Guides Us
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0",
              }}
            >
              Our Core Values
            </h2>
            <div className="gold-line" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "2rem",
            }}
          >
            {values.map((value, idx) => (
              <div
                key={idx}
                className={`reveal-item delay-${(idx + 1) * 100}`}
                style={{
                  textAlign: "center",
                  padding: "2.5rem 2rem",
                  background: "var(--color-card)",
                  border: "1px solid rgba(212,175,55,0.15)",
                  transition: "all 0.4s ease",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(-6px)";
                  el.style.boxShadow = "0 15px 35px rgba(92,44,53,0.08)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLDivElement;
                  el.style.transform = "translateY(0)";
                  el.style.boxShadow = "none";
                }}
              >
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(200,142,145,0.1))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 1.5rem",
                    color: "var(--color-gold)",
                  }}
                >
                  {value.icon}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.25rem",
                    color: "var(--color-burgundy)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {value.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.9rem",
                    lineHeight: 1.7,
                    color: "var(--color-charcoal-light)",
                  }}
                >
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
