import type { NextConfig } from "next";

const config: NextConfig = {
  outputFileTracingExcludes: { "/*": [".workspace-data/**", "test-results/**"] },
  serverExternalPackages: ["pg", "@electric-sql/pglite"],
  poweredByHeader: false,
  devIndicators: false,
  async redirects() {
    return [
      { source: "/sample-report", destination: "/#how-it-works", permanent: true },
      { source: "/how-it-works", destination: "/#how-it-works", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};
export default config;
