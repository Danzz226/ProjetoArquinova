"use client";
import { WHATSAPP_URL, INSTAGRAM_URL } from "../lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer"
      style={{ background: "#080808", borderTop: "1px solid rgba(200,169,107,0.1)" }}
    >
      {/* Main footer content */}
      <div
        style={{
          maxWidth: 1300,
          margin: "0 auto",
          padding: "80px 40px 60px",
          display: "grid",
          gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
          gap: 60,
        }}
        className="footer-grid"
      >
        {/* Brand col */}
        <div>
          <div style={{ marginBottom: 28 }}>
            <span style={{ fontFamily: "var(--font-montserrat)", fontWeight: 800, fontSize: "1.2rem", letterSpacing: "0.2em", textTransform: "uppercase" }}>
              <span className="gold-text">ARQINOVA</span>
              <span style={{ color: "#F5F5F5", opacity: 0.5, fontWeight: 300 }}> AI</span>
            </span>
          </div>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.45)", lineHeight: 1.9, maxWidth: 280, marginBottom: 32 }}>
            Arquitetura e interiores de alto padrão, unindo inovação tecnológica à sofisticação estética em cada projeto.
          </p>
          {/* Social icons */}
          <div style={{ display: "flex", gap: 16 }}>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: 44, height: 44, border: "1px solid rgba(200,169,107,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#C8A96B", textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#C8A96B"; (e.currentTarget as HTMLElement).style.background = "rgba(200,169,107,0.08)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,169,107,0.2)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              aria-label="Instagram"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{ width: 44, height: 44, border: "1px solid rgba(200,169,107,0.2)", display: "flex", alignItems: "center", justifyContent: "center", color: "#C8A96B", textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "#C8A96B"; (e.currentTarget as HTMLElement).style.background = "rgba(200,169,107,0.08)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(200,169,107,0.2)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              aria-label="WhatsApp"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
            </a>
          </div>
        </div>

        {/* Navigation col */}
        <div>
          <h4 style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#C8A96B", marginBottom: 28 }}>Navegação</h4>
          {["Sobre", "Diferenciais", "Portfólio", "Processo", "Contato"].map((l) => (
            <div key={l} style={{ marginBottom: 14 }}>
              <a href={`#${l.toLowerCase()}`} style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#C8A96B"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,245,245,0.5)"}
              >{l}</a>
            </div>
          ))}
        </div>

        {/* Services col */}
        <div>
          <h4 style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#C8A96B", marginBottom: 28 }}>Serviços</h4>
          {["Arquitetura Residencial", "Design de Interiores", "Projetos Comerciais", "Consultoria", "Reforma & Renovação"].map((s) => (
            <div key={s} style={{ marginBottom: 14 }}>
              <span style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.5)" }}>{s}</span>
            </div>
          ))}
        </div>

        {/* Contact col */}
        <div>
          <h4 style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.25em", textTransform: "uppercase", color: "#C8A96B", marginBottom: 28 }}>Contato</h4>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.6)", marginBottom: 6 }}>Localização</p>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.5)", lineHeight: 1.6 }}>São Paulo, SP — Brasil</p>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.6)", marginBottom: 6 }}>WhatsApp</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#C8A96B"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,245,245,0.5)"}
              >+55 (11) 9 9999-9999</a>
            </div>
            <div>
              <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.72rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(200,169,107,0.6)", marginBottom: 6 }}>Instagram</p>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" style={{ fontFamily: "var(--font-inter)", fontSize: "0.875rem", fontWeight: 300, color: "rgba(245,245,245,0.5)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#C8A96B"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,245,245,0.5)"}
              >@arqinova.ai</a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: "1px solid rgba(200,169,107,0.08)" }}>
        <div style={{ maxWidth: 1300, margin: "0 auto", padding: "24px 40px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
          <p style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", fontWeight: 300, color: "rgba(245,245,245,0.3)" }}>
            © {year} Arqinova AI. Todos os direitos reservados.
          </p>
          <div style={{ display: "flex", gap: 32 }}>
            {["Política de Privacidade", "Termos de Uso", "LGPD"].map((link) => (
              <a key={link} href="#privacidade" style={{ fontFamily: "var(--font-inter)", fontSize: "0.75rem", fontWeight: 300, color: "rgba(245,245,245,0.3)", textDecoration: "none", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target as HTMLElement).style.color = "#C8A96B"}
                onMouseLeave={(e) => (e.target as HTMLElement).style.color = "rgba(245,245,245,0.3)"}
              >{link}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; }
        }
        @media (max-width: 600px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
