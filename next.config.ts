import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    reactStrictMode: false,
    reactCompiler: true,
    devIndicators: false,
    output: "standalone",
};

export default nextConfig;
