"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const heroSlides = [
  {
    video: "/videos/hero1_spa_welcome.mp4",
    eyebrow: "Welcome",
    title: "Diva Anjos",
    accent: "Spa",
    description: "Experience luxury spa treatments and signature events designed for the modern woman.",
  },
  {
    video: "/videos/hero2_brunch_sisterhood.mp4",
    eyebrow: "Gather for",
    title: "Brunch &",
    accent: "Bubbly.",
    description: "Celebrate sisterhood with curated events, beautiful tables, flowing bubbles, and unforgettable moments.",
  },
  {
    video: "/videos/hero3_treatment.mp4",
    eyebrow: "Step into",
    title: "Your Glow",
    accent: "Ritual.",
    description: "Restore your body, calm your mind, and leave our sanctuary feeling radiant from head to heel.",
  },
];

const services = [
  {
    title: "Massage Therapy",
    subtitle: "Foot & Leg Ritual",
    description: "Indulge in our signature foot and leg massage, releasing tension and restoring your natural radiance.",
    image: "/images/sections/Hot%20Stone%20Therapy.webp",
    price: "From R350",
  },
  {
    title: "Advanced Skincare",
    subtitle: "Photon Skin Rejuvenation",
    description: "Our advanced LED photon therapy restores your skin's youthful glow with cutting-edge technology.",
    image: "/images/sections/service_hydra_glow_facial.webp",
    price: "From R550",
  },
  {
    title: "Group Spa Days",
    subtitle: "Sisterhood Experience",
    description: "Gather your tribe for a day of pampering, bonding, and celebration at our luxury sanctuary.",
    image: "/images/sections/service_spa_day_group.webp",
    price: "From R450/pp",
  },
];

export default function Home() {
  const [currentVideo, setCurrentVideo] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const currentSlide = heroSlides[currentVideo];

  useEffect(() => {
    const animationFrame = requestAnimationFrame(() => setIsVisible(true));
    const interval = setInterval(() => {
      setCurrentVideo((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => {
      cancelAnimationFrame(animationFrame);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* =============================== */}
      {/* HERO SECTION                     */}
      {/* =============================== */}
      <section
        id="hero"
        className="p-video-section"
        style={{
          position: "relative",
          zIndex: 1,
          height: "100vh",
          minHeight: "700px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Video Background */}
        <div className="p-video-bg">
          {heroSlides.map((slide, idx) => (
            <video
              key={slide.video}
              autoPlay
              muted
              loop
              playsInline
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: currentVideo === idx ? 1 : 0,
                transition: "opacity 1.5s ease-in-out",
                zIndex: 0,
              }}
            >
              <source src={slide.video} type="video/mp4" />
            </video>
          ))}

          {/* Dark Gradient Overlay */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "linear-gradient(180deg, rgba(62,29,35,0.5) 0%, rgba(62,29,35,0.7) 50%, rgba(62,29,35,0.85) 100%)",
              zIndex: 1,
            }}
          />
        </div>

        {/* Hero Content */}
        <div
          className="reveal-item"
          style={{
            position: "relative",
            zIndex: 3,
            textAlign: "center",
            padding: "0 2rem",
            maxWidth: "800px",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(40px)",
            transition: "all 1.2s ease-out 0.3s",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "clamp(1.2rem, 2vw, 1.55rem)",
              color: "var(--color-gold)",
              display: "block",
              marginBottom: "clamp(0.8rem, 1.6vw, 1.25rem)",
              lineHeight: 1.15,
              textShadow: "0 2px 10px rgba(0,0,0,0.35)",
            }}
          >
            {currentSlide.eyebrow}
          </span>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 700,
              color: "#FDFBF7",
              lineHeight: 1.05,
              marginBottom: "0.5rem",
              letterSpacing: "0.02em",
            }}
          >
            {currentSlide.title}
            <br />
            <span style={{ color: "var(--color-gold)" }}>{currentSlide.accent}</span>
          </h1>
          <div
            style={{
              width: "80px",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
              margin: "1.5rem auto",
            }}
          />
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.95rem, 1.5vw, 1.15rem)",
              fontWeight: 300,
              color: "rgba(253,251,247,0.85)",
              lineHeight: 1.8,
              maxWidth: "550px",
              margin: "0 auto 2.5rem",
              letterSpacing: "0.03em",
            }}
          >
            {currentSlide.description}
          </p>
          <div style={{ display: "flex", gap: "1.25rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/contact" className="btn-primary">
              Book a Treatment
            </Link>
            <Link href="/shop" className="btn-outline" style={{ color: "#FDFBF7", borderColor: "rgba(212,175,55,0.6)" }}>
              Shop the Collection
            </Link>
          </div>
        </div>

        {/* Video Indicators */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "0.5rem",
            zIndex: 3,
          }}
        >
          {heroSlides.map((slide, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentVideo(idx)}
              style={{
                width: currentVideo === idx ? "30px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: currentVideo === idx ? "var(--color-gold)" : "rgba(253,251,247,0.4)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.4s ease",
              }}
              aria-label={`Show ${slide.title} ${slide.accent}`}
            />
          ))}
        </div>
      </section>

      {/* =============================== */}
      {/* INTRO / BRAND STORY              */}
      {/* =============================== */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div
          className="container-narrow"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
            alignItems: "center",
          }}
        >
          <div
            className="reveal-item"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: "4rem",
              alignItems: "center",
            }}
          >
            {/* Portrait */}
            <div style={{ position: "relative" }}>
              <div
                style={{
                  position: "absolute",
                  top: "-15px",
                  left: "-15px",
                  width: "100%",
                  height: "100%",
                  border: "2px solid rgba(212,175,55,0.3)",
                  zIndex: 0,
                }}
              />
              <div className="image-hover-frame" style={{ position: "relative", width: "100%", height: "100%" }}>
                <Image
                  src="/images/sections/about_diva_portrait.webp"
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
              <div
                style={{
                  position: "absolute",
                  left: "1.5rem",
                  right: "1.5rem",
                  bottom: "1.5rem",
                  zIndex: 2,
                  padding: "1.15rem 1.25rem",
                  background: "rgba(253,251,247,0.92)",
                  borderLeft: "4px solid var(--color-gold)",
                  boxShadow: "0 18px 45px rgba(62,29,35,0.24)",
                  backdropFilter: "blur(8px)",
                  color: "#3E1D23",
                }}
              >
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                    color: "#3E1D23",
                    marginBottom: "0.35rem",
                    textShadow: "none",
                  }}
                >
                  Luísa Dos Anjos António
                </h3>
                <p
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#7A5D13",
                  }}
                >
                  Founder and CEO
                </p>
              </div>
            </div>

            {/* Text */}
            <div>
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
                Our Story
              </span>
              <h2
                className="reveal-item"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(1.8rem, 3vw, 2.5rem)",
                  color: "var(--color-burgundy)",
                  margin: "0.75rem 0",
                  fontWeight: 700,
                }}
              >
                Born from a Vision of Sisterhood
              </h2>
              <div className="gold-line-left" />
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.9,
                  color: "var(--color-charcoal-light)",
                  margin: "1.5rem 0",
                }}
              >
                Diva Anjos was born from a simple yet powerful belief: every woman deserves a sanctuary. A place where luxury
                meets warmth, where self-care becomes celebration, and where sisterhood blooms.
              </p>
              <p
                style={{
                  fontSize: "1rem",
                  lineHeight: 1.9,
                  color: "var(--color-charcoal-light)",
                  marginBottom: "2rem",
                }}
              >
                Our South African roots inspire everything we do — from the King Protea botanicals that grace our products
                to the vibrant energy that fills every event we create.
              </p>
              <Link href="/about" className="btn-outline">
                Discover More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* FEATURED SERVICES                */}
      {/* =============================== */}
      <section
        className="section-padding"
        style={{
          background: "linear-gradient(180deg, var(--color-warm-cream), var(--color-warm-white))",
        }}
      >
        <div className="container-narrow">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              className="reveal-item"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "var(--color-gold)",
              }}
            >
              What We Offer
            </span>
            <h2
              className="reveal-item delay-100"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0",
              }}
            >
              Signature Treatments
            </h2>
            <div className="gold-line" />
            <p
              style={{
                fontSize: "1rem",
                color: "var(--color-charcoal-light)",
                maxWidth: "550px",
                margin: "1rem auto 0",
                lineHeight: 1.7,
              }}
            >
              Indulge in our curated selection of luxury spa treatments, each designed to rejuvenate your body and soul.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "2rem",
            }}
          >
            {services.map((service, idx) => (
              <div
                key={idx}
                className={`reveal-item delay-${(idx + 1) * 100}`}
                style={{
                  background: "var(--color-card)",
                  overflow: "hidden",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                  border: "1px solid rgba(212,175,55,0.1)",
                  position: "relative",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(92,44,53,0.12)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div className="image-hover-frame" style={{ position: "relative", height: "280px" }}>
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="p-img image-hover-zoom"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "50%",
                      background: "linear-gradient(transparent, rgba(62,29,35,0.6))",
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "1rem",
                      right: "1rem",
                      padding: "0.4rem 1rem",
                      background: "rgba(212,175,55,0.9)",
                      color: "var(--color-burgundy-dark)",
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {service.price}
                  </span>
                </div>
                <div style={{ padding: "1.5rem 1.75rem 2rem" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "var(--color-gold)",
                      fontFamily: "var(--font-body)",
                    }}
                  >
                    {service.subtitle}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.35rem",
                      color: "var(--color-burgundy)",
                      margin: "0.5rem 0 0.75rem",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      color: "var(--color-charcoal-light)",
                    }}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* UPCOMING EVENTS BANNER           */}
      {/* =============================== */}
      <section
        className="p-video-section"
        style={{
          position: "relative",
          zIndex: 1,
          width: "100vw",
          marginLeft: "calc(50% - 50vw)",
          marginRight: "calc(50% - 50vw)",
          padding: "8rem 1.5rem",
        }}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/images/sections/events_table_setting.webp"
          aria-label="Brunch and Bubbly event table setting"
          className="p-video-bg"
        >
          <source src="/images/sections/events_table_setting.webm" type="video/webm" />
          <source src="/images/sections/events_table_setting.mp4" type="video/mp4" />
        </video>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(135deg, rgba(62,29,35,0.85), rgba(92,44,53,0.7))",
          }}
        />
        <div
          className="container-narrow"
          style={{
            position: "relative",
            zIndex: 2,
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
          }}
        >
          <div>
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
              Upcoming Event
            </span>
            <h2
              className="reveal-item"
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                color: "#FDFBF7",
                margin: "0.75rem 0",
                lineHeight: 1.15,
              }}
            >
              Brunch & Bubbly
            </h2>
            <div className="gold-line-left" />
            <p
              style={{
                fontSize: "1.05rem",
                lineHeight: 1.8,
                color: "rgba(253,251,247,0.85)",
                margin: "1.5rem 0",
                maxWidth: "500px",
              }}
            >
              Join us for an unforgettable morning of gourmet brunch, flowing champagne, and soul-nourishing sisterhood.
              An experience curated exclusively for the modern Diva.
            </p>
            <div style={{ display: "flex", gap: "2rem", marginBottom: "2rem", flexWrap: "wrap" }}>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--color-gold)", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
                  Price
                </span>
                <p style={{ fontSize: "1.3rem", fontWeight: 700, color: "#FDFBF7", fontFamily: "var(--font-heading)" }}>R650 / person</p>
              </div>
              <div>
                <span style={{ fontSize: "0.75rem", color: "var(--color-gold)", letterSpacing: "0.15em", textTransform: "uppercase", fontWeight: 600 }}>
                  Includes
                </span>
                <p style={{ fontSize: "0.95rem", color: "rgba(253,251,247,0.85)" }}>Full brunch, drinks & spa access</p>
              </div>
            </div>
            <div className="reveal-item">
              <Link href="/events" className="btn-primary">
                RSVP Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================== */}
      {/* SHOP PREVIEW                     */}
      {/* =============================== */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div className="container-narrow">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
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
              The Collection
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0",
              }}
            >
              Bring the Sanctuary Home
            </h2>
            <div className="gold-line" />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {[
              { name: "Radiance Serum", price: "R 850.00", size: "30ml", video: "/images/sections/Radiance%20Serum.mp4" },
              { name: "Rose & Gold Body Scrub", price: "R 520.00", size: "300ml", video: "/images/sections/Rose%20%26%20Gold%20Body%20Scrub%20(300ml).mp4" },
              { name: "Rose & Oud Candle", price: "R 650.00", size: "300g", video: "/images/sections/Rose%20%26%20Oud%20Candle%20(300g).mp4" },
              { name: "The Experience Box", price: "R 1,850.00", size: "Gift Set", video: "/images/sections/The%20Experience%20Box.mp4" },
            ].map((product, idx) => (
              <Link
                href="/shop"
                key={idx}
                className={`reveal-item delay-${(idx + 1) * 100}`}
                style={{
                  background: "var(--color-card)",
                  border: "1px solid rgba(212,175,55,0.1)",
                  overflow: "hidden",
                  transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                  cursor: "pointer",
                  display: "block",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow = "0 15px 35px rgba(92,44,53,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <div style={{ position: "relative", height: "260px", background: "var(--color-warm-cream)" }}>
                  <div style={{ width: "100%", height: "100%" }}>
                    <video
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={`${product.name} product video`}
                      className="p-img"
                    >
                      <source src={product.video} type="video/mp4" />
                    </video>
                  </div>
                </div>
                <div style={{ padding: "1.25rem" }}>
                  <p style={{ fontSize: "0.75rem", color: "var(--color-gold)", fontWeight: 600, letterSpacing: "0.1em", marginBottom: "0.3rem" }}>
                    {product.size}
                  </p>
                  <h4 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem", color: "var(--color-burgundy)", marginBottom: "0.5rem" }}>
                    {product.name}
                  </h4>
                  <p style={{ fontWeight: 600, color: "var(--color-burgundy)", fontSize: "0.95rem" }}>{product.price}</p>
                </div>
              </Link>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/shop" className="btn-outline">
              View Full Collection
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
