import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV !== "production";

// Allow only what the app needs: Pyodide (jsDelivr, runs WebAssembly), Razorpay
// Checkout, and Google Fonts. 'unsafe-inline' scripts are needed for Next's
// inline bootstrapping without nonces; 'unsafe-eval' only in dev for HMR.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' ${isDev ? "'unsafe-eval' " : ""}https://cdn.jsdelivr.net https://checkout.razorpay.com`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  `connect-src 'self' https://cdn.jsdelivr.net https://api.razorpay.com https://lumberjack.razorpay.com${isDev ? " ws:" : ""}`,
  "frame-src https://api.razorpay.com https://checkout.razorpay.com",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
].join("; ");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The certificate PDF route reads the logo, fonts and signatures from disk; ship them with the function.
  outputFileTracingIncludes: {
    "/api/certificates/[code]/pdf": ["./public/brand/logo-mark.png", "./assets/certificate/**/*"],
    "/certificates/[code]": ["./assets/certificate/signatures/*"],
  },
  async rewrites() {
    return [{ source: "/.well-known/assetlinks.json", destination: "/api/assetlinks" }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: csp },
          ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
        ],
      },
    ];
  },
};

export default nextConfig;
