import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Temporary project-site path. Remove this prefix when connecting the custom domain.
  basePath: process.env.GITHUB_PAGES === "true" ? "/vanguard-esports-next" : ""
};

export default nextConfig;
