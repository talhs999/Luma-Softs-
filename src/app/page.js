import React from "react";
import HomeClient from "./HomeClient";

export const metadata = {
  title: "Web Development Company in Pakistan | Websites, Stores & AI SEO | Luma Softs",
  description: "Luma Softs is a website development company in Karachi, Pakistan. We build fast Next.js and WordPress websites, Shopify & WooCommerce stores, custom stock management ERP software and AI SEO for businesses in Pakistan, the UK, US and Australia. WordPress websites from Rs 15,000.",
  keywords: [
    "web development company in pakistan",
    "website development company in Karachi",
    "website development services Pakistan",
    "custom website development",
    "ecommerce website development Karachi",
    "affordable website development Pakistan",
    "stock management software Pakistan",
    "hire web developer from pakistan",
    "Luma Softs",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Web Development Company in Pakistan | Luma Softs Karachi",
    description: "Custom websites, eCommerce stores, stock ERP software, AI chatbots & SEO systems delivered across Pakistan, UK, Europe, UAE & US.",
    url: "https://lumasofts.com",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
