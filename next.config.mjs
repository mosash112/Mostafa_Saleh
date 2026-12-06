/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: "/work/full-stack", destination: "/#full-stack", permanent: false },
      { source: "/work/flutter", destination: "/#flutter", permanent: false },
      { source: "/contact", destination: "/#contact", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "mostafa-saleh.vercel.app",
      },
    ],
  },
};

export default nextConfig;
