import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Retired legacy CMS routes. Keep visitors on the current Côte de Duras site.
        source: "/c/:path*",
        destination: "https://www.cotededuras.com/",
        permanent: true,
      },
      {
        // Retired legacy English entry point and its former subpages.
        source: "/en/:path*",
        destination: "https://www.cotededuras.com/",
        permanent: true,
      },
      {
        source: "/en",
        destination: "https://www.cotededuras.com/",
        permanent: true,
      },
    ];
  },
  // PDF.js resolves its worker relative to its package at runtime. Keep the
  // package external and explicitly trace the worker into each API function.
  serverExternalPackages: ["pdfjs-dist"],
  outputFileTracingIncludes: {
    "/api/**": ["./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs"],
  },
};

export default nextConfig;
