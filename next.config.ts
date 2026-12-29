import type { NextConfig } from "next";
import { withSerwist } from "@serwist/turbopack";

const cspHeader = `
  default-src 'self';
  script-src 'self' 'unsafe-inline' https://*.clarity.ms;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https://*.clarity.ms;
  font-src 'self';
  connect-src 'self' https://*.clarity.ms;
  object-src 'none';
  base-uri 'self';
  form-action 'self' https://checkout.paystack.com;
  frame-ancestors 'none';
  upgrade-insecure-requests;
`
  .replace(/\s{2,}/g, " ")
  .trim();

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        // Only the production vercel.app address; preview deployments keep their own hosts.
        source: "/:path*",
        has: [{ type: "host", value: "nxthxnael-profile.vercel.app" }],
        destination: "https://nxthxnael.dev/:path*",
        permanent: true,
      },
      // Projects that were renamed or taken off the site.
      {
        source: "/work/ui-agent-chrome-extension",
        destination: "/work/component-remix-engine",
        permanent: true,
      },
      {
        source: "/work/:slug(mobile-learning-platform|notely-mui|blogit-platform)",
        destination: "/work",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: cspHeader },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        // Paystack asks for this type when it verifies the domain for Apple Pay.
        source: "/.well-known/apple-developer-merchantid-domain-association",
        headers: [{ key: "Content-Type", value: "application/text" }],
      },
    ];
  },
};

export default withSerwist(nextConfig);
