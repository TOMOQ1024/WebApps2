/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  async redirects() {
    return [
      {
        source: "/apps/compdynam",
        destination: "https://compdynam.tomoq.net",
        permanent: true,
      },
    ];
  },
  env: {
    NEXT_PUBLIC_VERCEL_ENV: process.env.VERCEL_ENV,
  },
};

module.exports = nextConfig;
