/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  experimental: {
    webSocket: true, // <— REQUIRED for WS routes to work
  },
};

export default nextConfig;
