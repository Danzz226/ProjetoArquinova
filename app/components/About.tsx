"use client";

const stats = [
  { value: "150+", label: "Projetos Entregues" },
  { value: "8+", label: "Anos de Experiência" },
  { value: "100%", label: "Clientes Satisfeitos" },
  { value: "12", label: "Premiações" },
];

export default function About() {
  return (
    <section
      id="sobre"
      style={{
        background: "#0A0A0A",
        padding: "140px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle background line */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.15), transparent)" }} />

      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100, alignItems: "center" }} className="grid-about">

        {/* Left – Visual stats block */}
        <div className="reveal" style={{ opacity: 0 }}>
          <div
            style={{
              position: "relative",
              padding: 60,
              background: "#121212",
              border: "1px solid rgba(200,169,107,0.1)",
            }}
          >
            {/* Corner decorations */}
            {["tl","tr","bl","br"].map((c) => (
              <div key={c} className={`corner-gold ${c}`} style={{ width: 30, height: 30 }} />
            ))}

            <p className="section-label" style={{ marginBottom: 48 }}>Nossa trajetória</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
              {stats.map((s) => (
                <div key={s.label}>
                  <div
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "3.5rem",
                      fontWeight: 300,
                      lineHeight: 1,
                      marginBottom: 8,
                    }}
                    className="gold-text"
                  >
                    {s.value}
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-inter)",
                      fontSize: "0.72rem",
                      fontWeight: 400,
                      letterSpacing: "0.12em",
                      color: "rgba(245,245,245,0.5)",
                      textTransform: "uppercase",
                    }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom gold line */}
            <div className="gold-line" style={{ marginTop: 48 }} />
            <p
              style={{
                marginTop: 24,
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.1rem",
                fontStyle: "italic",
                color: "rgba(245,245,245,0.45)",
                lineHeight: 1.7,
              }}
            >
              "Cada projeto é uma obra única, pensada para superar expectativas."
            </p>
          </div>
        </div>

        {/* Right – Text */}
        <div>
          <p className="section-label reveal" style={{ marginBottom: 24, opacity: 0 }}>
            Sobre a Arqinova AI
          </p>
          <h2
            className="reveal reveal-delay-1"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
              fontWeight: 300,
              lineHeight: 1.15,
              marginBottom: 32,
              opacity: 0,
            }}
          >
            Onde{" "}
            <span className="gold-text">tecnologia</span>{" "}
            encontra a arte de projetar
          </h2>
          <div className="gold-line reveal reveal-delay-1" style={{ width: 60, marginBottom: 32, opacity: 0 }} />
          {[
            "Somos um escritório de arquitetura e interiores que une inovação tecnológica à sensibilidade estética. Cada projeto nasce de uma escuta atenta às necessidades do cliente, traduzida em espaços funcionais, belos e exclusivos.",
            "Com projetos residenciais e comerciais de alto padrão, desenvolvemos ambientes que contam histórias — do briefing inicial até a entrega final, com acompanhamento personalizado em cada etapa.",
            "Nossa abordagem integra design moderno, materiais sofisticados e soluções inteligentes para criar experiências espaciais que transformam vidas.",
          ].map((text, i) => (
            <p
              key={i}
              className={`reveal reveal-delay-${i + 2}`}
              style={{
                fontFamily: "var(--font-inter)",
                fontSize: "0.95rem",
                fontWeight: 300,
                color: "rgba(245,245,245,0.65)",
                lineHeight: 1.9,
                marginBottom: 20,
                opacity: 0,
              }}
            >
              {text}
            </p>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .grid-about { grid-template-columns: 1fr !important; gap: 60px !important; }
        }
      `}</style>
    </section>
  );
}
