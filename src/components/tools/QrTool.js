"use client";
import React, { useEffect, useRef, useState } from "react";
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

async function drawQr(canvas, text, color, bg, size, logoImg) {
  await QRCode.toCanvas(canvas, text || " ", {
    width: size,
    margin: 2,
    errorCorrectionLevel: "H",
    color: { dark: color, light: bg },
  });
  if (logoImg) {
    const ctx = canvas.getContext("2d");
    const box = size * 0.24;
    const x = (size - box) / 2;
    const y = (size - box) / 2;
    ctx.fillStyle = bg;
    const r = box * 0.16;
    ctx.beginPath();
    ctx.roundRect(x - 6, y - 6, box + 12, box + 12, r);
    ctx.fill();
    ctx.drawImage(logoImg, x, y, box, box);
  }
}

export default function QrTool() {
  const [text, setText] = useState("https://lumasofts.com");
  const [color, setColor] = useState("#0a1a12");
  const [bg, setBg] = useState("#ffffff");
  const [size, setSize] = useState(1024);
  const [logoImg, setLogoImg] = useState(null);
  const [logoName, setLogoName] = useState("");
  const canvasRef = useRef(null);

  useEffect(() => {
    if (canvasRef.current) {
      drawQr(canvasRef.current, text.trim() || "https://lumasofts.com", color, bg, 320, logoImg).catch(() => {});
    }
  }, [text, color, bg, logoImg]);

  const onLogo = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const img = new Image();
    img.onload = () => {
      setLogoImg(img);
      setLogoName(file.name);
    };
    img.src = URL.createObjectURL(file);
  };

  const download = async () => {
    const canvas = document.createElement("canvas");
    await drawQr(canvas, text.trim() || "https://lumasofts.com", color, bg, Number(size), logoImg);
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = "luma-softs-qr-code.png";
    a.click();
  };

  return (
    <div className="glass" style={{ padding: "2rem", borderRadius: 16, display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}>
      <div style={{ display: "grid", gap: "1.2rem", alignContent: "start" }}>
        <div>
          <label style={labelStyle} htmlFor="qr-text">Link ya text likhein</label>
          <input id="qr-text" style={inputStyle} value={text} onChange={(e) => setText(e.target.value)} placeholder="https://yourwebsite.com" />
        </div>
        <div>
          <label style={labelStyle} htmlFor="qr-logo">Apna logo lagayein, optional</label>
          <input id="qr-logo" type="file" accept="image/*" onChange={onLogo} style={{ color: "inherit" }} />
          {logoName ? (
            <p style={{ marginTop: "0.4rem", fontSize: "0.9rem", opacity: 0.8 }}>
              {logoName}{" "}
              <button type="button" onClick={() => { setLogoImg(null); setLogoName(""); }} style={{ color: "var(--primary)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                Logo hatayein
              </button>
            </p>
          ) : null}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <label style={labelStyle} htmlFor="qr-color">QR ka rang</label>
            <input id="qr-color" type="color" value={color} onChange={(e) => setColor(e.target.value)} style={{ width: "100%", height: 44, border: "1px solid var(--border)", borderRadius: 10, background: "transparent", cursor: "pointer" }} />
          </div>
          <div>
            <label style={labelStyle} htmlFor="qr-bg">Background</label>
            <input id="qr-bg" type="color" value={bg} onChange={(e) => setBg(e.target.value)} style={{ width: "100%", height: 44, border: "1px solid var(--border)", borderRadius: 10, background: "transparent", cursor: "pointer" }} />
          </div>
        </div>
        <div>
          <label style={labelStyle} htmlFor="qr-size">Download size</label>
          <select id="qr-size" style={inputStyle} value={size} onChange={(e) => setSize(e.target.value)}>
            <option value={512}>512 x 512, social media ke liye</option>
            <option value={1024}>1024 x 1024, print ke liye best</option>
            <option value={2048}>2048 x 2048, bara banner</option>
          </select>
        </div>
        <button type="button" onClick={download} style={{ padding: "0.95rem 1.4rem", borderRadius: 12, border: "none", background: "var(--primary)", color: "#06130b", fontWeight: 700, fontSize: "1rem", cursor: "pointer" }}>
          PNG download karein, bilkul free
        </button>
        <p style={{ fontSize: "0.9rem", opacity: 0.75, margin: 0 }}>
          QR aap ke browser me hi banta hai. Aap ka link aur logo kahin upload nahi hota.
        </p>
      </div>
      <div style={{ display: "grid", justifyItems: "center", alignContent: "start", gap: "1rem" }}>
        <canvas ref={canvasRef} width={320} height={320} style={{ width: 320, maxWidth: "100%", height: "auto", borderRadius: 12, border: "1px solid var(--border)" }} />
        <p style={{ margin: 0, fontSize: "0.95rem", opacity: 0.8 }}>Phone camera se scan karke check kar lein.</p>
      </div>
    </div>
  );
}
