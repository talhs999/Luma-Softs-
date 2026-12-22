import React from "react";
import { query } from "../../lib/db";
import { ALL_PORTFOLIO } from "../../data/portfolio";
import PortfolioClient from "./PortfolioClient";

// Revalidate hourly instead of on every visit (see revalidate below)
export const revalidate = 3600;

export const metadata = {
  title: "Our Work | Website Design for UK, Pakistan & Global Businesses | Luma Softs",
  description: "Case studies from Luma Softs, a website design agency for UK and Pakistan small businesses: online stores, restaurant ordering websites, dealer systems and custom software, with real project details.",
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Featured Portfolio & Client Case Studies | Luma Softs",
    description: "Verified results across eCommerce, SaaS, AI automation, and corporate platforms.",
    url: "https://lumasofts.com/portfolio",
  },
};

export default async function PortfolioPage() {
  let portfolio = [];
  try {
    const res = await query('SELECT * FROM portfolio ORDER BY created_at DESC');
    if (res && res.length > 0) {
      portfolio = res;
    }
  } catch (error) {
    console.warn("Database offline or query error, using static portfolio fallback:", error.message);
  }

  if (portfolio.length === 0) {
    portfolio = ALL_PORTFOLIO.map((item, index) => ({
      id: index + 1,
      slug: item.slug,
      title: item.title,
      category: item.category,
      featured_image: item.featuredImage,
      client: item.client,
      duration: item.duration,
      technologies: item.technologies,
      description: item.description,
      challenge: item.challenge,
      solution: item.solution,
      results: item.results,
      testimonial: item.testimonial,
      live_url: item.liveUrl,
      show_on_home: item.show_on_home ? 1 : 0
    }));
  }

  return <PortfolioClient initialPortfolio={portfolio} />;
}
