"use client";
import React, { useEffect, useMemo, useRef, useState } from "react";
import QRCode from "qrcode";

const inputStyle = {
  width: "100%",
  padding: "0.8rem 1rem",
  borderRadius: 10,
  border: "1px solid var(--border)",
  background: "rgba(255,255,255,0.03)",
  color: "inherit",
  fontSize: "1rem",
};
const labelStyle = { display: "block", fontWeight: 600, marginBottom: "0.45rem", fontSize: "0.95rem" };

function normalizeNumber(raw) {
  let digits = (raw || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0")) digits = "92" + digits.slice(1);
  return digits;
}

export default function WhatsAppLinkTool() {
  const [number, setNumber] = useState("0313 666 1921");
  const [message, setMessage] = useState("Assalamualaikum, mujhe website ke baare me maloomat chahiye.");
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);

  const digits = normalizeNumber(number);
  const link = useMemo(() => {
    if (!digits) return "";
    const base = `https://wa.me/${digits}`;
    return message.trim() ? `${base}?text=${encodeURIComponent(message.trim())}` : base;
  }, [digits, message]);

  useEffect(() => {
    if (canvasRef.current && link) {
      QRCode.toCanvas(canvasRef.current, link, {
        width: 280,
        margin: 2,
        errorCorrectionLevel: "M",
        color: { dark: "#0a1a12", light: "#ffffff" },
      }).catch(() => {});
    }
  }, [link]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const downloadQr = async () => {
    const canvas = document.createElement("canvas");
    await QRCode.toCanvas(canvas, link, {
      width: 1024,
      margin: 2,
      errorCorrectionLevel: "M",
      color: { dark: "#0a1a12", light: "#ffffff" },
    });
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "whatsapp-qr-code.png";
    a.click();
  };

  return (
    <div className="glass" style={{ padding: "2rem", borderRadius: 16, display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
      <div style={{ display: "grid", gap: "1.2rem", alignContent: "start" }}>
        <div>
          <label style={labelStyle} htmlFor="wa-number">WhatsApp number</label>
          <input id="wa-number" style={inputStyle} value={number} onChange={(e) => setNumber(e.target.value)} placeholder="0313 666 1921 ya +92 313 666 1921" inputMode="tel" />
          <p style={{ margin: "0.4rem 0 0", fontSize: "0.88rem", opacity: 0.75 }}>
            Pakistan ka number 03 se shuru karke likhein, hum khud 92 laga denge. Dusre mulk ke liye country code ke saath likhein.
          </p>
        </div>
        <div>
          <label style={labelStyle} htmlFor="wa-message">Pehla message, optional</label>
          <textarea id="wa-message" style={{ ...inputStyle, minHeight: 90, resize: "vertical" }} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Assalamualaikum, mujhe price maloom karni hai." />
        </div>
        <div>
          <label style={labelStyle} htmlFor="wa-link">Aap ka WhatsApp link</label>
          <input id="wa-link" style={inputStyle} value={link} readOnly />
        </div>
        <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
          <button type="button" onClick={copy} style={{ padding: "0.9rem 1.3rem", borderRadius: 12, border: "none", background: "var(--primary)", color: "#06130b", fontWeight: 700, cursor: "pointer" }}>
            {copied ? "Copy ho gaya" : "Link copy karein"}
          </button>
          <a href={link} target="_blank" rel="noopener noreferrer" style={{ padding: "0.9rem 1.3rem", borderRadius: 12, border: "1px solid var(--border)", fontWeight: 700, textDecoration: "none", color: "inherit" }}>
            Link test karein
          </a>
        </div>
        <p style={{ fontSize: "0.9rem", opacity: 0.75, margin: 0 }}>
          Ye link Instagram bio, Facebook page, Google profile aur apni website par lagayein. Customer ek click me seedha aap ke WhatsApp par aa jayega.
        </p>
      </div>
      <div style={{ display: "grid", justifyItems: "center", alignContent: "start", gap: "1rem" }}>
        <canvas ref={canvasRef} width={280} height={280} style={{ width: 280, maxWidth: "100%", height: "auto", borderRadius: 12, border: "1px solid var(--border)" }} />
        <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.8, textAlign: "center" }}>
          Isi link ka QR code. Shop, counter ya packing par lagayein.
        </p>
        <button type="button" onClick={downloadQr} style={{ padding: "0.85rem 1.3rem", borderRadius: 12, border: "1px solid var(--border)", background: "transparent", color: "inherit", fontWeight: 700, cursor: "pointer" }}>
          QR PNG download karein
        </button>
      </div>
    </div>
  );
}
