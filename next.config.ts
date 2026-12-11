import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Envoi d'images depuis le backoffice (5 Mo maximum par image).
    serverActions: { bodySizeLimit: "6mb" },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // Images envoyées depuis le backoffice (stockage Supabase « site-media »).
    remotePatterns: [new URL("https://lxarjhbydibmwzdslbbo.supabase.co/storage/v1/object/public/site-media/**")],
  },
  // L'ancienne activité GOBLAIRE DIGITAL est remplacée par GOBLAIRE TRADING (statuts, article 2).
  async redirects() {
    return [{ source: "/activites/digital", destination: "/activites/trading", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
