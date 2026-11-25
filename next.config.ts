import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.toaltech.com" }],
        destination: "https://toaltech.com/:path*",
        permanent: true,
      },
    ];
  },
  async headers() {
    // Dosya adları sürümlenmediği için "immutable" yerine 30 gün: dosya aynı adla değişirse en geç 30 günde yenilenir
    const media = [{ key: "Cache-Control", value: "public, max-age=2592000" }];
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/videos/:path*", headers: media },
      { source: "/ornek-profiller/:path*", headers: media },
      { source: "/marka/:path*", headers: media },
      { source: "/referanslar/:path+", headers: media },
    ];
  },
};

export default nextConfig;
