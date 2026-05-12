"use client";
import { useState, useEffect } from "react";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("arqinova_cookie_consent");
    if (!consent) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem("arqinova_cookie_consent", "accepted");
    setVisible(false);
  };

  const reject = () => {
    localStorage.setItem("arqinova_cookie_consent", "rejected");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        width: "min(760px, calc(100vw - 32px))",
        background: "rgba(18,18,18,0.97)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(200,169,107,0.2)",
        padding: "28px 32px",
        display: "flex",
        gap: 24,
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        boxShadow: "0 20px 80px rgba(0,0,0,0.6)",
        animation: "slideUp 0.5s cubic-bezier(0.16,1,0.3,1) forwards",
      }}
    >
      <div style={{ flex: 1, minWidth: 280 }}>
        <p style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.7rem", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C8A96B", marginBottom: 8 }}>
          🍪 Política de Cookies — LGPD
        </p>
        <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.82rem", fontWeight: 300, color: "rgba(245,245,245,0.6)", lineHeight: 1.7 }}>
          Utilizamos cookies essenciais para melhorar sua experiência. Seus dados são protegidos conforme a{" "}
          <strong style={{ color: "rgba(200,169,107,0.8)" }}>Lei Geral de Proteção de Dados (LGPD)</strong>.
          Nenhuma informação é compartilhada com terceiros sem seu consentimento.
        </p>
      </div>
      <div style={{ display: "flex", gap: 12, flexShrink: 0 }}>
        <button
          onClick={reject}
          style={{
            background: "transparent",
            border: "1px solid rgba(245,245,245,0.15)",
            color: "rgba(245,245,245,0.5)",
            fontFamily: "var(--font-montserrat)",
            fontSize: "0.65rem",
            fontWeight: 600,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            padding: "12px 20px",
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
          onMouseEnter={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(245,245,245,0.3)"; (e.target as HTMLElement).style.color = "#F5F5F5"; }}
          onMouseLeave={(e) => { (e.target as HTMLElement).style.borderColor = "rgba(245,245,245,0.15)"; (e.target as HTMLElement).style.color = "rgba(245,245,245,0.5)"; }}
        >
          Rejeitar
        </button>
        <button
          onClick={accept}
          className="btn-gold"
          style={{ padding: "12px 24px", fontSize: "0.65rem" }}
        >
          Aceitar
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translate(-50%, 20px); }
          to   { opacity: 1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}
