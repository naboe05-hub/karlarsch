import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The studio show is a plain HTML page in public/studio-show/.
  // Next.js doesn't serve a folder's index.html by itself, so point /studio-show at it.
  async rewrites() {
    return [{ source: "/studio-show", destination: "/studio-show/index.html" }];
  },
};

export default nextConfig;
