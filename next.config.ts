import { output } from "framer-motion/client";
import type { NextConfig } from "next";

const nextConfig = {
  output: 'export', // This is the critical line for Step A
  images: {
    unoptimized: true, // Required for static export to handle images correctly
  },
  // ... keep any other existing settings
};

export default nextConfig;