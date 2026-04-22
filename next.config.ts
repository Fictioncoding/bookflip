import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // @ts-ignore - to support Next 16 cross-origin dev server requests 
  allowedDevOrigins: ['192.168.1.56'],
};

export default nextConfig;
