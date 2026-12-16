import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/work/smartbot/citrus", destination: "/smartbot/citrus.html" },
      { source: "/work/smartbot/glacier", destination: "/smartbot/glacier.html" },
      {
        source: "/work/smartbot/porcelain",
        destination: "/smartbot/porcelain.html",
      },
    ];
  },
};

export default nextConfig;
