"use client";

const items = [
  {
    icon: "◈",
    title: "Projetos Exclusivos",
    desc: "Cada projeto é desenvolvido sob medida, refletindo a personalidade e necessidades únicas de cada cliente.",
  },
  {
    icon: "◎",
    title: "Atendimento Personalizado",
    desc: "Acompanhamento dedicado em todas as etapas, com comunicação transparente e atenção aos detalhes.",
  },
  {
    icon: "◇",
    title: "Design Moderno",
    desc: "Estética contemporânea aliada a funcionalidade superior, criando ambientes sofisticados e inteligentes.",
  },
  {
    icon: "⬡",
    title: "Tecnologia & Inovação",
    desc: "Utilizamos as mais avançadas ferramentas de projeto — da modelagem 3D ao uso estratégico de IA.",
  },
  {
    icon: "✦",
    title: "Alto Padrão de Acabamento",
    desc: "Materiais premium e parceiros selecionados garantem execução impecável e resultado extraordinário.",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      style={{
        background: "#121212",
        padding: "140px 0",
        position: "relative",
      }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.15), transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.15), transparent)" }} />

      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <p className="section-label reveal" style={{ marginBottom: 20, opacity: 0 }}>
            Por que nos escolher
          </p>
          <h2
            className="reveal reveal-delay-1"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              fontWeight: 300,
              lineHeight: 1.2,
              maxWidth: 600,
              margin: "0 auto 24px",
              opacity: 0,
            }}
          >
            Nossos{" "}
            <span className="gold-text">diferenciais</span>
          </h2>
          <div className="gold-line reveal reveal-delay-2" style={{ width: 60, margin: "0 auto", opacity: 0 }} />
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: 2,
          }}
        >
          {items.map((item, i) => (
            <div
              key={item.title}
              className={`reveal reveal-delay-${i + 1}`}
              style={{
                opacity: 0,
                padding: "48px 36px",
                background: "#0A0A0A",
                border: "1px solid rgba(200,169,107,0.08)",
                position: "relative",
                overflow: "hidden",
                cursor: "default",
                transition: "border-color 0.4s ease, transform 0.4s ease, box-shadow 0.4s ease",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(200,169,107,0.4)";
                el.style.transform = "translateY(-6px)";
                el.style.boxShadow = "0 30px 80px rgba(200,169,107,0.08)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(200,169,107,0.08)";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Icon */}
              <div
                style={{
                  fontSize: "1.8rem",
                  color: "#C8A96B",
                  marginBottom: 24,
                  opacity: 0.8,
                }}
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.5rem",
                  fontWeight: 500,
                  color: "#F5F5F5",
                  marginBottom: 16,
                  lineHeight: 1.2,
                }}
              >
                {item.title}
              </h3>

              {/* Desc */}
              <p
                style={{
                  fontFamily: "var(--font-inter)",
                  fontSize: "0.875rem",
                  fontWeight: 300,
                  color: "rgba(245,245,245,0.55)",
                  lineHeight: 1.8,
                }}
              >
                {item.desc}
              </p>

              {/* Bottom accent */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: "linear-gradient(90deg, transparent, #C8A96B, transparent)",
                  opacity: 0,
                  transition: "opacity 0.4s ease",
                }}
                className="card-accent"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
