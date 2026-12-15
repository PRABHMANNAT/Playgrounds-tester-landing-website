import type { NextConfig } from "next";

const techHost = [{ type: "host", value: "tech\\.tryplayground\\.net" }] as const;

const config: NextConfig = {
  outputFileTracingExcludes: {
    "/*": [".workspace-data/**", "test-results/**",
      // The embedded database is development-only; hosted requests use PostgreSQL.
      ...(process.env.VERCEL ? ["node_modules/@electric-sql/pglite", "node_modules/@electric-sql/pglite/**"] : []),
    ],
  },
  serverExternalPackages: ["pg", "@electric-sql/pglite"],
  poweredByHeader: false,
  devIndicators: false,
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", has: [...techHost], destination: "/tech-home" }],
    };
  },
  async redirects() {
    return [
      { source: "/tech-solutions", has: [...techHost], destination: "/", permanent: false },
      { source: "/tech-home", has: [...techHost], destination: "/", permanent: false },
      { source: "/tech-home", destination: "/tech-solutions", permanent: false },
      {
        // Serve the Software Solutions and Work pages, their assets, and the enquiry endpoint.
        source: "/:path((?!(?:tech-solutions|_next|brand|fonts|research)(?:/|$)|(?:projects|api/contact|opengraph-image|favicon\\.ico)$).+)",
        has: [...techHost],
        destination: "https://tryplayground.net/:path",
        permanent: false,
      },
      { source: "/login", destination: "/sign-in", permanent: false },
      { source: "/signup", destination: "/join", permanent: false },
      { source: "/sample-report", destination: "/#how-it-works", permanent: true },
      { source: "/how-it-works", destination: "/#how-it-works", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/tech-solutions/webstell/work/optimized/v1/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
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
