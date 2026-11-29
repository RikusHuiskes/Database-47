import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    const destination = "https://www.lenourrissat.com/table-dhote/en/";
    return ["/c/table-d-hote", "/c/home", "/en"].map((source) => ({
      source,
      destination,
      permanent: true,
    }));
  },
  // PDF.js resolves its worker relative to its package at runtime. Keep the
  // package external and explicitly trace the worker into each API function.
  serverExternalPackages: ["pdfjs-dist"],
  outputFileTracingIncludes: {
    "/api/**": ["./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs"],
  },
};

export default nextConfig;
