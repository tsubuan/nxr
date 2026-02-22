import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  /* config options here */
  allowedDevOrigins: ["192.168.0.102", "kona.local", "localhost"],
  experimental: {
    serverActions: {
      allowedOrigins: ["tsubuan.com", "localhost"],
    },
  },
}

export default nextConfig
