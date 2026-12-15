import React from "react";
import HomeClient from "./HomeClient";

export const metadata = {
  title: "Website Development Company in Karachi & Pakistan | Custom Websites & Software — Luma Softs",
  description: "Top-rated website development company in Karachi, Pakistan. Luma Softs engineers fast Next.js website development, WordPress & Shopify eCommerce stores, custom stock management ERP software, and #1 Google & AI SEO (GEO).",
  keywords: [
    "website development",
    "website development company",
    "website development in Karachi",
    "website development services Pakistan",
    "custom website development",
    "ecommerce website development Karachi",
    "affordable website development Pakistan",
    "stock management software Pakistan",
    "Luma Softs",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Website Development Company in Karachi & Pakistan | Luma Softs",
    description: "Custom website development, 4-day WordPress & Shopify stores, stock management ERP systems, mobile apps & AI SEO.",
    url: "https://lumasofts.com",
    type: "website",
  },
};

export default function HomePage() {
  return <HomeClient />;
}
