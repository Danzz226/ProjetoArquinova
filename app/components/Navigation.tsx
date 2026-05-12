"use client";
import { useState, useEffect } from "react";
import { WHATSAPP_URL } from "../lib/constants";

const links = [
  { label: "Sobre", href: "#sobre" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Portfólio", href: "#portfolio" },
  { label: "Processo", href: "#processo" },
  { label: "Contato", href: "#contato" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
        background: scrolled
          ? "rgba(10,10,10,0.85)"
          : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled
          ? "1px solid rgba(200,169,107,0.12)"
          : "1px solid transparent",
      }}
    >
      <nav
        style={{
          maxWidth: 1400,
          margin: "0 auto",
          padding: "0 40px",
          height: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a href="#" style={{ textDecoration: "none" }}>
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontWeight: 800,
              fontSize: "1.15rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            <span className="gold-text">ARQINOVA</span>
            <span style={{ color: "#F5F5F5", opacity: 0.7, fontWeight: 300 }}> AI</span>
          </span>
        </a>

        {/* Desktop links */}
        <ul
          style={{
            display: "flex",
            gap: 40,
            listStyle: "none",
            alignItems: "center",
          }}
          className="hidden md:flex"
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#F5F5F5",
                  textDecoration: "none",
                  opacity: 0.75,
                  transition: "opacity 0.2s, color 0.2s",
                }}
                onMouseEnter={(e) => {
                  (e.target as HTMLElement).style.opacity = "1";
                  (e.target as HTMLElement).style.color = "#C8A96B";
                }}
                onMouseLeave={(e) => {
                  (e.target as HTMLElement).style.opacity = "0.75";
                  (e.target as HTMLElement).style.color = "#F5F5F5";
                }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold hidden md:inline-flex" style={{ padding: "12px 28px", fontSize: "0.65rem" }}>
          Solicitar Orçamento
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 8 }}
          aria-label="Menu"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 24,
                  height: 1,
                  background: "#C8A96B",
                  transition: "all 0.3s ease",
                  transform:
                    menuOpen && i === 0
                      ? "translateY(6px) rotate(45deg)"
                      : menuOpen && i === 2
                      ? "translateY(-6px) rotate(-45deg)"
                      : menuOpen && i === 1
                      ? "scaleX(0)"
                      : "none",
                }}
              />
            ))}
          </div>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 0,
          right: 0,
          background: "rgba(10,10,10,0.97)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(200,169,107,0.12)",
          overflow: "hidden",
          maxHeight: menuOpen ? 400 : 0,
          transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        <div style={{ padding: "32px 40px", display: "flex", flexDirection: "column", gap: 24 }}>
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#F5F5F5",
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
          ))}
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold" style={{ textAlign: "center", marginTop: 8 }}>
            Solicitar Orçamento
          </a>
        </div>
      </div>
    </header>
  );
}
