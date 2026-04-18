"use client";

import Image from "next/image";

export default function ContactPage() {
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
          src="/images/sections/contact_reception.webp"
          alt="Contact Us"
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
            Get In Touch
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
            Contact & Booking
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

      {/* Contact Content */}
      <section className="section-padding" style={{ background: "var(--color-warm-white)" }}>
        <div
          className="container-narrow"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
            gap: "4rem",
          }}
        >
          {/* Contact Form */}
          <div className="reveal-item">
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
              Send us a message
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0 2rem",
              }}
            >
              We&apos;d Love to Hear From You
            </h2>

            <form
              style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}
              onSubmit={(e) => e.preventDefault()}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
                <div>
                  <label
                    htmlFor="contactName"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-burgundy)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Name
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    placeholder="Your full name"
                    style={{
                      width: "100%",
                      padding: "0.9rem 1rem",
                      border: "1px solid rgba(212,175,55,0.2)",
                      background: "var(--color-card)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "var(--color-charcoal)",
                      outline: "none",
                      transition: "border-color 0.3s ease",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="contactEmail"
                    style={{
                      display: "block",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--color-burgundy)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    Email
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    placeholder="Your email address"
                    style={{
                      width: "100%",
                      padding: "0.9rem 1rem",
                      border: "1px solid rgba(212,175,55,0.2)",
                      background: "var(--color-card)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      color: "var(--color-charcoal)",
                      outline: "none",
                      transition: "border-color 0.3s ease",
                    }}
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="contactPhone"
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-burgundy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Phone
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  placeholder="+27..."
                  style={{
                    width: "100%",
                    padding: "0.9rem 1rem",
                    border: "1px solid rgba(212,175,55,0.2)",
                    background: "var(--color-card)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--color-charcoal)",
                    outline: "none",
                    transition: "border-color 0.3s ease",
                  }}
                />
              </div>
              <div>
                <label
                  htmlFor="contactService"
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-burgundy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Service Interest
                </label>
                <select
                  id="contactService"
                  style={{
                    width: "100%",
                    padding: "0.9rem 1rem",
                    border: "1px solid rgba(212,175,55,0.2)",
                    background: "var(--color-card)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--color-charcoal)",
                    outline: "none",
                    cursor: "pointer",
                  }}
                >
                  <option value="">Select a service...</option>
                  <option value="massage">Massage Therapy</option>
                  <option value="skincare">Advanced Skincare</option>
                  <option value="experience">Signature Experience</option>
                  <option value="event">Event Booking</option>
                  <option value="products">Product Inquiry</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label
                  htmlFor="contactMessage"
                  style={{
                    display: "block",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "var(--color-burgundy)",
                    marginBottom: "0.5rem",
                  }}
                >
                  Message
                </label>
                <textarea
                  id="contactMessage"
                  placeholder="Tell us how we can help..."
                  rows={5}
                  style={{
                    width: "100%",
                    padding: "0.9rem 1rem",
                    border: "1px solid rgba(212,175,55,0.2)",
                    background: "var(--color-card)",
                    fontFamily: "var(--font-body)",
                    fontSize: "0.9rem",
                    color: "var(--color-charcoal)",
                    outline: "none",
                    resize: "vertical",
                    transition: "border-color 0.3s ease",
                  }}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ alignSelf: "flex-start" }}>
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Details */}
          <div className="reveal-item delay-100">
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
              Find Us
            </span>
            <h2
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.5rem, 3vw, 2rem)",
                color: "var(--color-burgundy)",
                margin: "0.75rem 0 2rem",
              }}
            >
              Visit Our Sanctuary
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "2rem", marginBottom: "2.5rem" }}>
              {/* Address */}
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(200,142,145,0.1))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--color-gold)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <h4
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "var(--color-burgundy)",
                      marginBottom: "0.25rem",
                    }}
                  >
                    Address
                  </h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-charcoal-light)", lineHeight: 1.6 }}>
                    123 Luxury Lane<br />
                    Sandton, Johannesburg<br />
                    South Africa
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(200,142,145,0.1))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--color-gold)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--color-burgundy)", marginBottom: "0.25rem" }}>Phone</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-charcoal-light)" }}>+27 11 234 5678</p>
                </div>
              </div>

              {/* Email */}
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(200,142,145,0.1))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--color-gold)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--color-burgundy)", marginBottom: "0.25rem" }}>Email</h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-charcoal-light)" }}>info@divaanjos.co.za</p>
                </div>
              </div>

              {/* Operating Hours */}
              <div style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                <div
                  style={{
                    width: "48px",
                    height: "48px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(200,142,145,0.1))",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    color: "var(--color-gold)",
                  }}
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <h4 style={{ fontSize: "0.95rem", fontWeight: 600, color: "var(--color-burgundy)", marginBottom: "0.25rem" }}>
                    Operating Hours
                  </h4>
                  <p style={{ fontSize: "0.9rem", color: "var(--color-charcoal-light)", lineHeight: 1.6 }}>
                    Monday — Friday: 09:00 — 18:00<br />
                    Saturday: 09:00 — 16:00<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="reveal-item"
              style={{
                width: "100%",
                height: "250px",
                background: "linear-gradient(135deg, var(--color-warm-cream), var(--color-rose-pale))",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(212,175,55,0.15)",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--color-rose)" strokeWidth="1.5">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span style={{ fontSize: "0.85rem", color: "var(--color-rose)", fontWeight: 500 }}>
                Google Maps Integration
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Widget Placeholder */}
      <section
        style={{
          padding: "4rem 1.5rem",
          background: "linear-gradient(135deg, var(--color-footer-start), var(--color-footer-end))",
          textAlign: "center",
        }}
      >
        <div className="container-narrow reveal-item p-text">
          <span style={{ fontFamily: "var(--font-script)", fontSize: "1.2rem", color: "var(--color-gold)" }}>
            Ready to relax?
          </span>
          <h3
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
              color: "#FDFBF7",
              margin: "0.5rem 0 1rem",
            }}
          >
            Book Your Appointment Online
          </h3>
          <p style={{ fontSize: "0.95rem", color: "rgba(253,251,247,0.9)", maxWidth: "500px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
            Use our online booking system to schedule your preferred treatment at a time that suits you. Alternatively, give us a call or send a WhatsApp message.
          </p>
          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
            <a
              href="#"
              className="btn-primary"
              style={{
                background: "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
                color: "var(--color-burgundy-dark)",
              }}
            >
              Book Online
            </a>
            <a
              href="https://wa.me/27112345678"
              className="btn-outline"
              style={{ color: "#FDFBF7", borderColor: "rgba(253,251,247,0.55)" }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
