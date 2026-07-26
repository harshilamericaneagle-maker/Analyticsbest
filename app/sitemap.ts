import { MetadataRoute } from "next";
import { initialArticles } from "@/data/insights";

const baseUrl = "https://bestfinancialtechnologies.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/contact",
    "/our-story",
    "/press",
    "/products",
    "/products/complete-point-of-sale-systems",
    "/products/custom-card-programs",
    "/products/custom-donation-platform",
    "/products/dubhub-ewallet",
    "/solutions",
    "/solutions/ach-payments",
    "/solutions/bill-printing-mailing",
    "/solutions/card-issuing",
    "/solutions/card-processing",
    "/solutions/embedded-payments",
    "/solutions/hosted-payment-pages",
    "/solutions/payment-facilitation",
    "/solutions/text-to-pay",
    "/industries",
    "/industries/fintechs",
    "/industries/government",
    "/industries/healthcare",
    "/industries/nonprofits",
    "/industries/retail-businesses",
    "/industries/saas-platforms",
    "/resources",
    "/resources/blog",
    "/who-we-are/insights",
    "/who-we-are/leadership-team",
    "/who-we-are/timeline"
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1.0 : route.startsWith("/products") || route.startsWith("/solutions") ? 0.8 : 0.6
  }));

  const insightEntries: MetadataRoute.Sitemap = initialArticles.map((article) => ({
    url: `${baseUrl}/who-we-are/insights/${article.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7
  }));

  return [...staticEntries, ...insightEntries];
}
