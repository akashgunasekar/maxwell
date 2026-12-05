import { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { SITE_CONFIG } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.domain;

  const staticPages = [
    "/",
    "/about",
    "/products",
    "/products/bulk-cooking",
    "/why-induction",
    "/industries",
    "/services",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
  }));

  const productPages = PRODUCTS.map((product) => ({
    url: `${baseUrl}/products/${product.slug}`,
  }));

  return [...staticPages, ...productPages];
}
