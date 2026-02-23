import { output } from "framer-motion/client";
import type { NextConfig } from "next";

const nextConfig = {
 
  images: {
    unoptimized: true, // Required for static export to handle images correctly
  },
  // ... keep any other existing settings
};

export default nextConfig;