import React from "react";
import Link from "next/link";


function AdBanner({ toolName, variant }) {
  const message = encodeURIComponent(
    `Assalamualaikum, mujhe website banwani hai. Main aap ke ${toolName} tool se aaya hun.`
  );
  const href = `https://wa.me/923136661921?text=${message}`;
  const top = variant === "top";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Luma Softs ad, WhatsApp par baat karein"
      style={{
        display: "block",
        textDecoration: "none",
        color: "#f4fff6",
        background: "linear-gradient(120deg, #07130c 0%, #0d2b18 55%, #14532d 100%)",
        border: "2px solid var(--primary)",
        borderRadius: 18,
        padding: top ? "2rem 1.8rem" : "1.8rem",
        margin: top ? "0 0 2.5rem" : "2.5rem 0 0",
        boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
      }}
    >
      <span style={{ display: "inline-block", fontSize: "0.72rem", letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.75, marginBottom: "0.7rem" }}>
        Ad · Luma Softs
      </span>
      <span style={{ display: "block", fontSize: top ? "clamp(1.7rem, 5vw, 2.5rem)" : "clamp(1.5rem, 4.5vw, 2.1rem)", fontWeight: 800, lineHeight: 1.2, marginBottom: "0.7rem" }}>
        {top ? "Website jo order laaye, sirf design nahi" : "Apni website bhi banwao, pehli consultation free"}
      </span>
      <span style={{ display: "block", lineHeight: 1.7, opacity: 0.92, maxWidth: 640, marginBottom: "1.3rem" }}>
        WordPress website Rs 15,000 se shuru. Complete basic 5 page site Rs 25,000 me, free hosting aur 1 saal ke free domain ke saath. Karachi se UK, US aur Australia tak businesses ke liye websites banate hain.
      </span>
      <span style={{ display: "inline-block", padding: "0.95rem 1.8rem", borderRadius: 12, background: "var(--primary)", color: "#06130b", fontWeight: 800 }}>
        WhatsApp pe baat karein
      </span>
    </a>
  );
}

export default function ToolPageShell({ title, intro, children, steps, faqs, otherTool, toolName = "free tool" }) {
  return (
    <main>
      <div className="section-container" style={{ maxWidth: 980, paddingTop: "3.5rem", paddingBottom: "4rem" }}>
        <h1 className="section-title" style={{ textAlign: "left", marginBottom: "1.5rem" }}>{title}</h1>

        <AdBanner toolName={toolName} variant="top" />

        <p className="section-subtitle" style={{ margin: "0 0 2.5rem", textAlign: "left" }}>{intro}</p>

        {children}

        <AdBanner toolName={toolName} variant="bottom" />

        <section style={{ marginTop: "3.5rem" }}>
          <h2 style={{ fontSize: "1.6rem", marginBottom: "1.2rem" }}>Kaise kaam karta hai</h2>
          <ol style={{ display: "grid", gap: "0.9rem", paddingLeft: "1.4rem", lineHeight: 1.7 }}>
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section style={{ marginTop: "3.5rem" }}>
          <h2 style={{ fontSize: "1.6rem", marginBottom: "1.2rem" }}>Aksar poochhe jaane wale sawal</h2>
          <div style={{ display: "grid", gap: "1rem" }}>
            {faqs.map((faq) => (
              <div key={faq.q} className="glass" style={{ padding: "1.4rem 1.6rem", borderRadius: 12 }}>
                <h3 style={{ margin: "0 0 0.5rem", fontSize: "1.05rem" }}>{faq.q}</h3>
                <p style={{ margin: 0, lineHeight: 1.7, opacity: 0.88 }}>{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass" style={{ marginTop: "3.5rem", padding: "2.5rem 2rem", textAlign: "center", borderRadius: 16 }}>
          <h2 style={{ margin: "0 0 0.8rem", fontSize: "1.7rem" }}>Website jo order laaye, sirf design nahi</h2>
          <p style={{ margin: "0 auto 1.6rem", maxWidth: 620, lineHeight: 1.7, opacity: 0.88 }}>
            QR aur WhatsApp link to shuruaat hai. Asal order tab aata hai jab customer ko aap ki apni website mile, jahan wo price dekhe aur seedha WhatsApp par baat kare. Karachi se UK, US aur Australia tak businesses ke liye websites banate hain.
          </p>
          <a
            href={`https://wa.me/923136661921?text=${encodeURIComponent(`Assalamualaikum, mujhe website banwani hai. Main aap ke ${toolName} tool se aaya hun.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-block", padding: "0.95rem 1.8rem", borderRadius: 12, background: "var(--primary)", color: "#06130b", fontWeight: 700, textDecoration: "none" }}
          >
            WhatsApp par baat karein, +92 313 666 1921
          </a>
          <p style={{ marginTop: "1.4rem", fontSize: "0.95rem" }}>
            Dusra free tool bhi dekhein: <Link href={otherTool.href} style={{ color: "var(--primary)", fontWeight: 600 }}>{otherTool.label}</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
