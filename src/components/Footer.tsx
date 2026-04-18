import Link from "next/link";
import Image from "next/image";

const footerLogo = "/images/Logos/Diva%20Anjos%20wordmark-gold.png";

export default function Footer() {
  return (
    <footer
      style={{
        background: "linear-gradient(180deg, var(--color-footer-start), var(--color-footer-end))",
        color: "#FDFBF7",
        padding: "5rem 1.5rem 2rem",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "3rem",
        }}
      >
        {/* Brand Column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            maxWidth: "320px",
          }}
        >
          <div
            style={{
              width: "min(260px, 100%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.1rem",
              marginBottom: "0.85rem",
            }}
          >
            <Image
              src={footerLogo}
              alt="Diva Anjos Spa & Events"
              width={300}
              height={86}
              style={{
                width: "100%",
                height: "70px",
                objectFit: "contain",
                objectPosition: "center",
                filter: "drop-shadow(0 4px 14px rgba(0,0,0,0.25))",
              }}
            />
            <span
              aria-hidden="true"
              style={{
                color: "var(--color-gold-light)",
                fontSize: "0.52rem",
                fontWeight: 700,
                letterSpacing: "0.28em",
                lineHeight: 1,
                textTransform: "uppercase",
                textAlign: "center",
                whiteSpace: "nowrap",
              }}
            >
              Spa & Events for Women
            </span>
          </div>
          <div style={{ width: "min(260px, 100%)", textAlign: "center" }}>
            <p
              style={{
                fontFamily: "var(--font-script)",
                fontSize: "1.2rem",
                color: "var(--color-rose)",
                marginBottom: "1rem",
              }}
            >
              Angels Wear Heels
            </p>
            <p
              style={{
                fontSize: "0.9rem",
                lineHeight: 1.8,
                color: "rgba(253,251,247,0.7)",
              }}
            >
              Experience luxury spa treatments and signature events designed for the modern woman. Your sanctuary awaits.
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "1.5rem",
              fontFamily: "var(--font-body)",
            }}
          >
            Quick Links
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Us" },
              { href: "/services", label: "Spa Services" },
              { href: "/events", label: "Events" },
              { href: "/shop", label: "Shop" },
              { href: "/contact", label: "Contact" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: "0.9rem",
                  color: "rgba(253,251,247,0.7)",
                  transition: "all 0.3s ease",
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal */}
        <div>
          <h4
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "1.5rem",
              fontFamily: "var(--font-body)",
            }}
          >
            Legal
          </h4>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {["Terms & Conditions", "Privacy Policy", "Shipping & Returns"].map(
              (item) => (
                <span
                  key={item}
                  style={{
                    fontSize: "0.9rem",
                    color: "rgba(253,251,247,0.7)",
                    cursor: "pointer",
                    transition: "color 0.3s ease",
                  }}
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        {/* Newsletter & Social */}
        <div>
          <h4
            style={{
              fontSize: "0.85rem",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--color-gold)",
              marginBottom: "1.5rem",
              fontFamily: "var(--font-body)",
            }}
          >
            Stay Connected
          </h4>
          <p
            style={{
              fontSize: "0.9rem",
              color: "rgba(253,251,247,0.7)",
              marginBottom: "1rem",
              lineHeight: 1.6,
            }}
          >
            Subscribe for exclusive offers and event invitations.
          </p>
          <div
            style={{
              display: "flex",
              gap: "0",
              marginBottom: "1.5rem",
            }}
          >
            <input
              type="email"
              placeholder="Your email address"
              style={{
                flex: 1,
                padding: "0.75rem 1rem",
                border: "1px solid rgba(212,175,55,0.3)",
                borderRight: "none",
                background: "rgba(255,255,255,0.05)",
                color: "#FDFBF7",
                fontSize: "0.85rem",
                fontFamily: "var(--font-body)",
                outline: "none",
              }}
            />
            <button
              style={{
                padding: "0.75rem 1.25rem",
                background: "linear-gradient(135deg, var(--color-gold), var(--color-gold-light))",
                border: "none",
                color: "var(--color-burgundy-dark)",
                fontWeight: 600,
                fontSize: "0.8rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                cursor: "pointer",
                fontFamily: "var(--font-body)",
                transition: "all 0.3s ease",
              }}
            >
              Join
            </button>
          </div>

          {/* Social Links */}
          <div style={{ display: "flex", gap: "1rem" }}>
            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid rgba(212,175,55,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                color: "var(--color-gold)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid rgba(212,175,55,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                color: "var(--color-gold)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            {/* WhatsApp */}
            <a
              href="#"
              aria-label="WhatsApp"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                border: "1px solid rgba(212,175,55,0.3)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
                color: "var(--color-gold)",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          marginTop: "4rem",
          paddingTop: "2rem",
          borderTop: "1px solid rgba(212,175,55,0.15)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "0.5rem",
        }}
      >
        <span
          style={{
            fontSize: "0.8rem",
            color: "rgba(253,251,247,0.5)",
            letterSpacing: "0.05em",
          }}
        >
          © 2026 Diva Anjos Spa & Events. All rights reserved.
        </span>
      </div>
    </footer>
  );
}
