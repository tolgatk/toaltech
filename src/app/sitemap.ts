import type { MetadataRoute } from "next";
import { localServices, hasDistrictPage } from "@/lib/localServices";
import { places } from "@/lib/districts";
import { posts } from "@/lib/posts";
import { abs, CONTENT_UPDATED } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(CONTENT_UPDATED);
  const statics = ["/", "/hizmetlerimiz", "/paketlerimiz", "/hakkimizda", "/referanslar", "/iletisim", "/blog", "/kartvizit"].map((p) => ({ url: abs(p), lastModified }));
  const hubs = localServices.map((s) => ({ url: abs(`/${s.slug}`), lastModified }));
  const locals = localServices.flatMap((s) => places.filter((d) => hasDistrictPage(s, d.slug)).map((d) => ({ url: abs(`/${s.slug}/${d.slug}`), lastModified })));
  const blog = posts.map((p) => ({ url: abs(`/blog/${p.slug}`), lastModified: new Date(p.updated ?? p.date) }));
  return [...statics, ...hubs, ...blog, ...locals];
}
