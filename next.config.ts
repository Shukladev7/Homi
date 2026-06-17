import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "homilearn.com",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
