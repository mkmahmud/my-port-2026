import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Dev only: allow live reload through Cloudflare quick tunnels
  allowedDevOrigins: ["*.trycloudflare.com"],
  images: {
    dangerouslyAllowSVG: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  // Transpile Three.js packages for proper ESM support
  transpilePackages: ["three", "@react-three/fiber", "@react-three/drei", "@react-three/postprocessing"],
};

export default nextConfig;
