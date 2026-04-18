"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/CartContext";
import { useTheme } from "@/components/ThemeContext";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/events", label: "Events" },
  { href: "/shop", label: "Shop" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const brandLogos = {
  gold: "/images/Logos/Diva%20Anjos%20wordmark-gold.png",
  maroon: "/images/Logos/Diva%20Anjos%20wordmark-maroon.png",
};

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [basketOpen, setBasketOpen] = useState(false);
  const { cartItems, cartCount, cartTotal, formatPrice, removeFromCart, updateQuantity } = useCart();
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";
  const headerTextColor = scrolled ? (isDark ? "#FDFBF7" : "var(--color-burgundy)") : "#FDFBF7";
  const headerBackground = scrolled ? "var(--color-header-surface)" : "transparent";
  const logoSrc = scrolled ? (isDark ? brandLogos.gold : brandLogos.maroon) : brandLogos.gold;
  const logoCaptionColor = scrolled && !isDark ? "var(--color-burgundy)" : "var(--color-gold-light)";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-warm-white/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
      style={{
        backgroundColor: headerBackground,
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 4px 30px rgba(0,0,0,0.16)" : "none",
        borderBottom: scrolled ? "1px solid rgba(212,175,55,0.18)" : "1px solid transparent",
      }}
    >
      <nav
        className="container-narrow"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: scrolled ? "0.6rem 1.5rem" : "1rem 1.5rem",
          transition: "padding 0.4s ease",
          maxWidth: "1400px",
          margin: "0 auto",
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          aria-label="Diva Anjos Spa & Events home"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: scrolled ? "0.05rem" : "0.08rem",
            transition: "all 0.4s ease",
          }}
        >
          <Image
            src={logoSrc}
            alt="Diva Anjos Spa & Events"
            width={300}
            height={86}
            priority
            style={{
              objectFit: "contain",
              objectPosition: "center",
              transition: "all 0.4s ease",
              width: scrolled ? "clamp(150px, 14vw, 200px)" : "clamp(180px, 16vw, 250px)",
              height: scrolled ? "clamp(42px, 3.9vw, 52px)" : "clamp(48px, 4.4vw, 62px)",
              filter: scrolled ? "none" : "drop-shadow(0 3px 12px rgba(0,0,0,0.35))",
            }}
          />
          <span
            aria-hidden="true"
            style={{
              color: logoCaptionColor,
              fontSize: scrolled ? "0.43rem" : "0.48rem",
              fontWeight: 700,
              letterSpacing: "0.28em",
              lineHeight: 1,
              textTransform: "uppercase",
              textShadow: scrolled ? "none" : "0 2px 8px rgba(0,0,0,0.5)",
              transition: "all 0.4s ease",
              whiteSpace: "nowrap",
            }}
          >
            Spa & Events for Women
          </span>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="hidden md:flex"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link"
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                fontWeight: 500,
                letterSpacing: "0.15em",
                textTransform: "uppercase",
                color: headerTextColor,
                transition: "color 0.3s ease",
                paddingBottom: "4px",
                textShadow: scrolled ? "none" : "0 1px 6px rgba(0,0,0,0.3)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            style={{
              width: "44px",
              height: "34px",
              borderRadius: "8px",
              border: "1px solid rgba(212,175,55,0.45)",
              background: isDark ? "rgba(212,175,55,0.16)" : "rgba(255,255,255,0.12)",
              color: headerTextColor,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.3s ease",
            }}
          >
            {isDark ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 14.7A8.5 8.5 0 0 1 9.3 3a7 7 0 1 0 11.7 11.7Z" />
              </svg>
            )}
          </button>
          {/* Cart Icon */}
          <div style={{ position: "relative" }}>
            <button
              type="button"
              aria-label={`Shopping cart with ${cartCount} item${cartCount === 1 ? "" : "s"}`}
              aria-expanded={basketOpen}
              onClick={() => setBasketOpen((open) => !open)}
              style={{
                color: headerTextColor,
                transition: "color 0.3s ease",
                position: "relative",
                display: "inline-flex",
                alignItems: "center",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "var(--color-gold)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = headerTextColor;
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-10px",
                    right: "-12px",
                    minWidth: "20px",
                    height: "20px",
                    padding: "0 5px",
                    borderRadius: "999px",
                    background: "var(--color-gold)",
                    color: "var(--color-burgundy-dark)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    boxShadow: "0 4px 12px rgba(62,29,35,0.25)",
                  }}
                >
                  {cartCount}
                </span>
              )}
            </button>

            {basketOpen && (
              <div
                aria-label="Items in the basket"
                style={{
                  position: "absolute",
                  top: "calc(100% + 1rem)",
                  right: 0,
                  width: "min(360px, calc(100vw - 2rem))",
                  maxHeight: "70vh",
                  overflow: "auto",
                  background: "var(--color-warm-white)",
                  color: "var(--color-burgundy)",
                  border: "1px solid rgba(212,175,55,0.25)",
                  boxShadow: "0 24px 70px rgba(62,29,35,0.2)",
                  padding: "1rem",
                  zIndex: 80,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "1rem",
                    marginBottom: "1rem",
                  }}
                >
                  <h2
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.2rem",
                      color: "var(--color-burgundy)",
                    }}
                  >
                    Items in the Basket
                  </h2>
                  <button
                    type="button"
                    onClick={() => setBasketOpen(false)}
                    style={{
                      border: "1px solid rgba(92,44,53,0.2)",
                      background: "transparent",
                      color: "var(--color-burgundy)",
                      cursor: "pointer",
                      width: "30px",
                      height: "30px",
                    }}
                    aria-label="Close basket"
                  >
                    x
                  </button>
                </div>

                {cartItems.length === 0 ? (
                  <p style={{ color: "var(--color-charcoal-light)", fontSize: "0.9rem" }}>Your basket is empty.</p>
                ) : (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                      {cartItems.map((item) => (
                        <div
                          key={item.product.name}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "54px 1fr",
                            gap: "0.75rem",
                            paddingBottom: "0.85rem",
                            borderBottom: "1px solid rgba(212,175,55,0.18)",
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "54px",
                              height: "54px",
                              background: "var(--color-warm-cream)",
                            }}
                          >
                            <Image
                              src={item.product.image}
                              alt={item.product.name}
                              fill
                              sizes="54px"
                              style={{ objectFit: "contain", padding: "0.35rem" }}
                            />
                          </div>
                          <div>
                            <p
                              style={{
                                fontFamily: "var(--font-heading)",
                                fontSize: "0.95rem",
                                fontWeight: 700,
                                lineHeight: 1.2,
                                color: "var(--color-burgundy)",
                              }}
                            >
                              {item.product.name}
                            </p>
                            <p style={{ fontSize: "0.75rem", color: "var(--color-charcoal-light)", margin: "0.2rem 0 0.5rem" }}>
                              {item.product.size} - {item.product.price}
                            </p>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.name, -1)}
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  border: "1px solid rgba(92,44,53,0.25)",
                                  background: "transparent",
                                  color: "var(--color-burgundy)",
                                  cursor: "pointer",
                                }}
                                aria-label={`Remove one ${item.product.name}`}
                              >
                                -
                              </button>
                              <span style={{ minWidth: "22px", textAlign: "center", fontWeight: 700, fontSize: "0.85rem" }}>
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(item.product.name, 1)}
                                style={{
                                  width: "28px",
                                  height: "28px",
                                  border: "1px solid rgba(92,44,53,0.25)",
                                  background: "transparent",
                                  color: "var(--color-burgundy)",
                                  cursor: "pointer",
                                }}
                                aria-label={`Add one more ${item.product.name}`}
                              >
                                +
                              </button>
                              <button
                                type="button"
                                onClick={() => removeFromCart(item.product.name)}
                                style={{
                                  border: "none",
                                  background: "transparent",
                                  color: "#9B4B58",
                                  cursor: "pointer",
                                  fontSize: "0.7rem",
                                  fontWeight: 700,
                                  letterSpacing: "0.08em",
                                  textTransform: "uppercase",
                                }}
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "1rem",
                        marginTop: "1rem",
                      }}
                    >
                      <strong style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem" }}>
                        Total: {formatPrice(cartTotal)}
                      </strong>
                      <Link href="/shop" onClick={() => setBasketOpen(false)} className="btn-primary" style={{ padding: "0.75rem 1rem", fontSize: "0.7rem" }}>
                        View Cart
                      </Link>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            zIndex: 60,
          }}
          aria-label="Toggle menu"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                backgroundColor: mobileOpen ? "var(--color-burgundy)" : headerTextColor,
                transition: "all 0.3s ease",
                transform: mobileOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                backgroundColor: mobileOpen ? "var(--color-burgundy)" : headerTextColor,
                transition: "all 0.3s ease",
                opacity: mobileOpen ? 0 : 1,
              }}
            />
            <span
              style={{
                display: "block",
                width: "24px",
                height: "2px",
                backgroundColor: mobileOpen ? "var(--color-burgundy)" : headerTextColor,
                transition: "all 0.3s ease",
                transform: mobileOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
              }}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: isDark ? "rgba(18,15,17,0.98)" : "rgba(253,251,247,0.98)",
            backdropFilter: "blur(20px)",
            zIndex: 55,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "2rem",
            animation: "fadeIn 0.3s ease-out",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.5rem",
                fontWeight: 600,
                color: "var(--color-burgundy)",
                letterSpacing: "0.05em",
                transition: "color 0.3s ease",
              }}
            >
              {link.href === "/shop" && cartCount > 0 ? `${link.label} (${cartCount})` : link.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={toggleTheme}
            style={{
              width: "56px",
              height: "44px",
              borderRadius: "8px",
              border: "1px solid rgba(212,175,55,0.45)",
              background: isDark ? "rgba(212,175,55,0.16)" : "transparent",
              color: "var(--color-burgundy)",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
          >
            {isDark ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2.2M12 19.8V22M4.2 4.2l1.6 1.6M18.2 18.2l1.6 1.6M2 12h2.2M19.8 12H22M4.2 19.8l1.6-1.6M18.2 5.8l1.6-1.6" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M21 14.7A8.5 8.5 0 0 1 9.3 3a7 7 0 1 0 11.7 11.7Z" />
              </svg>
            )}
          </button>
        </div>
      )}
    </header>
  );
}
