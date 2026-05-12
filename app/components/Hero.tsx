"use client";
import { useEffect, useRef } from "react";
import { WHATSAPP_URL } from "../lib/constants";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const particles: { x: number; y: number; r: number; vx: number; vy: number; alpha: number }[] = [];
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.4 - 0.1,
        alpha: Math.random() * 0.6 + 0.1,
      });
    }

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,169,107,${p.alpha})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -5) { p.y = canvas.height + 5; p.x = Math.random() * canvas.width; }
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "linear-gradient(160deg, #0A0A0A 0%, #0f0d0a 50%, #0A0A0A 100%)",
      }}
    >
      {/* Gold glow spots */}
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,107,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "8%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,107,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Particles */}
      <canvas ref={canvasRef} style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }} />

      {/* Decorative corner lines */}
      <div style={{ position: "absolute", top: 120, left: 40, width: 60, height: 60, borderTop: "1px solid rgba(200,169,107,0.4)", borderLeft: "1px solid rgba(200,169,107,0.4)", zIndex: 2 }} />
      <div style={{ position: "absolute", top: 120, right: 40, width: 60, height: 60, borderTop: "1px solid rgba(200,169,107,0.4)", borderRight: "1px solid rgba(200,169,107,0.4)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: 80, left: 40, width: 60, height: 60, borderBottom: "1px solid rgba(200,169,107,0.4)", borderLeft: "1px solid rgba(200,169,107,0.4)", zIndex: 2 }} />
      <div style={{ position: "absolute", bottom: 80, right: 40, width: 60, height: 60, borderBottom: "1px solid rgba(200,169,107,0.4)", borderRight: "1px solid rgba(200,169,107,0.4)", zIndex: 2 }} />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 3,
          textAlign: "center",
          maxWidth: 900,
          padding: "0 32px",
        }}
      >
        {/* Label */}
        <p
          className="section-label reveal"
          style={{ marginBottom: 28, opacity: 0 }}
        >
          ✦ &nbsp; Arquitetura &amp; Interiores de Alto Padrão &nbsp; ✦
        </p>

        {/* Headline */}
        <h1
          className="reveal reveal-delay-1"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(2.8rem, 7vw, 6rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            color: "#F5F5F5",
            marginBottom: 28,
            opacity: 0,
          }}
        >
          Projetamos espaços que unem{" "}
          <em className="gold-shimmer" style={{ fontStyle: "italic", fontWeight: 400 }}>
            sofisticação,
          </em>{" "}
          funcionalidade e exclusividade.
        </h1>

        {/* Gold line divider */}
        <div className="gold-line reveal reveal-delay-2" style={{ width: 80, margin: "0 auto 28px", opacity: 0 }} />

        {/* Subtitle */}
        <p
          className="reveal reveal-delay-2"
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            fontWeight: 300,
            color: "rgba(245,245,245,0.65)",
            lineHeight: 1.8,
            maxWidth: 620,
            margin: "0 auto 52px",
            opacity: 0,
          }}
        >
          Arquitetura e interiores modernos para transformar ambientes em experiências únicas.
        </p>

        {/* CTAs */}
        <div
          className="reveal reveal-delay-3"
          style={{ display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap", opacity: 0 }}
        >
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold">
            Solicitar Orçamento
          </a>
          <a href="#portfolio" className="btn-outline">
            Ver Projetos
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span className="section-label" style={{ fontSize: "0.55rem", opacity: 0.5 }}>Scroll</span>
        <div style={{ width: 1, height: 50, background: "linear-gradient(to bottom, rgba(200,169,107,0.6), transparent)", animation: "pulse 2s ease-in-out infinite" }} />
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scaleY(1); }
          50% { opacity: 1; transform: scaleY(1.1); }
        }
      `}</style>
    </section>
  );
}
