import type { NextConfig } from "next";

const repoName = process.env.GITHUB_REPOSITORY?.split("/")?.[1] ?? "";
const basePath = process.env.BASE_PATH || process.env.NEXT_PUBLIC_BASE_PATH || (repoName ? `/${repoName}` : "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
