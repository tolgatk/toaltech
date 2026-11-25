import { ogImage, ogSize } from "@/lib/og";
import { getPost } from "@/lib/posts";
export const alt = "ToalTech Blog";
export const size = ogSize;
export const contentType = "image/png";
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getPost(slug);
  return ogImage("Rehber", p?.h1 ?? "ToalTech Blog", "toaltech.com/blog");
}
