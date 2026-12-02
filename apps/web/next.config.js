import process from "node:process";

const backendUrl = process.env.BACKEND_URL;

if (!backendUrl) {
  throw new Error("BACKEND_URL is not defined");
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // The browser tests (e2e/) start their own server in a separate directory,
  // so they can run while `pnpm dev` is up.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  reactCompiler: true,
  transpilePackages: ["@repo/ui"],
  images: {
    // Gift images come from whatever shop the owner links, so any https host
    // is allowed (see docs/adr/0004-gift-thumbnails-any-https-host.md).
    remotePatterns: [{ protocol: "https", hostname: "**" }],
    maximumRedirects: 1,
    qualities: [75],
  },
  async rewrites() {
    return [
      // better-auth lives in the backend, but is served from the web origin so
      // the session cookie belongs to that domain.
      {
        source: "/api/auth/:path*",
        destination: `${backendUrl}/api/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;
