"use client";

const projects = [
  { title: "Residência Luxura", type: "Arquitetura Residencial", gradient: "linear-gradient(135deg,#1a1208,#2d2010)", span: "2" },
  { title: "Suite Privê", type: "Design de Interiores", gradient: "linear-gradient(135deg,#0d1a18,#102520)", span: "1" },
  { title: "Cobertura Horizonte", type: "Arquitetura + Interiores", gradient: "linear-gradient(135deg,#12100a,#201a0e)", span: "1" },
  { title: "Villa Serena", type: "Projeto Residencial", gradient: "linear-gradient(135deg,#0a0d1a,#101525)", span: "1" },
  { title: "Espaço Atelier", type: "Design Comercial", gradient: "linear-gradient(135deg,#1a0a0a,#2a1010)", span: "2" },
];

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      style={{ background: "#0A0A0A", padding: "140px 0" }}
    >
      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 24 }}>
          <div>
            <p className="section-label reveal" style={{ marginBottom: 16, opacity: 0 }}>Portfólio</p>
            <h2
              className="reveal reveal-delay-1"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3.2rem)",
                fontWeight: 300,
                lineHeight: 1.15,
                opacity: 0,
              }}
            >
              Projetos que{" "}
              <span className="gold-text">inspiram</span>
            </h2>
          </div>
          <a href="#contato" className="btn-outline reveal reveal-delay-2" style={{ opacity: 0 }}>
            Ver todos os projetos
          </a>
        </div>
        <div className="gold-line" style={{ marginBottom: 60 }} />

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }} className="port-grid">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`port-item reveal reveal-delay-${i + 1}`}
              style={{
                gridColumn: `span ${p.span}`,
                height: p.span === "2" ? 480 : 360,
                opacity: 0,
                position: "relative",
              }}
            >
              {/* Gradient bg */}
              <div
                className="port-bg"
                style={{
                  position: "absolute",
                  inset: 0,
                  background: p.gradient,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Decorative architectural lines */}
                <svg width="60%" height="60%" viewBox="0 0 200 200" style={{ opacity: 0.08 }}>
                  <rect x="20" y="20" width="160" height="160" fill="none" stroke="#C8A96B" strokeWidth="0.5" />
                  <rect x="40" y="40" width="120" height="120" fill="none" stroke="#C8A96B" strokeWidth="0.5" />
                  <line x1="20" y1="100" x2="180" y2="100" stroke="#C8A96B" strokeWidth="0.5" />
                  <line x1="100" y1="20" x2="100" y2="180" stroke="#C8A96B" strokeWidth="0.5" />
                  <circle cx="100" cy="100" r="30" fill="none" stroke="#C8A96B" strokeWidth="0.5" />
                  <circle cx="100" cy="100" r="2" fill="#C8A96B" />
                </svg>
              </div>

              {/* Hover overlay */}
              <div className="port-overlay">
                <p className="section-label" style={{ marginBottom: 8, color: "#C8A96B" }}>{p.type}</p>
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.8rem",
                    fontWeight: 400,
                    color: "#F5F5F5",
                  }}
                >
                  {p.title}
                </h3>
              </div>

              {/* Always visible label */}
              <div
                style={{
                  position: "absolute",
                  bottom: 24,
                  left: 24,
                  zIndex: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "0.65rem",
                    fontWeight: 600,
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "rgba(200,169,107,0.7)",
                  }}
                >
                  {p.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .port-grid { grid-template-columns: 1fr !important; }
          .port-grid > div { grid-column: span 1 !important; height: 280px !important; }
        }
      `}</style>
    </section>
  );
}
