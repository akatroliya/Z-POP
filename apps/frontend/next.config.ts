import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/admin",
        destination: "/admin/global-view",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
