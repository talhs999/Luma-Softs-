import React from "react";
import Script from "next/script";
import QrTool from "../../../components/tools/QrTool";
import ToolPageShell from "../../../components/tools/ToolPageShell";

export const metadata = {
  title: "Free QR Code Generator With Logo | Luma Softs",
  description:
    "Free QR code generator with logo. Apna link likhein, logo lagayein, rang choose karein aur PNG download karein. No sign up, QR aap ke browser me hi banta hai.",
  alternates: { canonical: "/tools/qr-code-generator" },
  openGraph: {
    title: "Free QR Code Generator With Logo | Luma Softs",
    description:
      "Logo ke saath free QR code banayein aur PNG download karein. Shop, menu, packing aur social media ke liye.",
    url: "https://lumasofts.com/tools/qr-code-generator",
  },
};

const FAQS = [
  {
    q: "Kya ye QR code generator waqai free hai?",
    a: "Ji haan, bilkul free hai. Na sign up hai, na watermark, na download ki limit. Jitne QR chahiye banayein aur PNG download karein.",
  },
  {
    q: "QR code ke beech me apna logo kaise lagaoon?",
    a: "Logo wale option se apni logo image choose karein. Logo QR ke beech me lag jayega. Hum QR ko zyada mazboot setting par banate hain taake logo ke saath bhi scan asani se ho jaye.",
  },
  {
    q: "QR code kahan kahan use kar sakta hun?",
    a: "Shop ke counter par, restaurant menu par, product packing par, visiting card par aur Instagram ya Facebook posts par. Customer camera se scan karega aur seedha aap ke link par aa jayega.",
  },
  {
    q: "Kya mera link ya logo kahin save hota hai?",
    a: "Nahi. QR aap ke apne browser me banta hai. Aap ka link aur logo hamare server par upload hi nahi hota.",
  },
];

export default function QrCodeGeneratorPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Free QR Code Generator With Logo",
      url: "https://lumasofts.com/tools/qr-code-generator",
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "PKR" },
      provider: { "@type": "Organization", name: "Luma Softs", url: "https://lumasofts.com" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ];

  return (
    <>
      <Script id="qr-tool-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(schema)}
      </Script>
      <ToolPageShell
        toolName="QR code generator"
        title="Free QR Code Generator With Logo"
        intro="Apna website link, WhatsApp link ya koi bhi text likhein, beech me apna logo lagayein, rang apni brand ke hisaab se choose karein aur PNG download kar lein. Koi sign up nahi, koi watermark nahi. QR aap ke browser me hi banta hai, is liye foran tayyar ho jata hai."
        steps={[
          "Apna link ya text likhein, masalan apni website ya shop ka page.",
          "Chaahein to apna logo upload karein, wo QR ke beech me lag jayega.",
          "QR ka rang aur background apni brand ke hisaab se choose karein.",
          "Size choose karke PNG download karein. Print ke liye 1024 wala size best hai.",
          "Download se pehle phone camera se scan karke check kar lein ke link sahi khul raha hai.",
        ]}
        faqs={FAQS}
        otherTool={{ href: "/tools/whatsapp-link-generator", label: "WhatsApp Link Generator" }}
      >
        <QrTool />
      </ToolPageShell>
    </>
  );
}
