import { ALL_SERVICES } from "../data/services";
import { ALL_PORTFOLIO } from "../data/portfolio";
import { STATIC_BLOGS } from "../data/blogs";
import { query } from "../lib/db";

// Last-modified dates must reflect real content changes. Using `new Date()`
// on every request told search engines every URL changed daily, which
// wastes crawl budget and hides genuinely new content.
export default async function sitemap() {
  const baseUrl = "https://lumasofts.com";

  // Fallback: the newest static blog date. Static content in this repo
  // (services, portfolio, static routes) has no per-item date, so it
  // shares the date of the newest known content update.
  const staticBlogDates = STATIC_BLOGS.map((b) => new Date(b.date)).filter(
    (d) => !Number.isNaN(d.getTime())
  );
  const fallbackDate =
    staticBlogDates.length > 0
      ? new Date(Math.max(...staticBlogDates.map((d) => d.getTime())))
      : new Date("2026-12-02");

  const toValidDate = (value, fallback) => {
    const d = value ? new Date(value) : null;
    return d && !Number.isNaN(d.getTime()) ? d : fallback;
  };

  const blogSlugs = new Map();
  STATIC_BLOGS.forEach((b) => {
    if (b && b.slug) blogSlugs.set(b.slug.trim(), toValidDate(b.date, fallbackDate));
  });
  const portfolioSlugs = new Map();
  ALL_PORTFOLIO.forEach((p) => {
    if (p && p.slug) portfolioSlugs.set(p.slug.trim(), fallbackDate);
  });

  try {
    const dbBlogs = await query(
      "SELECT slug, created_at FROM blogs ORDER BY created_at DESC"
    );
    if (Array.isArray(dbBlogs)) {
      dbBlogs.forEach((b) => {
        if (b && b.slug) {
          blogSlugs.set(
            b.slug.trim(),
            toValidDate(b.created_at, blogSlugs.get(b.slug.trim()) || fallbackDate)
          );
        }
      });
    }
  } catch (error) {
    console.warn("Sitemap blogs DB fallback:", error.message);
  }

  try {
    const dbPortfolio = await query(
      "SELECT slug, created_at FROM portfolio ORDER BY created_at DESC"
    );
    if (Array.isArray(dbPortfolio)) {
      dbPortfolio.forEach((p) => {
        if (p && p.slug) {
          portfolioSlugs.set(
            p.slug.trim(),
            toValidDate(p.created_at, portfolioSlugs.get(p.slug.trim()) || fallbackDate)
          );
        }
      });
    }
  } catch (error) {
    console.warn("Sitemap portfolio DB fallback:", error.message);
  }

  const staticRoutes = [
    { path: "", priority: 1.0, freq: "daily" },
    { path: "/services", priority: 0.95, freq: "weekly" },
    { path: "/portfolio", priority: 0.95, freq: "weekly" },
    { path: "/estimator", priority: 0.9, freq: "weekly" },
    { path: "/tools/qr-code-generator", priority: 0.9, freq: "monthly" },
    { path: "/tools/whatsapp-link-generator", priority: 0.9, freq: "monthly" },
    { path: "/blogs", priority: 0.9, freq: "daily" },
    { path: "/contact", priority: 0.9, freq: "monthly" },
    { path: "/about", priority: 0.8, freq: "monthly" },
    { path: "/faq", priority: 0.8, freq: "monthly" },
    { path: "/llms.txt", priority: 0.7, freq: "weekly" },
    { path: "/privacy", priority: 0.4, freq: "yearly" },
    { path: "/terms", priority: 0.4, freq: "yearly" },
  ].map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: fallbackDate,
    changeFrequency: route.freq,
    priority: route.priority,
  }));

  const serviceRoutes = ALL_SERVICES.map((service) => ({
    url: `${baseUrl}/services/${encodeURIComponent(service.slug)}`,
    lastModified: fallbackDate,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogRoutes = Array.from(blogSlugs.entries()).map(([slug, lastModified]) => ({
    url: `${baseUrl}/blogs/${encodeURIComponent(slug)}`,
    lastModified,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const portfolioRoutes = Array.from(portfolioSlugs.entries()).map(
    ([slug, lastModified]) => ({
      url: `${baseUrl}/portfolio/${encodeURIComponent(slug)}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    })
  );

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...portfolioRoutes];
}
