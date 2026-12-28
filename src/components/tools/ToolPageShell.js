import React from "react";
import Link from "next/link";

export default function ToolPageShell({ title, intro, children, steps, faqs, otherTool }) {
  return (
    <main>
      <div className="section-container" style={{ maxWidth: 980, paddingTop: "3.5rem", paddingBottom: "4rem" }}>
        <h1 className="section-title" style={{ textAlign: "left" }}>{title}</h1>
        <p className="section-subtitle" style={{ margin: "1rem 0 2.5rem", textAlign: "left" }}>{intro}</p>

        {children}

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
            href="https://wa.me/923136661921?text=Assalamualaikum%2C%20mujhe%20website%20ke%20baare%20me%20maloomat%20chahiye."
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
