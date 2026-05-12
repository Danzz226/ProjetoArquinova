"use client";
import { WHATSAPP_URL } from "../lib/constants";

export default function CTAFinal() {
  return (
    <section
      id="contato"
      style={{
        background: "#0A0A0A",
        minHeight: "80vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "120px 40px",
      }}
    >
      {/* Background ambient glow */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, rgba(200,169,107,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Corner decorations */}
      <div style={{ position: "absolute", top: 60, left: 60, width: 80, height: 80, borderTop: "1px solid rgba(200,169,107,0.25)", borderLeft: "1px solid rgba(200,169,107,0.25)" }} />
      <div style={{ position: "absolute", top: 60, right: 60, width: 80, height: 80, borderTop: "1px solid rgba(200,169,107,0.25)", borderRight: "1px solid rgba(200,169,107,0.25)" }} />
      <div style={{ position: "absolute", bottom: 60, left: 60, width: 80, height: 80, borderBottom: "1px solid rgba(200,169,107,0.25)", borderLeft: "1px solid rgba(200,169,107,0.25)" }} />
      <div style={{ position: "absolute", bottom: 60, right: 60, width: 80, height: 80, borderBottom: "1px solid rgba(200,169,107,0.25)", borderRight: "1px solid rgba(200,169,107,0.25)" }} />

      {/* Horizontal lines */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(200,169,107,0.2),transparent)" }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 1, background: "linear-gradient(90deg,transparent,rgba(200,169,107,0.2),transparent)" }} />

      <div style={{ textAlign: "center", maxWidth: 800, position: "relative", zIndex: 2 }}>
        <p className="section-label reveal" style={{ marginBottom: 32, opacity: 0 }}>
          ✦ &nbsp; Vamos criar juntos &nbsp; ✦
        </p>

        <h2
          className="reveal reveal-delay-1"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(2.5rem, 6vw, 5rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: "0.01em",
            marginBottom: 32,
            opacity: 0,
          }}
        >
          Transforme seu projeto em um{" "}
          <span className="gold-shimmer">ambiente extraordinário.</span>
        </h2>

        <div className="gold-line reveal reveal-delay-2" style={{ width: 80, margin: "0 auto 32px", opacity: 0 }} />

        <p
          className="reveal reveal-delay-2"
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: "1.05rem",
            fontWeight: 300,
            color: "rgba(245,245,245,0.6)",
            lineHeight: 1.8,
            maxWidth: 560,
            margin: "0 auto 56px",
            opacity: 0,
          }}
        >
          Entre em contato e descubra como podemos transformar sua visão em uma obra de arte arquitetônica.
        </p>

        <div className="reveal reveal-delay-3" style={{ opacity: 0, display: "flex", gap: 20, justifyContent: "center", flexWrap: "wrap" }}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold"
            style={{ fontSize: "0.78rem", padding: "20px 52px" }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{ flexShrink: 0 }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
            </svg>
            Falar no WhatsApp
          </a>
          <a href="https://www.instagram.com/arqinova.ai" target="_blank" rel="noopener noreferrer" className="btn-outline">
            Ver no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
