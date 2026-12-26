// next.config.mjs

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Build blog pages a few at a time so Notion's API doesn't rate-limit the build
  experimental: {
    cpus: 1,
    staticGenerationMaxConcurrency: 2,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "prod-files-secure.s3.us-west-2.amazonaws.com",
      },
    ],
  },
};

export default nextConfig;
