"use client";

const steps = [
  {
    number: "01",
    title: "Briefing",
    desc: "Compreendemos seu estilo de vida, necessidades e sonhos para criar uma visão personalizada.",
  },
  {
    number: "02",
    title: "Conceito",
    desc: "Desenvolvemos o conceito criativo, paleta de materiais e referências visuais do projeto.",
  },
  {
    number: "03",
    title: "Projeto",
    desc: "Elaboramos plantas, elevações, detalhamentos e renderizações 3D com precisão técnica.",
  },
  {
    number: "04",
    title: "Execução",
    desc: "Gerenciamos a obra com rigor, garantindo que cada detalhe seja executado com excelência.",
  },
  {
    number: "05",
    title: "Entrega",
    desc: "Seu ambiente transformado, pronto para ser vivido com sofisticação e conforto.",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      style={{ background: "#121212", padding: "140px 0", position: "relative" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(200,169,107,0.15),transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(200,169,107,0.15),transparent)" }} />

      <div style={{ maxWidth: 1300, margin: "0 auto", padding: "0 40px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 100 }}>
          <p className="section-label reveal" style={{ marginBottom: 20, opacity: 0 }}>Como trabalhamos</p>
          <h2
            className="reveal reveal-delay-1"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem,4vw,3.2rem)",
              fontWeight: 300,
              lineHeight: 1.2,
              opacity: 0,
            }}
          >
            Nosso <span className="gold-text">processo</span>
          </h2>
          <div className="gold-line reveal reveal-delay-2" style={{ width: 60, margin: "24px auto 0", opacity: 0 }} />
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Horizontal connector line (desktop) */}
          <div
            className="timeline-line"
            style={{
              position: "absolute",
              top: 40,
              left: "10%",
              right: "10%",
              height: 1,
              background: "linear-gradient(90deg, transparent, rgba(200,169,107,0.3), rgba(200,169,107,0.3), transparent)",
            }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 32,
              position: "relative",
            }}
            className="process-grid"
          >
            {steps.map((step, i) => (
              <div
                key={step.number}
                className={`reveal reveal-delay-${i + 1}`}
                style={{ textAlign: "center", opacity: 0, position: "relative" }}
              >
                {/* Number circle */}
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    border: "1px solid rgba(200,169,107,0.35)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 32px",
                    background: "#0A0A0A",
                    position: "relative",
                    zIndex: 2,
                    transition: "border-color 0.3s ease, box-shadow 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "#C8A96B";
                    el.style.boxShadow = "0 0 30px rgba(200,169,107,0.2)";
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget;
                    el.style.borderColor = "rgba(200,169,107,0.35)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "1.5rem",
                      fontWeight: 300,
                      color: "#C8A96B",
                    }}
                  >
                    {step.number}
                  </span>
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.4rem",
                    fontWeight: 500,
                    color: "#F5F5F5",
                    marginBottom: 16,
                  }}
                >
                  {step.title}
                </h3>

                {/* Desc */}
                <p
                  style={{
                    fontFamily: "var(--font-inter)",
                    fontSize: "0.82rem",
                    fontWeight: 300,
                    color: "rgba(245,245,245,0.5)",
                    lineHeight: 1.8,
                  }}
                >
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .process-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
          .timeline-line { display: none; }
        }
      `}</style>
    </section>
  );
}
