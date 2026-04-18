"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart, type Product } from "@/components/CartContext";

const allProducts: Product[] = [
  // Skincare
  { name: "Radiance Serum", size: "30ml", price: "R 850.00", priceNum: 850, image: "/images/products/skincare/01_face_serum.webp", category: "skincare" },
  { name: "Velvet Glow Cream", size: "50ml", price: "R 920.00", priceNum: 920, image: "/images/products/skincare/02_moisturiser.webp", category: "skincare" },
  { name: "Luminous Eye Cream", size: "15ml", price: "R 650.00", priceNum: 650, image: "/images/products/skincare/03_eye_cream.webp", category: "skincare" },
  { name: "Rose Petal Toner", size: "150ml", price: "R 420.00", priceNum: 420, image: "/images/products/skincare/04_toner.webp", category: "skincare" },
  { name: "Detox Glow Mask", size: "75ml", price: "R 580.00", priceNum: 580, image: "/images/products/skincare/05_face_mask.webp", category: "skincare" },
  // Body Care
  { name: "Silken Body Lotion", size: "250ml", price: "R 450.00", priceNum: 450, image: "/images/products/skincare/02_moisturiser.webp", category: "body-care" },
  { name: "Rose & Gold Body Scrub", size: "300ml", price: "R 520.00", priceNum: 520, image: "/images/products/skincare/05_face_mask.webp", category: "body-care" },
  { name: "Mineral Bath Soak", size: "400g", price: "R 380.00", priceNum: 380, image: "/images/products/spa_essentials/18_bath_bomb.webp", category: "body-care" },
  { name: "Precious Body Oil", size: "100ml", price: "R 680.00", priceNum: 680, image: "/images/products/spa_essentials/19_massage_oil.webp", category: "body-care" },
  { name: "Velvet Hand Cream", size: "75ml", price: "R 290.00", priceNum: 290, image: "/images/products/skincare/03_eye_cream.webp", category: "body-care" },
  // Hair Care
  { name: "Crown Glory Shampoo", size: "300ml", price: "R 390.00", priceNum: 390, image: "/images/products/haircare/11_shampoo.webp", category: "hair-care" },
  { name: "Silk & Shine Conditioner", size: "300ml", price: "R 390.00", priceNum: 390, image: "/images/products/haircare/12_conditioner.webp", category: "hair-care" },
  { name: "Goddess Hair Mask", size: "250ml", price: "R 480.00", priceNum: 480, image: "/images/products/haircare/13_hair_mask.webp", category: "hair-care" },
  { name: "Liquid Gold Hair Oil", size: "60ml", price: "R 550.00", priceNum: 550, image: "/images/products/haircare/14_hair_oil.webp", category: "hair-care" },
  { name: "Scalp Revival Serum", size: "50ml", price: "R 620.00", priceNum: 620, image: "/images/products/haircare/15_scalp_serum.webp", category: "hair-care" },
  // Spa Essentials
  { name: "Rose & Oud Candle", size: "300g", price: "R 650.00", priceNum: 650, image: "/images/products/spa_essentials/16_luxury_candle.webp", category: "spa-essentials" },
  { name: "Sanctuary Reed Diffuser", size: "200ml", price: "R 890.00", priceNum: 890, image: "/images/products/spa_essentials/17_reed_diffuser.webp", category: "spa-essentials" },
  { name: "Petal Bliss Bath Bomb", size: "Set of 3", price: "R 250.00", priceNum: 250, image: "/images/products/spa_essentials/18_bath_bomb.webp", category: "spa-essentials" },
  { name: "Serenity Massage Oil", size: "200ml", price: "R 490.00", priceNum: 490, image: "/images/products/spa_essentials/19_massage_oil.webp", category: "spa-essentials" },
  { name: "The Diva Anjos Experience Box", size: "Gift Set", price: "R 1,850.00", priceNum: 1850, image: "/images/products/spa_essentials/20_gift_set.webp", category: "spa-essentials" },
];

const categoryFilters = [
  { id: "all", label: "All" },
  { id: "skincare", label: "Skincare" },
  { id: "body-care", label: "Body Care" },
  { id: "hair-care", label: "Hair Care" },
  { id: "spa-essentials", label: "Spa Essentials" },
];

const categoryLabels = {
  "skincare": "Skincare",
  "body-care": "Body Care",
  "hair-care": "Hair Care",
  "spa-essentials": "Spa Essentials",
} as const;

export default function ShopPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartItems, cartCount, cartTotal, addToCart, updateQuantity, removeFromCart, formatPrice } = useCart();

  const filtered = activeFilter === "all" ? allProducts : allProducts.filter((p) => p.category === activeFilter);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setCartOpen(true);
  };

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
          src="/images/products/spa_essentials/20_gift_set.webp"
          alt="Shop the Diva Anjos Collection"
          fill
          sizes="100vw"
          className="cover-media-motion"
          style={{ objectFit: "cover", objectPosition: "center 30%" }}
          priority
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(62,29,35,0.6), rgba(62,29,35,0.8))",
          }}
        />
        <div className="reveal-item p-text" style={{ position: "relative", zIndex: 2, textAlign: "center", padding: "0 2rem" }}>
          <span style={{ fontFamily: "var(--font-script)", fontSize: "1.3rem", color: "var(--color-gold)" }}>
            The Collection
          </span>
          <h1
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#FDFBF7",
              fontWeight: 700,
              marginTop: "0.25rem",
            }}
          >
            Bring the Sanctuary Home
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

      {/* Filter Bar */}
      <section style={{ background: "var(--color-warm-white)", paddingTop: "3rem" }}>
        <div className="container-narrow">
          <div
            className="reveal-item delay-100"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "0.5rem",
              flexWrap: "wrap",
              position: "sticky",
              top: "80px",
              zIndex: 10,
              background: "var(--color-warm-white)",
              padding: "1rem 0",
            }}
          >
            {categoryFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                style={{
                  padding: "0.65rem 1.5rem",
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

          {/* Product Count */}
          <div
            style={{
              marginTop: "1rem",
              marginBottom: "2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--color-charcoal-light)",
              }}
            >
              Showing {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
            <button
              type="button"
              onClick={() => setCartOpen((open) => !open)}
              style={{
                padding: "0.65rem 1.2rem",
                fontFamily: "var(--font-body)",
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                border: "1px solid rgba(212,175,55,0.45)",
                background: cartOpen ? "var(--color-gold)" : "var(--color-card)",
                color: "var(--color-burgundy)",
                cursor: "pointer",
              }}
            >
              Cart ({cartCount}) - {formatPrice(cartTotal)}
            </button>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section style={{ background: "var(--color-warm-white)", paddingBottom: "6rem" }}>
        <div className="container-narrow">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {filtered.map((product, idx) => (
              <div
                key={`${product.category}-${idx}`}
                className={`reveal-item delay-${((idx % 5) + 1) * 100}`}
                style={{
                  background: "var(--color-card)",
                  border: "1px solid rgba(212,175,55,0.1)",
                  overflow: "hidden",
                  transition: "all 0.4s ease",
                  transform: hoveredProduct === idx ? "translateY(-8px)" : "translateY(0)",
                  boxShadow: hoveredProduct === idx ? "0 20px 40px rgba(92,44,53,0.12)" : "none",
                }}
                onMouseEnter={() => setHoveredProduct(idx)}
                onMouseLeave={() => setHoveredProduct(null)}
              >
                {/* Product Image */}
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  style={{
                    position: "relative",
                    height: "280px",
                    width: "100%",
                    background: "linear-gradient(135deg, var(--color-warm-cream), var(--color-rose-pale))",
                    border: 0,
                    overflow: "hidden",
                    cursor: "pointer",
                    display: "block",
                  }}
                  aria-label={`View details for ${product.name}`}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 260px"
                    style={{
                      objectFit: "contain",
                      padding: "1.5rem",
                      transition: "transform 0.5s ease",
                      transform: hoveredProduct === idx ? "scale(1.08)" : "scale(1)",
                    }}
                  />
                  {/* Quick View on Hover */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "1rem",
                      background: "linear-gradient(transparent, rgba(62,29,35,0.7))",
                      transform: hoveredProduct === idx ? "translateY(0)" : "translateY(100%)",
                      transition: "transform 0.4s ease",
                      textAlign: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-body)",
                        fontSize: "0.75rem",
                        fontWeight: 600,
                        letterSpacing: "0.15em",
                        textTransform: "uppercase",
                        color: "#FDFBF7",
                      }}
                    >
                      View Details
                    </span>
                  </div>
                </button>

                {/* Product Info */}
                <div style={{ padding: "1.25rem 1.5rem 1.5rem" }}>
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "var(--color-rose)",
                    }}
                  >
                    {product.size}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.05rem",
                      color: "var(--color-burgundy)",
                      margin: "0.35rem 0 0.5rem",
                      lineHeight: 1.3,
                    }}
                  >
                    {product.name}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.05rem",
                        fontWeight: 700,
                        color: "var(--color-gold)",
                      }}
                    >
                      {product.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product)}
                      style={{
                        minWidth: "92px",
                        height: "36px",
                        borderRadius: "8px",
                        border: "1px solid rgba(212,175,55,0.3)",
                        background: "transparent",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.35rem",
                        color: "var(--color-burgundy)",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = "var(--color-gold)";
                        e.currentTarget.style.color = "var(--color-burgundy-dark)";
                        e.currentTarget.style.borderColor = "var(--color-gold)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = "transparent";
                        e.currentTarget.style.color = "var(--color-burgundy)";
                        e.currentTarget.style.borderColor = "rgba(212,175,55,0.3)";
                      }}
                      aria-label={`Add ${product.name} to cart`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {cartOpen && (
            <aside
              style={{
                marginTop: "2rem",
                background: "var(--color-card)",
                border: "1px solid rgba(212,175,55,0.25)",
                padding: "1.5rem",
                boxShadow: "0 16px 40px rgba(92,44,53,0.1)",
              }}
              aria-label="Shopping cart"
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
                    fontSize: "1.4rem",
                    color: "var(--color-burgundy)",
                  }}
                >
                  Shopping Cart
                </h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  style={{
                    border: "1px solid rgba(92,44,53,0.2)",
                    background: "transparent",
                    color: "var(--color-burgundy)",
                    cursor: "pointer",
                    padding: "0.45rem 0.75rem",
                    fontSize: "0.72rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Hide
                </button>
              </div>

              {cartItems.length === 0 ? (
                <p style={{ color: "var(--color-charcoal-light)", fontSize: "0.95rem" }}>Your cart is empty.</p>
              ) : (
                <>
                  <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                    {cartItems.map((item) => (
                      <div
                        key={item.product.name}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "72px 1fr auto",
                          gap: "1rem",
                          alignItems: "center",
                          borderBottom: "1px solid rgba(212,175,55,0.15)",
                          paddingBottom: "1rem",
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width: "72px",
                            height: "72px",
                            background: "var(--color-warm-cream)",
                          }}
                        >
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="72px"
                            style={{ objectFit: "contain", padding: "0.5rem" }}
                          />
                        </div>
                        <div>
                          <h3
                            style={{
                              fontSize: "1rem",
                              color: "var(--color-burgundy)",
                              marginBottom: "0.25rem",
                            }}
                          >
                            {item.product.name}
                          </h3>
                          <p style={{ fontSize: "0.8rem", color: "var(--color-charcoal-light)" }}>
                            {item.product.size} - {item.product.price}
                          </p>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "0.5rem",
                            flexWrap: "wrap",
                            justifyContent: "flex-end",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.name, -1)}
                            style={{
                              width: "32px",
                              height: "32px",
                              border: "1px solid rgba(92,44,53,0.25)",
                              background: "transparent",
                              color: "var(--color-burgundy)",
                              cursor: "pointer",
                            }}
                            aria-label={`Remove one ${item.product.name}`}
                          >
                            -
                          </button>
                          <span style={{ minWidth: "24px", textAlign: "center", fontWeight: 700 }}>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.product.name, 1)}
                            style={{
                              width: "32px",
                              height: "32px",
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
                              fontSize: "0.72rem",
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                            }}
                          >
                            Remove
                          </button>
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
                      marginTop: "1.25rem",
                      flexWrap: "wrap",
                    }}
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--color-burgundy)",
                      }}
                    >
                      Total: {formatPrice(cartTotal)}
                    </p>
                    <button
                      type="button"
                      className="btn-primary"
                      onClick={() => alert("Checkout is not connected yet. Your cart items are ready.")}
                    >
                      Checkout
                    </button>
                  </div>
                </>
              )}
            </aside>
          )}
        </div>
      </section>

      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProduct.name} product details`}
          onClick={() => setSelectedProduct(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 100,
            background: "rgba(62,29,35,0.78)",
            padding: "1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "min(980px, 100%)",
              maxHeight: "90vh",
              overflow: "auto",
              background: "var(--color-card)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              boxShadow: "0 24px 70px rgba(0,0,0,0.28)",
            }}
          >
            <div
              style={{
                position: "relative",
                minHeight: "420px",
                background: "linear-gradient(135deg, var(--color-warm-cream), var(--color-rose-pale))",
              }}
            >
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "contain", padding: "2rem" }}
                priority
              />
            </div>
            <div style={{ padding: "2rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                style={{
                  alignSelf: "flex-end",
                  width: "36px",
                  height: "36px",
                  border: "1px solid rgba(92,44,53,0.25)",
                  background: "transparent",
                  color: "var(--color-burgundy)",
                  cursor: "pointer",
                  fontSize: "1.25rem",
                  lineHeight: 1,
                }}
                aria-label="Close product details"
              >
                x
              </button>
              <span
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--color-rose)",
                  marginTop: "1rem",
                }}
              >
                {categoryLabels[selectedProduct.category as keyof typeof categoryLabels]} - {selectedProduct.size}
              </span>
              <h2
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  color: "var(--color-burgundy)",
                  margin: "0.75rem 0",
                }}
              >
                {selectedProduct.name}
              </h2>
              <div className="gold-line-left" />
              <p style={{ color: "var(--color-charcoal-light)", fontSize: "1rem", lineHeight: 1.8, margin: "1rem 0" }}>
                A Diva Anjos sanctuary essential selected for everyday self-care, gifting, and spa-inspired rituals at home.
              </p>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.5rem",
                  fontWeight: 700,
                  color: "var(--color-gold)",
                  marginBottom: "1.5rem",
                }}
              >
                {selectedProduct.price}
              </p>
              <button type="button" className="btn-primary" onClick={() => handleAddToCart(selectedProduct)}>
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
