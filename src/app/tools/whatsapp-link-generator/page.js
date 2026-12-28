import React from "react";
import Script from "next/script";
import WhatsAppLinkTool from "../../../components/tools/WhatsAppLinkTool";
import ToolPageShell from "../../../components/tools/ToolPageShell";

export const metadata = {
  title: "WhatsApp Link Generator, Free wa.me Link Aur QR | Luma Softs",
  description:
    "Free WhatsApp link generator. Number aur pehla message likhein, wa.me link ban jayega, copy karein aur usi link ka QR code bhi download karein. Instagram bio aur shop ke liye best.",
  alternates: { canonical: "/tools/whatsapp-link-generator" },
  openGraph: {
    title: "WhatsApp Link Generator, Free wa.me Link Aur QR | Luma Softs",
    description:
      "Ek click me customer ko seedha apne WhatsApp par laayein. Free link aur QR code, koi sign up nahi.",
    url: "https://lumasofts.com/tools/whatsapp-link-generator",
  },
};

const FAQS = [
  {
    q: "WhatsApp link kya hota hai?",
    a: "Ye ek khaas link hota hai jis par click karte hi customer ke phone me aap ke number ke saath WhatsApp chat khul jati hai. Number save karne ki zaroorat nahi parti, is liye order ke chance barh jate hain.",
  },
  {
    q: "Number kis tarah likhun?",
    a: "Pakistan ka number aam tareeqe se 03 se shuru karke likhein, hum khud aage 92 laga denge. Agar number kisi aur mulk ka hai to country code ke saath likhein, masalan UK ke liye 44 se shuru karein.",
  },
  {
    q: "Pehla message pehle se likha hua kyun rakhein?",
    a: "Jab customer link kholta hai to message pehle se likha hota hai, use sirf send dabana hota hai. Is se baat shuru karna asan ho jata hai aur aap ko foran pata chal jata hai ke customer kis cheez ke liye aaya hai.",
  },
  {
    q: "Ye link kahan lagaoon?",
    a: "Instagram bio me, Facebook page par, Google Business Profile me, apni website ke button par aur shop ke counter par QR ki surat me. Jahan customer dekhe, wahan se ek click me aap tak pohonch jaye.",
  },
];

export default function WhatsAppLinkGeneratorPage() {
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "WhatsApp Link Generator",
      url: "https://lumasofts.com/tools/whatsapp-link-generator",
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
      <Script id="whatsapp-tool-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(schema)}
      </Script>
      <ToolPageShell
        toolName="WhatsApp link generator"
        title="WhatsApp Link Generator"
        intro="Apna WhatsApp number aur pehla message likhein, aap ka wa.me link foran ban jayega. Link copy karke Instagram bio, Facebook page ya website par lagayein, aur usi link ka QR code download karke shop ke counter par bhi laga sakte hain. Bilkul free hai, sign up bhi nahi hai."
        steps={[
          "Apna WhatsApp number likhein. Pakistan ka number 03 se shuru karein, 92 hum khud laga denge.",
          "Pehla message likhein jo customer ko pehle se likha hua milega.",
          "Link copy karein aur jahan chaahein lagayein, bio, page ya website par.",
          "QR code download karke shop, counter ya packing par print kar lein.",
          "Link test wala button daba kar check kar lein ke chat sahi number par khul rahi hai.",
        ]}
        faqs={FAQS}
        otherTool={{ href: "/tools/qr-code-generator", label: "Free QR Code Generator With Logo" }}
      >
        <WhatsAppLinkTool />
      </ToolPageShell>
    </>
  );
}
