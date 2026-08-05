import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };


const nextConfig:NextConfig = {
  // Allow ngrok hostname
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.ngrok-free.app',
      },
      {
        protocol: 'https',
        hostname: '**.ngrok-free.dev',
      },
    ],
  },
    allowedDevOrigins: [
    "numerator-outing-iodine.ngrok-free.dev",
  ],
};


export default nextConfig;
